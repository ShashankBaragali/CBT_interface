import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsDir = process.env.UPLOADS_DIR
  ? path.resolve(__dirname, process.env.UPLOADS_DIR)
  : path.join(__dirname, '../server/public/uploads');
fs.mkdirSync(uploadsDir, { recursive: true });

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(uploadsDir));

async function renumberProblems(problemsCol) {
  const docs = await problemsCol.find({}).sort({ number: 1, _id: 1 }).toArray();
  for (let i = 0; i < docs.length; i += 1) {
    const expectedNum = i + 1;
    if (docs[i].number !== expectedNum) {
      await problemsCol.updateOne(
        { _id: docs[i]._id },
        { $set: { number: expectedNum, visited: expectedNum === 1 ? docs[i].visited : docs[i].visited } }
      );
    }
  }
}

app.post('/api/upload-image', async (req, res) => {
  try {
    const { filename = 'question.png', dataUrl = '' } = req.body;
    const match = String(dataUrl).match(/^data:image\/([a-zA-Z0-9+.-]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ error: 'Invalid image data' });
    }

    const extRaw = match[1].toLowerCase().replace('jpeg', 'jpg');
    const safeExt = ['png', 'jpg', 'webp', 'gif', 'svg'].includes(extRaw) ? extRaw : 'png';
    const baseName =
      path.basename(filename, path.extname(filename)).replace(/[^a-zA-Z0-9_-]/g, '_') || 'q_img';
    const finalName = `${baseName}_${Date.now()}.${safeExt}`;
    const targetPath = path.join(uploadsDir, finalName);

    fs.writeFileSync(targetPath, Buffer.from(match[2], 'base64'));
    res.json({ imageUrl: `/uploads/${finalName}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/meta', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const [config, problems] = await Promise.all([
      db.collection('testconfigs').findOne({ _id: 'curious-exam' }),
      db
        .collection('problems')
        .find({}, { projection: { number: 1, type: 1, allowMultiple: 1, prompt: 1 } })
        .sort({ number: 1 })
        .toArray()
    ]);

    res.json({
      config: config || {
        _id: 'curious-exam',
        title: 'Curious CBT Exam',
        durationSeconds: 10800,
        totalMarks: 120,
        parts: []
      },
      problems
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Save full parts list (custom names, custom question counts, marking rules) and exam settings
app.put('/api/config', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const configCol = db.collection('testconfigs');
    const { title, durationSeconds, totalMarks, parts } = req.body;

    const normalizedParts = Array.isArray(parts)
      ? parts.map((p, idx) => ({
          id: p.id || `part-${idx + 1}-${Date.now()}`,
          name: String(p.name || `Part ${idx + 1}`).trim(),
          questionCount: Math.max(0, Number(p.questionCount) || 0),
          marking: {
            mode: p.marking?.mode || 'single',
            full: Number(p.marking?.full ?? 3),
            wrong: Number(p.marking?.wrong ?? -1),
            partialPerOption: Number(p.marking?.partialPerOption ?? 0)
          }
        }))
      : [];

    const updateDoc = {
      ...(typeof title === 'string' && title.trim() ? { title: title.trim() } : {}),
      ...(durationSeconds !== undefined ? { durationSeconds: Math.max(1, Number(durationSeconds) || 3600) } : {}),
      ...(totalMarks !== undefined ? { totalMarks: Math.max(0, Number(totalMarks) || 0) } : {}),
      parts: normalizedParts
    };

    await configCol.updateOne(
      { _id: 'curious-exam' },
      { $set: updateDoc },
      { upsert: true }
    );

    const updated = await configCol.findOne({ _id: 'curious-exam' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a question; if partId is given and appendToPart is true, place it at the end of that part
app.post('/api/questions', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const problemsCol = db.collection('problems');
    const configCol = db.collection('testconfigs');

    const {
      partId,
      appendToPart = true,
      insertAtNumber,
      type = 'mcq',
      allowMultiple = false,
      prompt,
      imageUrl = '',
      imageAlt = '',
      options = [],
      correctAnswer = [],
      tolerance = 0,
      marking
    } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: 'Question prompt is required' });
    }

    const config = await configCol.findOne({ _id: 'curious-exam' });
    const parts = config?.parts || [];
    const existing = await problemsCol.find({}).sort({ number: 1 }).toArray();

    let targetNum = existing.length + 1;

    if (Number.isInteger(Number(insertAtNumber)) && Number(insertAtNumber) >= 1) {
      targetNum = Math.min(Number(insertAtNumber), existing.length + 1);
    } else if (partId && appendToPart && parts.length > 0) {
      let cursor = 0;
      for (const p of parts) {
        if (p.id === partId) {
          targetNum = Math.min(cursor + (Number(p.questionCount) || 0) + 1, existing.length + 1);
          break;
        }
        cursor += Number(p.questionCount) || 0;
      }
    }

    const toShift = existing
      .filter((p) => p.number >= targetNum)
      .sort((a, b) => b.number - a.number);
    for (const item of toShift) {
      await problemsCol.updateOne({ _id: item._id }, { $set: { number: item.number + 1 } });
    }

    const doc = {
      number: targetNum,
      type: type === 'numerical' ? 'numerical' : 'mcq',
      allowMultiple: type === 'numerical' ? false : Boolean(allowMultiple),
      prompt: prompt.trim(),
      imageUrl: imageUrl.trim(),
      imageAlt: imageAlt.trim() || `Question ${targetNum}`,
      options: type === 'numerical' ? [] : options,
      correctAnswer: Array.isArray(correctAnswer) ? correctAnswer : [],
      tolerance: Number(tolerance) || 0,
      visited: targetNum === 1,
      answered: false,
      solution: [],
      marked: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const insertRes = await problemsCol.insertOne(doc);
    await renumberProblems(problemsCol);

    if (partId) {
      const updateOps = { $inc: { questionCount: 1 } };
      if (marking) {
        updateOps.$set = {
          'parts.$.marking': {
            mode: marking.mode || 'single',
            full: Number(marking.full ?? 3),
            wrong: Number(marking.wrong ?? -1),
            partialPerOption: Number(marking.partialPerOption ?? 0)
          }
        };
      }
      await configCol.updateOne({ _id: 'curious-exam', 'parts.id': partId }, updateOps);
    }

    res.status(201).json({ _id: insertRes.insertedId, ...doc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5060;

try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Creator API connected to MongoDB');
  app.listen(PORT, () => {
    console.log(`Curious Question Creator API running on http://localhost:${PORT}`);
  });
} catch (err) {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
}
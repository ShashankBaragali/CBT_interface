import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map((origin) => origin.trim()).filter(Boolean)
  : null;

app.use(
  cors(
    allowedOrigins
      ? {
          origin(origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
              return callback(null, true);
            }
            return callback(new Error('Not allowed by CORS'));
          },
          credentials: true
        }
      : undefined
  )
);

app.use(express.json());

let cachedConnection = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI environment variable is not set');
  }

  if (!cachedConnection) {
    cachedConnection = mongoose.connect(process.env.MONGO_URI, {
      bufferCommands: false
    });
  }

  try {
    await cachedConnection;
    return mongoose.connection;
  } catch (err) {
    cachedConnection = null;
    throw err;
  }
}

app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    res.status(500).json({ error: 'Database connection failed' });
  }
});

function detectSubject(partName = '') {
  const lower = partName.toLowerCase();
  if (lower.includes('physics')) return 'Physics';
  if (lower.includes('chemistry')) return 'Chemistry';
  if (lower.includes('mathematics') || lower.includes('math')) return 'Mathematics';
  return 'General';
}

function scoreProblem(problem, part, indexInPart = 0) {
  const userAns = Array.isArray(problem.solution) ? problem.solution.filter(Boolean) : [];
  const correct = Array.isArray(problem.correctAnswer) ? problem.correctAnswer : [];

  const marking = part?.marking || {
    mode: problem.type === 'numerical' ? 'numerical' : problem.allowMultiple ? 'msq' : 'single',
    full: problem.type === 'numerical' ? 4 : problem.allowMultiple ? 4 : 3,
    wrong: problem.type === 'numerical' ? 0 : problem.allowMultiple ? -2 : -1,
    partialPerOption: problem.allowMultiple ? 1 : 0
  };

  let effectiveMode = marking.mode;
  let fullMarks = marking.full;
  let wrongMarks = marking.wrong;

  if (marking.mode === 'paragraph_12') {
    if (indexInPart === 0 || problem.type === 'mcq') {
      effectiveMode = 'single';
      fullMarks = 3;
      wrongMarks = -1;
    } else {
      effectiveMode = 'numerical';
      fullMarks = 4;
      wrongMarks = 0;
    }
  }

  if (userAns.length === 0) {
    return {
      earnedMarks: 0,
      maxMarks: fullMarks,
      status: 'unanswered'
    };
  }

  if (effectiveMode === 'numerical' || problem.type === 'numerical') {
    const parsedUser = Number(userAns[0]);
    const parsedCorrect = Number(correct[0]);
    const tol = typeof problem.tolerance === 'number' ? problem.tolerance : 0;

    let isRight = false;
    if (!Number.isNaN(parsedUser) && !Number.isNaN(parsedCorrect)) {
      isRight = Math.abs(parsedUser - parsedCorrect) <= tol;
    } else {
      isRight = userAns[0].trim() === String(correct[0] ?? '').trim();
    }

    return {
      earnedMarks: isRight ? fullMarks : wrongMarks,
      maxMarks: fullMarks,
      status: isRight ? 'correct' : 'wrong'
    };
  }

  const correctSet = new Set(correct);
  const chosenSet = new Set(userAns);
  const hasWrong = [...chosenSet].some((k) => !correctSet.has(k));

  if (hasWrong) {
    return {
      earnedMarks: wrongMarks,
      maxMarks: fullMarks,
      status: 'wrong'
    };
  }

  if (effectiveMode === 'msq' || problem.allowMultiple) {
    const matchedCount = [...chosenSet].filter((k) => correctSet.has(k)).length;
    const allCorrectSelected =
      matchedCount === correctSet.size && chosenSet.size === correctSet.size;

    if (allCorrectSelected) {
      return {
        earnedMarks: fullMarks,
        maxMarks: fullMarks,
        status: 'correct'
      };
    }

    return {
      earnedMarks: matchedCount * (marking.partialPerOption || 1),
      maxMarks: fullMarks,
      status: 'partial'
    };
  }

  const isRight = chosenSet.size === 1 && correctSet.size === 1 && chosenSet.has(correct[0]);
  return {
    earnedMarks: isRight ? fullMarks : wrongMarks,
    maxMarks: fullMarks,
    status: isRight ? 'correct' : 'wrong'
  };
}

// List all available tests in testconfigs
app.get('/api/tests', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const [configs, counts] = await Promise.all([
      db.collection('testconfigs').find({}).sort({ createdAt: 1, _id: 1 }).toArray(),
      db
        .collection('problems')
        .aggregate([{ $group: { _id: '$testId', questionCount: { $sum: 1 } } }])
        .toArray()
    ]);

    const countMap = Object.fromEntries(counts.map((c) => [String(c._id), c.questionCount]));

    res.json(
      configs.map((cfg) => ({
        _id: cfg._id,
        title: cfg.title || cfg._id,
        durationSeconds: cfg.durationSeconds ?? 0,
        totalMarks: cfg.totalMarks ?? null,
        submitted: Boolean(cfg.submitted),
        questionCount: countMap[String(cfg._id)] || 0
      }))
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Evaluate a specific test (?testId=...) or default to the first test
app.get('/api/report', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const requestedTestId = req.query.testId ? String(req.query.testId) : '';

    const config = requestedTestId
      ? await db.collection('testconfigs').findOne({ _id: requestedTestId })
      : await db.collection('testconfigs').findOne({}, { sort: { createdAt: 1, _id: 1 } });

    if (requestedTestId && !config) {
      return res.status(404).json({ error: `Test "${requestedTestId}" not found` });
    }

    const activeTestId = config?._id ?? requestedTestId;
    const problemQuery = activeTestId
      ? { $or: [{ testId: activeTestId }, ...(requestedTestId ? [] : [{ testId: { $exists: false } }])] }
      : {};

    const problems = await db
      .collection('problems')
      .find(problemQuery)
      .sort({ number: 1 })
      .toArray();

    const parts = config?.parts || [];
    let cursor = 0;

    let totalScore = 0;
    let totalMaxMarks = 0;
    let correctCount = 0;
    let partialCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    const subjectTotals = {
      Physics: { score: 0, maxMarks: 0, correct: 0, partial: 0, wrong: 0, unanswered: 0 },
      Chemistry: { score: 0, maxMarks: 0, correct: 0, partial: 0, wrong: 0, unanswered: 0 },
      Mathematics: { score: 0, maxMarks: 0, correct: 0, partial: 0, wrong: 0, unanswered: 0 }
    };

    const sectionBreakdown = [];
    const gradedQuestions = [];

    for (const part of parts) {
      const slice = problems.slice(cursor, cursor + part.questionCount);
      const subject = detectSubject(part.name);
      let sectionScore = 0;
      let sectionMax = 0;

      slice.forEach((prob, idxInPart) => {
        const evalRes = scoreProblem(prob, part, idxInPart);
        sectionScore += evalRes.earnedMarks;
        sectionMax += evalRes.maxMarks;
        totalScore += evalRes.earnedMarks;
        totalMaxMarks += evalRes.maxMarks;

        if (evalRes.status === 'correct') correctCount += 1;
        else if (evalRes.status === 'partial') partialCount += 1;
        else if (evalRes.status === 'wrong') wrongCount += 1;
        else unansweredCount += 1;

        if (subjectTotals[subject]) {
          subjectTotals[subject].score += evalRes.earnedMarks;
          subjectTotals[subject].maxMarks += evalRes.maxMarks;
          subjectTotals[subject][evalRes.status] += 1;
        }

        gradedQuestions.push({
          _id: prob._id,
          number: prob.number,
          subject,
          partId: part.id,
          partName: part.name,
          type: prob.type,
          allowMultiple: Boolean(prob.allowMultiple),
          prompt: prob.prompt,
          imageUrl: prob.imageUrl || '',
          imageAlt: prob.imageAlt || '',
          options: prob.options || [],
          userSolution: prob.solution || [],
          correctAnswer: prob.correctAnswer || [],
          earnedMarks: Number(evalRes.earnedMarks.toFixed(2)),
          maxMarks: evalRes.maxMarks,
          status: evalRes.status
        });
      });

      cursor += part.questionCount;
      sectionBreakdown.push({
        partId: part.id,
        partName: part.name,
        subject,
        score: Number(sectionScore.toFixed(2)),
        maxMarks: sectionMax
      });
    }

    for (const key of Object.keys(subjectTotals)) {
      subjectTotals[key].score = Number(subjectTotals[key].score.toFixed(2));
    }

    res.json({
      testId: activeTestId || null,
      title: config?.title || 'Curious Exam Evaluation',
      totalScore: Number(totalScore.toFixed(2)),
      maxMarks: config?.totalMarks ?? totalMaxMarks,
      counts: {
        total: gradedQuestions.length,
        correct: correctCount,
        partial: partialCount,
        wrong: wrongCount,
        unanswered: unansweredCount
      },
      subjects: subjectTotals,
      sections: sectionBreakdown,
      questions: gradedQuestions
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5050;
  connectDB()
    .then(() => {
      console.log('Answer Viewer connected to MongoDB');
      app.listen(PORT, () => {
        console.log(`Curious Answer Viewer API running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('MongoDB connection failed:', err.message);
      process.exit(1);
    });
}

export default app;
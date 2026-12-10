// // import 'dotenv/config';
// // import path from 'node:path';
// // import { fileURLToPath } from 'node:url';
// // import express from 'express';
// // import mongoose from 'mongoose';
// // import cors from 'cors';
// // import Problem from './models/Problem.js';
// // import TestConfig from './models/TestConfig.js';

// // const __filename = fileURLToPath(import.meta.url);
// // const __dirname = path.dirname(__filename);

// // const app = express();
// // app.use(cors());
// // app.use(express.json({ limit: '5mb' }));
// // app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// // app.get('/api/problems', async (req, res) => {
// //   try {
// //     const problems = await Problem.find({}).sort({ number: 1 }).lean();
// //     res.json(problems);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // app.patch('/api/problems/:id', async (req, res) => {
// //   try {
// //     const { answered, solution, marked, visited, imageUrl, imageAlt, allowMultiple } = req.body;
// //     const update = {};

// //     if (typeof answered === 'boolean') update.answered = answered;
// //     if (Array.isArray(solution)) update.solution = solution;
// //     if (Array.isArray(marked)) update.marked = marked;
// //     if (typeof visited === 'boolean') update.visited = visited;
// //     if (typeof imageUrl === 'string') update.imageUrl = imageUrl;
// //     if (typeof imageAlt === 'string') update.imageAlt = imageAlt;
// //     if (typeof allowMultiple === 'boolean') update.allowMultiple = allowMultiple;

// //     if (typeof answered === 'boolean') update.answered = answered;
// //     if (Array.isArray(solution)) {
// //         update.solution = solution;
// //         if (typeof answered !== 'boolean') {
// //             update.answered = solution.length > 0;
// //         }
// //     }

// //     const updated = await Problem.findByIdAndUpdate(
// //       req.params.id,
// //       { $set: update },
// //       { new: true, runValidators: true }
// //     ).lean();

// //     if (!updated) return res.status(404).json({ error: 'Problem not found' });
// //     res.json(updated);
// //   } catch (err) {
// //     res.status(400).json({ error: err.message });
// //   }
// // });

// // app.post('/api/problems/reset', async (req, res) => {
// //   try {
// //     await Problem.updateMany(
// //       {},
// //       { $set: { visited: false, answered: false, solution: [], marked: [] } }
// //     );
// //     await Problem.updateOne({ number: 1 }, { $set: { visited: true } });
// //     const problems = await Problem.find().sort({ number: 1 }).lean();
// //     res.json(problems);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // app.get('/api/test-config', async (req, res) => {
// //   try {
// //     const config = await mongoose.connection.db
// //       .collection('testconfigs')
// //       .findOne({ _id: 'curious-exam' });

// //     res.json(
// //       config || {
// //         title: 'Curious CBT System',
// //         durationSeconds: 30 * 60,
// //         parts: []
// //       }
// //     );
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // app.get('/api/tests', async (req, res) => {
// //   try {
// //     const configs = await TestConfig.find({}).sort({ createdAt: 1 }).lean();
// //     const counts = await Problem.aggregate([
// //       { $group: { _id: '$testId', questionCount: { $sum: 1 } } }
// //     ]);
// //     const countMap = Object.fromEntries(counts.map((c) => [c._id, c.questionCount]));

// //     const result = configs.map((cfg) => ({
// //       ...cfg,
// //       questionCount: countMap[cfg._id] || 0
// //     }));

// //     res.json(result);
// //   } catch (err) {
// //     console.error('GET /api/tests error:', err);
// //     res.status(500).json({ error: 'Failed to fetch tests' });
// //   }
// // });

// // // 2. Fetch one test's config and scoped problems by testId
// // app.get('/api/tests/:testId', async (req, res) => {
// //   try {
// //     const { testId } = req.params;
// //     const testConfig = await TestConfig.findById(testId).lean();
// //     if (!testConfig) {
// //       return res.status(404).json({ error: `Test "${testId}" not found` });
// //     }

// //     const problems = await Problem.find({ testId }).sort({ number: 1 }).lean();
// //     res.json({ testConfig, problems });
// //   } catch (err) {
// //     console.error('GET /api/tests/:testId error:', err);
// //     res.status(500).json({ error: 'Failed to load test data' });
// //   }
// // });

// // // 3. Mark a test as submitted (or update testConfig flags)
// // app.patch('/api/tests/:testId', async (req, res) => {
// //   try {
// //     const { testId } = req.params;
// //     const updates = {};
// //     if (typeof req.body.submitted === 'boolean') {
// //       updates.submitted = req.body.submitted;
// //     }

// //     const updated = await TestConfig.findByIdAndUpdate(
// //       testId,
// //       { $set: updates },
// //       { new: true }
// //     ).lean();

// //     if (!updated) {
// //       return res.status(404).json({ error: `Test "${testId}" not found` });
// //     }

// //     res.json(updated);
// //   } catch (err) {
// //     console.error('PATCH /api/tests/:testId error:', err);
// //     res.status(500).json({ error: 'Failed to update test status' });
// //   }
// // });

// // const PORT = process.env.PORT || 5000;

// // try {
// //   await mongoose.connect(process.env.MONGO_URI);
// //   console.log('Connected to MongoDB');
// //   app.listen(PORT, () => console.log(`Curious server running on http://localhost:${PORT}`));
// // } catch (err) {
// //   console.error('MongoDB connection failed:', err.message);
// //   process.exit(1);
// // }



































// import 'dotenv/config';
// import path from 'node:path';
// import { fileURLToPath } from 'node:url';
// import express from 'express';
// import mongoose from 'mongoose';
// import cors from 'cors';
// import Problem from './models/Problem.js';
// import TestConfig from './models/TestConfig.js';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();
// app.use(cors());
// app.use(express.json({ limit: '5mb' }));
// app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// app.get('/api/problems', async (req, res) => {
//   try {
//     const filter = req.query.testId ? { testId: String(req.query.testId) } : {};
//     const problems = await Problem.find(filter).sort({ number: 1 }).lean();
//     res.json(problems);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.patch('/api/problems/:id', async (req, res) => {
//   try {
//     const { answered, solution, marked, visited, imageUrl, imageAlt, allowMultiple } = req.body;
//     const update = {};

//     if (typeof answered === 'boolean') update.answered = answered;
//     if (Array.isArray(solution)) {
//       update.solution = solution;
//       if (typeof answered !== 'boolean') {
//         update.answered = solution.length > 0;
//       }
//     }
//     if (Array.isArray(marked)) update.marked = marked;
//     if (typeof visited === 'boolean') update.visited = visited;
//     if (typeof imageUrl === 'string') update.imageUrl = imageUrl;
//     if (typeof imageAlt === 'string') update.imageAlt = imageAlt;
//     if (typeof allowMultiple === 'boolean') update.allowMultiple = allowMultiple;

//     const updated = await Problem.findByIdAndUpdate(
//       req.params.id,
//       { $set: update },
//       { new: true, runValidators: true }
//     ).lean();

//     if (!updated) return res.status(404).json({ error: 'Problem not found' });
//     res.json(updated);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// app.post('/api/problems/reset', async (req, res) => {
//   try {
//     const testId = req.query.testId || req.body?.testId;

//     if (!testId) {
//       await Problem.updateMany(
//         {},
//         { $set: { visited: false, answered: false, solution: [], marked: [] } }
//       );
//       await Problem.updateOne({ number: 1 }, { $set: { visited: true } });
//       const problems = await Problem.find({}).sort({ number: 1 }).lean();
//       return res.json(problems);
//     }

//     const scopedTestId = String(testId);

//     await Problem.updateMany(
//       { testId: scopedTestId },
//       { $set: { visited: false, answered: false, solution: [], marked: [] } }
//     );
//     await Problem.updateOne(
//       { testId: scopedTestId, number: 1 },
//       { $set: { visited: true } }
//     );
//     await TestConfig.findByIdAndUpdate(scopedTestId, { $set: { submitted: false } });

//     const problems = await Problem.find({ testId: scopedTestId }).sort({ number: 1 }).lean();
//     res.json(problems);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.get('/api/test-config', async (req, res) => {
//   try {
//     const config = await TestConfig.findById('curious-exam').lean();

//     res.json(
//       config || {
//         title: 'Curious CBT System',
//         durationSeconds: 30 * 60,
//         submitted: false,
//         parts: []
//       }
//     );
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.get('/api/tests', async (req, res) => {
//   try {
//     const configs = await TestConfig.find({}).sort({ createdAt: 1 }).lean();
//     const counts = await Problem.aggregate([
//       { $group: { _id: '$testId', questionCount: { $sum: 1 } } }
//     ]);
//     const countMap = Object.fromEntries(counts.map((c) => [c._id, c.questionCount]));

//     const result = configs.map((cfg) => ({
//       ...cfg,
//       questionCount: countMap[cfg._id] || 0
//     }));

//     res.json(result);
//   } catch (err) {
//     console.error('GET /api/tests error:', err);
//     res.status(500).json({ error: 'Failed to fetch tests' });
//   }
// });

// app.get('/api/tests/:testId', async (req, res) => {
//   try {
//     const { testId } = req.params;
//     const testConfig = await TestConfig.findById(testId).lean();
//     if (!testConfig) {
//       return res.status(404).json({ error: `Test "${testId}" not found` });
//     }

//     const problems = await Problem.find({ testId }).sort({ number: 1 }).lean();
//     res.json({ testConfig, problems });
//   } catch (err) {
//     console.error('GET /api/tests/:testId error:', err);
//     res.status(500).json({ error: 'Failed to load test data' });
//   }
// });

// app.patch('/api/tests/:testId', async (req, res) => {
//   try {
//     const { testId } = req.params;
//     const updates = {};
//     if (typeof req.body.submitted === 'boolean') {
//       updates.submitted = req.body.submitted;
//     }

//     const updated = await TestConfig.findByIdAndUpdate(
//       testId,
//       { $set: updates },
//       { new: true }
//     ).lean();

//     if (!updated) {
//       return res.status(404).json({ error: `Test "${testId}" not found` });
//     }

//     res.json(updated);
//   } catch (err) {
//     console.error('PATCH /api/tests/:testId error:', err);
//     res.status(500).json({ error: 'Failed to update test status' });
//   }
// });

// const PORT = process.env.PORT || 5000;

// try {
//   await mongoose.connect(process.env.MONGO_URI);
//   console.log('Connected to MongoDB');
//   app.listen(PORT, () => console.log(`Curious server running on http://localhost:${PORT}`));
// } catch (err) {
//   console.error('MongoDB connection failed:', err.message);
//   process.exit(1);
// }
// export default app;


import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Problem from './models/Problem.js';
import TestConfig from './models/TestConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Cache the MongoDB connection across warm serverless invocations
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

// Ensure DB connection is ready before handling API routes
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    res.status(500).json({ error: 'Database connection failed' });
  }
});

app.get('/api/problems', async (req, res) => {
  try {
    const filter = req.query.testId ? { testId: String(req.query.testId) } : {};
    const problems = await Problem.find(filter).sort({ number: 1 }).lean();
    res.json(problems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/problems/:id', async (req, res) => {
  try {
    const { answered, solution, marked, visited, imageUrl, imageAlt, allowMultiple } = req.body;
    const update = {};

    if (typeof answered === 'boolean') update.answered = answered;
    if (Array.isArray(solution)) {
      update.solution = solution;
      if (typeof answered !== 'boolean') {
        update.answered = solution.length > 0;
      }
    }
    if (Array.isArray(marked)) update.marked = marked;
    if (typeof visited === 'boolean') update.visited = visited;
    if (typeof imageUrl === 'string') update.imageUrl = imageUrl;
    if (typeof imageAlt === 'string') update.imageAlt = imageAlt;
    if (typeof allowMultiple === 'boolean') update.allowMultiple = allowMultiple;

    const updated = await Problem.findByIdAndUpdate(
      req.params.id,
      { $set: update },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) return res.status(404).json({ error: 'Problem not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/problems/reset', async (req, res) => {
  try {
    const testId = req.query.testId || req.body?.testId;

    if (!testId) {
      await Problem.updateMany(
        {},
        { $set: { visited: false, answered: false, solution: [], marked: [] } }
      );
      await Problem.updateOne({ number: 1 }, { $set: { visited: true } });
      const problems = await Problem.find({}).sort({ number: 1 }).lean();
      return res.json(problems);
    }

    const scopedTestId = String(testId);

    await Problem.updateMany(
      { testId: scopedTestId },
      { $set: { visited: false, answered: false, solution: [], marked: [] } }
    );
    await Problem.updateOne(
      { testId: scopedTestId, number: 1 },
      { $set: { visited: true } }
    );
    await TestConfig.findByIdAndUpdate(scopedTestId, { $set: { submitted: false } });

    const problems = await Problem.find({ testId: scopedTestId }).sort({ number: 1 }).lean();
    res.json(problems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/test-config', async (req, res) => {
  try {
    const config = await TestConfig.findById('curious-exam').lean();

    res.json(
      config || {
        title: 'Curious CBT System',
        durationSeconds: 30 * 60,
        submitted: false,
        parts: []
      }
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/tests', async (req, res) => {
  try {
    const configs = await TestConfig.find({}).sort({ createdAt: 1 }).lean();
    const counts = await Problem.aggregate([
      { $group: { _id: '$testId', questionCount: { $sum: 1 } } }
    ]);
    const countMap = Object.fromEntries(counts.map((c) => [c._id, c.questionCount]));

    const result = configs.map((cfg) => ({
      ...cfg,
      questionCount: countMap[cfg._id] || 0
    }));

    res.json(result);
  } catch (err) {
    console.error('GET /api/tests error:', err);
    res.status(500).json({ error: 'Failed to fetch tests' });
  }
});

app.get('/api/tests/:testId', async (req, res) => {
  try {
    const { testId } = req.params;
    const testConfig = await TestConfig.findById(testId).lean();
    if (!testConfig) {
      return res.status(404).json({ error: `Test "${testId}" not found` });
    }

    const problems = await Problem.find({ testId }).sort({ number: 1 }).lean();
    res.json({ testConfig, problems });
  } catch (err) {
    console.error('GET /api/tests/:testId error:', err);
    res.status(500).json({ error: 'Failed to load test data' });
  }
});

app.patch('/api/tests/:testId', async (req, res) => {
  try {
    const { testId } = req.params;
    const updates = {};
    if (typeof req.body.submitted === 'boolean') {
      updates.submitted = req.body.submitted;
    }

    const updated = await TestConfig.findByIdAndUpdate(
      testId,
      { $set: updates },
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ error: `Test "${testId}" not found` });
    }

    res.json(updated);
  } catch (err) {
    console.error('PATCH /api/tests/:testId error:', err);
    res.status(500).json({ error: 'Failed to update test status' });
  }
});

// Run standalone server only when not running on Vercel
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  connectDB()
    .then(() => {
      console.log('Connected to MongoDB');
      app.listen(PORT, () => {
        console.log(`Curious server running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('MongoDB connection failed:', err.message);
      process.exit(1);
    });
}

export default app;
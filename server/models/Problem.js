import mongoose from 'mongoose';

const problemSchema = new mongoose.Schema(
  {
    testId: { type: String, required: true, index: true },
    number: { type: Number, required: true },
    type: {
      type: String,
      enum: ['mcq', 'numerical'],
      default: 'mcq',
      required: true
    },
    allowMultiple: { type: Boolean, default: false },
    prompt: { type: String, required: true },
    imageUrl: { type: String, default: '' },
    images: { type: [String], default: [] },
    imageAlt: { type: String, default: '' },
    options: [
      {
        key: { type: String, required: true },
        text: { type: String, required: true }
      }
    ],
    correctAnswer: { type: [String], default: [] },
    tolerance: { type: Number, default: 0 },
    visited: { type: Boolean, default: false },
    answered: { type: Boolean, default: false },
    solution: { type: [String], default: [] },
    marked: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model('Problem', problemSchema);
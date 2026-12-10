import mongoose from 'mongoose';

const testConfigSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true, unique: true, index: true },
    durationSeconds: { type: Number, required: true },
    parts: [
        {
            id: { type: String, required: true },
            name: { type: String, required: true },
            questionCount: { type: Number, required: true },
            marking: {
                mode: { type: String, enum: ['msq', 'single', 'numerical'], required: true },
                full: { type: Number, required: true},
                partialPerOption: {type: Number, required: true},
                wrong: {type: Number, required: true}
            }
        }
    ],
    instructions: { type: [String], default: [] },
    title: {
      type: String,
      required: true
    },
    totalMarks: { type: Number, required: true },
    submitted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('TestConfig', testConfigSchema);
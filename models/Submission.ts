import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Assignment", required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  answer: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now },
  status: { type: String, enum: ["submitted", "evaluated"], default: "submitted" },
  marksObtained: { type: Number, default: null },
  teacherFeedback: { type: String, default: "" },
});

export default mongoose.models.Submission || mongoose.model("Submission", submissionSchema);
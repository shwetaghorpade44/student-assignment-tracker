import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  subject: { type: String, required: true },
  className: { type: String, required: true },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  dueDate: { type: Date, required: true },
  totalMarks: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Assignment || mongoose.model("Assignment", assignmentSchema);
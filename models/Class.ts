import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
  className: { type: String, required: true },
  section: { type: String, required: true },
  classTeacherId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  academicYear: { type: String, required: true },
});

export default mongoose.models.Class || mongoose.model("Class", classSchema);
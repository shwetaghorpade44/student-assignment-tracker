import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Submission from "@/models/Submission";
import Assignment from "@/models/Assignment";
import { getSession } from "@/lib/auth";

// GET: Fetch a single submission
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await connectDB();
    
    const submission = await Submission.findById(id)
      .populate("studentId", "name email")
      .populate("assignmentId", "title totalMarks");
      
    if (!submission) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(submission);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT: Evaluate a submission
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session || session.role !== "teacher") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { marksObtained, teacherFeedback } = await req.json();
    
    await connectDB();
    
    const submission = await Submission.findById(id);
    if (!submission) return NextResponse.json({ error: "Submission not found" }, { status: 404 });

    // Find the assignment to check total marks
    const assignment = await Assignment.findById(submission.assignmentId);
    if (!assignment) return NextResponse.json({ error: "Assignment not found" }, { status: 404 });

    if (Number(marksObtained) > assignment.totalMarks) {
      return NextResponse.json({ error: "Marks exceed total marks" }, { status: 400 });
    }

    submission.marksObtained = Number(marksObtained);
    submission.teacherFeedback = teacherFeedback;
    submission.status = "evaluated";
    
    await submission.save();

    return NextResponse.json(submission);
  } catch (error: any) {
    console.error("PUT Evaluation Error:", error);
    return NextResponse.json({ error: error.message || "Failed to save evaluation" }, { status: 500 });
  }
}
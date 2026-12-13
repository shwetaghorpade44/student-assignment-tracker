import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Submission from "@/models/Submission";
import { getSession } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "No session found" }, { status: 401 });

    await connectDB();
    const { searchParams } = new URL(req.url);
    const assignmentId = searchParams.get("assignmentId");

    let query: any = {};
    if (session.role === "student") {
      query.studentId = session.userId;
    }
    if (assignmentId) {
      query.assignmentId = assignmentId;
    }

    const submissions = await Submission.find(query)
      .populate("studentId", "name email")
      .populate("assignmentId", "title totalMarks");
      
    return NextResponse.json(submissions);
  } catch (error: any) {
    console.error("GET Submissions Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== "student") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { assignmentId, answer } = await req.json();
    await connectDB();

    const existing = await Submission.findOne({ assignmentId, studentId: session.userId });
    if (existing) return NextResponse.json({ error: "Already submitted" }, { status: 400 });

    const submission = await Submission.create({ 
      assignmentId, 
      studentId: session.userId, 
      answer 
    });
    return NextResponse.json(submission, { status: 201 });
  } catch (error: any) {
    console.error("POST Submission Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
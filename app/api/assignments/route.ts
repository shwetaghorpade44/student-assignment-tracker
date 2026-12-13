import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Assignment from "@/models/Assignment";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "No session found" }, { status: 401 });

    await connectDB();
    let query = {};
    
    if (session.role === "student") {
      query = { className: session.classname };
    }
    if (session.role === "teacher") {
      query = { teacherId: session.userId };
    }

    const assignments = await Assignment.find(query).sort({ createdAt: -1 });
    return NextResponse.json(assignments);
  } catch (error: any) {
    console.error("GET Assignments Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== "teacher") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    await connectDB();
    
    const assignment = await Assignment.create({ ...body, teacherId: session.userId });
    return NextResponse.json(assignment, { status: 201 });
  } catch (error: any) {
    console.error("POST Assignment Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
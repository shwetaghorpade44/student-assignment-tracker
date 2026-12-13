import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Class from "@/models/Class";
import { getSession } from "@/lib/auth";

// GET all classes
export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectDB();
  const classes = await Class.find({});
  return NextResponse.json(classes);
}

// POST create a class (Admin only)
export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { className, section, academicYear } = await req.json();
  await connectDB();
  
  const newClass = await Class.create({ className, section, academicYear });
  return NextResponse.json(newClass, { status: 201 });
}
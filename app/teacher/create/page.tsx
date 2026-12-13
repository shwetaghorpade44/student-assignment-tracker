"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateAssignment() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", description: "", subject: "", className: "", dueDate: "", totalMarks: 100 });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) router.push("/teacher");
    else setError("Failed to create assignment");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-sm mt-10">
      <h2 className="text-2xl font-bold text-navy-900 mb-6">Create New Assignment</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input required placeholder="Title" className="w-full p-2 border rounded" onChange={e => setForm({...form, title: e.target.value})} />
        <textarea required placeholder="Description" className="w-full p-2 border rounded" onChange={e => setForm({...form, description: e.target.value})} />
        <input required placeholder="Subject" className="w-full p-2 border rounded" onChange={e => setForm({...form, subject: e.target.value})} />
        <input required placeholder="Class (e.g. 10A)" className="w-full p-2 border rounded" onChange={e => setForm({...form, className: e.target.value})} />
        <input required type="date" className="w-full p-2 border rounded" onChange={e => setForm({...form, dueDate: e.target.value})} />
        <input required type="number" placeholder="Total Marks" className="w-full p-2 border rounded" onChange={e => setForm({...form, totalMarks: Number(e.target.value)})} />
        <button type="submit" className="w-full bg-royal-600 text-white p-2 rounded hover:bg-royal-700">Create Assignment</button>
      </form>
    </div>
  );
}
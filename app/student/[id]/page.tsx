"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SubmitAssignment({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [answer, setAnswer] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedParams = await params;
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ assignmentId: resolvedParams.id, answer }),
    });
    const data = await res.json();
    if (res.ok) {
      setMsg("Submitted successfully!");
      setTimeout(() => router.push("/student"), 2000);
    } else {
      setMsg(data.error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-sm mt-10">
      <h2 className="text-2xl font-bold text-navy-900 mb-6">Submit Assignment</h2>
      {msg && <p className="text-royal-600 mb-4">{msg}</p>}
      <form onSubmit={handleSubmit}>
        <textarea required rows={6} placeholder="Type your answer here..." className="w-full p-3 border rounded-lg mb-4" onChange={e => setAnswer(e.target.value)} />
        <button type="submit" className="w-full bg-royal-600 text-white p-2 rounded hover:bg-royal-700">Submit Answer</button>
      </form>
    </div>
  );
}
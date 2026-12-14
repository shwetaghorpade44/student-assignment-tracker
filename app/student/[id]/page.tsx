"use client";
import { useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function SubmitAssignment() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [answer, setAnswer] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ assignmentId: id, answer }),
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
    <div className="max-w-2xl mx-auto p-6 mt-10">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-navy-900 mb-6">Submit Assignment</h2>
        {msg && <p className="text-royal-600 mb-4">{msg}</p>}
        <form onSubmit={handleSubmit}>
          <textarea required rows={6} placeholder="Type your answer here..." className="w-full p-3 border border-slate-300 rounded-lg mb-4 focus:ring-2 focus:ring-royal-500 outline-none" onChange={e => setAnswer(e.target.value)} />
          <button type="submit" className="bg-royal-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-royal-700">Submit Answer</button>
        </form>
      </div>
    </div>
  );
}
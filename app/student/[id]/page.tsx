"use client";
import { Suspense, useState } from "react";
import { useRouter, useParams } from "next/navigation";

// 1. We put the form logic in a separate component
function SubmissionForm() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [answer, setAnswer] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignmentId: id, answer }),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg("Submitted successfully! Redirecting...");
        setTimeout(() => router.push("/student"), 1500);
      } else {
        setMsg(data.error || "Failed to submit");
      }
    } catch (err) {
      setMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 mt-10">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-navy-900 mb-6">Submit Assignment</h2>
        {msg && <p className={`mb-4 font-medium ${msg.includes("success") ? "text-green-600" : "text-red-500"}`}>{msg}</p>}
        <form onSubmit={handleSubmit}>
          <textarea 
            required 
            rows={6} 
            placeholder="Type your answer here..." 
            className="w-full p-3 border border-slate-300 rounded-lg mb-4 focus:ring-2 focus:ring-royal-500 outline-none" 
            onChange={e => setAnswer(e.target.value)} 
          />
          <button 
            type="submit" 
            disabled={loading}
            className="bg-royal-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-royal-700 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Answer"}
          </button>
        </form>
      </div>
    </div>
  );
}

// 2. The main page exports the form wrapped in Suspense
export default function SubmitAssignmentPage() {
  return (
    <Suspense fallback={<div className="text-center mt-20 text-slate-500 font-medium">Loading form...</div>}>
      <SubmissionForm />
    </Suspense>
  );
}
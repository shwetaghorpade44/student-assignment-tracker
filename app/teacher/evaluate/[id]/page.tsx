"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

// Inner component with the actual logic
function EvaluationForm() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [submission, setSubmission] = useState<any>(null);
  const [marks, setMarks] = useState<string>("");
  const [feedback, setFeedback] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/submissions/${id}`)
      .then(async (res) => {
        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(errorData.error || "Failed to fetch submission");
        }
        return res.json();
      })
      .then((data) => {
        setSubmission(data);
        if (data.marksObtained !== undefined && data.marksObtained !== null) {
          setMarks(data.marksObtained.toString());
        }
        if (data.teacherFeedback) {
          setFeedback(data.teacherFeedback);
        }
      })
      .catch((err: unknown) => {
        if (err instanceof Error) setError(err.message);
        else setError("An unknown error occurred");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleGrade = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    try {
      const res = await fetch(`/api/submissions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          marksObtained: Number(marks), 
          teacherFeedback: feedback 
        }),
      });

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(`Server Error (Status ${res.status}). Check VS Code terminal.`);
      }
      
      if (!res.ok) {
        setError(data.error || "Failed to save evaluation");
      } else {
        router.push("/teacher");
        router.refresh();
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected network error occurred");
      }
    }
  };

  if (loading) {
    return <div className="text-center mt-20 text-slate-500 font-medium">Loading submission...</div>;
  }

  if (error && !submission) {
    return <div className="text-center mt-20 text-red-500 font-medium">Error: {error}</div>;
  }

  if (!submission) {
    return <div className="text-center mt-20 text-red-500 font-medium">Submission not found.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 mt-10">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-navy-900 mb-2">Evaluate Submission</h2>
        <p className="text-slate-500 mb-6">
          Student: <span className="font-semibold text-navy-900">{submission.studentId?.name}</span>
        </p>
        
        <div className="bg-slate-50 p-6 rounded-xl mb-8 border border-slate-200">
          <h3 className="font-semibold text-slate-700 mb-2">Student's Answer:</h3>
          <p className="text-slate-800 whitespace-pre-wrap">{submission.answer}</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-200 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleGrade} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Marks Obtained (Out of {submission.assignmentId?.totalMarks})
            </label>
            <input 
              type="number" 
              required 
              max={submission.assignmentId?.totalMarks} 
              min={0}
              value={marks} 
              onChange={(e) => setMarks(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-royal-500 focus:outline-none" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Teacher Feedback</label>
            <textarea 
              required 
              rows={3} 
              value={feedback} 
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-royal-500 focus:outline-none"
            />
          </div>
          <button 
            type="submit" 
            className="bg-royal-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-royal-700 transition-colors"
          >
            Save Evaluation
          </button>
        </form>
      </div>
    </div>
  );
}

// Outer component with Suspense wrapper
export default function EvaluateSubmissionPage() {
  return (
    <Suspense fallback={<div className="text-center mt-20 text-slate-500 font-medium">Loading form...</div>}>
      <EvaluationForm />
    </Suspense>
  );
}
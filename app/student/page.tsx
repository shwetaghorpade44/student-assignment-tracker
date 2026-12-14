export const dynamic = "force-dynamic";

"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function StudentDashboard() {
  const [assignments, setAssignments] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/assignments").then((res) => res.json()),
      fetch("/api/submissions").then((res) => res.json())
    ]).then(([assignData, subData]) => {
      setAssignments(Array.isArray(assignData) ? assignData : []);
      setSubmissions(Array.isArray(subData) ? subData : []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Student Dashboard</h1>
            <p className="text-slate-500">View and submit your assignments.</p>
          </div>
          <form action="/api/auth/logout" method="POST">
             <button className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300 font-medium">Logout</button>
          </form>
        </header>

        {loading ? (
          <p className="text-center text-slate-500 mt-10">Loading assignments...</p>
        ) : assignments.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
            <p className="text-slate-500">No assignments posted for your class yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {assignments.map((assignment) => {
              const submission = submissions.find((s) => s.assignmentId?._id === assignment._id);
              
              return (
                <div key={assignment._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-navy-900">{assignment.title}</h3>
                      <p className="text-sm text-royal-600 font-medium">{assignment.subject}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${submission ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {submission ? (submission.status === "evaluated" ? "Evaluated" : "Submitted") : "Pending"}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2">{assignment.description}</p>
                  
                  <div className="flex justify-between items-center text-sm border-t pt-4">
                    <span className="text-slate-500">Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                    
                    {!submission ? (
                      <Link href={`/student/${assignment._id}`} className="bg-royal-600 text-white px-4 py-2 rounded-lg hover:bg-royal-700 font-medium">
                        Submit Work
                      </Link>
                    ) : submission.status === "evaluated" ? (
                      <div className="text-right">
                        <p className="text-navy-900 font-bold">Score: {submission.marksObtained} / {assignment.totalMarks}</p>
                        <p className="text-slate-500 text-xs italic">"{submission.teacherFeedback}"</p>
                      </div>
                    ) : (
                      <span className="text-slate-400 italic">Waiting for evaluation...</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
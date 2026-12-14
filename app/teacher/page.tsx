"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function TeacherDashboard() {
  const [assignments, setAssignments] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setErrorMsg("");

      const [assignRes, subRes] = await Promise.all([
        fetch("/api/assignments"),
        fetch("/api/submissions")
      ]);

      // EXTRACT THE EXACT ERROR MESSAGE
      if (!assignRes.ok || !subRes.ok) {
        const errData1 = !assignRes.ok ? await assignRes.json() : null;
        const errData2 = !subRes.ok ? await subRes.json() : null;
        throw new Error(errData1?.error || errData2?.error || "Unknown server error");
      }

      const assignData = await assignRes.json();
      const subData = await subRes.json();

      setAssignments(Array.isArray(assignData) ? assignData : []);
      setSubmissions(Array.isArray(subData) ? subData : []);
    } catch (error: any) {
      console.error("Dashboard Error:", error);
      setErrorMsg(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteAssignment = async (id: string) => {
    if (confirm("Are you sure you want to delete this assignment?")) {
      try {
        const res = await fetch(`/api/assignments/${id}`, { method: "DELETE" });
        if (res.ok) fetchData();
        else alert("Failed to delete assignment");
      } catch (error) {
        alert("Network error while deleting.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Teacher Dashboard</h1>
            <p className="text-slate-500">Manage your assignments and grade student work.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/teacher/create" className="bg-royal-600 text-white px-4 py-2 rounded-lg hover:bg-royal-700 font-medium shadow-sm">
              + Create Assignment
            </Link>
            <form action="/api/auth/logout" method="POST">
              <button className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300 font-medium">Logout</button>
            </form>
          </div>
        </header>

        {errorMsg && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-200">
            <strong>Exact Error:</strong> {errorMsg}
          </div>
        )}

        {loading ? (
          <p className="text-center text-slate-500 mt-10">Loading assignments...</p>
        ) : (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-navy-900">Your Assignments & Submissions</h2>
            
            {assignments.length === 0 && !errorMsg && (
              <div className="bg-white p-8 rounded-2xl shadow-sm text-center text-slate-500">
                No assignments created yet. Click "+ Create Assignment" to get started.
              </div>
            )}
            
            {assignments.map((assignment) => {
              const assignSubmissions = submissions.filter((s) => s.assignmentId?._id === assignment._id);
              
              return (
                <div key={assignment._id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 bg-slate-50 border-b flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-navy-900">{assignment.title}</h3>
                      <p className="text-sm text-slate-500">Class: {assignment.className} | Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteAssignment(assignment._id)}
                      className="text-red-500 hover:text-red-700 text-sm font-semibold bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-md transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="font-semibold text-slate-700 mb-4">Student Submissions ({assignSubmissions.length})</h4>
                    {assignSubmissions.length === 0 ? (
                      <p className="text-slate-400 text-sm italic">No submissions yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {assignSubmissions.map((sub) => (
                          <div key={sub._id} className="flex justify-between items-center p-4 border rounded-xl hover:border-royal-300 transition-colors">
                            <div>
                              <p className="font-medium text-navy-900">{sub.studentId?.name || "Unknown Student"}</p>
                              <p className="text-sm text-slate-500">
                                {sub.status === "evaluated" ? `Scored: ${sub.marksObtained}/${assignment.totalMarks}` : "Not evaluated yet"}
                              </p>
                            </div>
                            <Link href={`/teacher/evaluate/${sub._id}`} className="bg-slate-100 text-navy-900 px-4 py-2 rounded-lg font-medium hover:bg-royal-50 hover:text-royal-700 transition-colors">
                              {sub.status === "evaluated" ? "View / Update" : "Evaluate"}
                            </Link>
                          </div>
                        ))}
                      </div>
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
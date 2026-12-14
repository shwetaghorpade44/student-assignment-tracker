export const instant = false;

"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch users and filter for students
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        const studentUsers = Array.isArray(data) ? data.filter((u: any) => u.role === "student") : [];
        setStudents(studentUsers);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Student Directory</h1>
            <p className="text-slate-500">View all registered students.</p>
          </div>
          <Link href="/admin" className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300 font-medium">
            Back to Dashboard
          </Link>
        </header>

        {loading ? (
          <p className="text-center text-slate-500 mt-10">Loading students...</p>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="p-4 font-semibold text-slate-600">Name</th>
                  <th className="p-4 font-semibold text-slate-600">Email</th>
                  <th className="p-4 font-semibold text-slate-600">Class</th>
                  <th className="p-4 font-semibold text-slate-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-slate-500">No students found.</td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student._id} className="border-b hover:bg-slate-50">
                      <td className="p-4 font-medium text-navy-900">{student.name}</td>
                      <td className="p-4 text-slate-600">{student.email}</td>
                      <td className="p-4 text-slate-600">{student.classname || "N/A"}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${student.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {student.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
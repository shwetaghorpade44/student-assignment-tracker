import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function StudentDashboard() {
  const session = await getSession();
  if (!session || session.role !== "student") redirect("/login");

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Student Dashboard</h1>
            <p className="text-slate-500">Welcome, {session.name as string}</p>
          </div>
          <form action="/api/auth/logout" method="POST">
             <button className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300 font-medium">Logout</button>
          </form>
        </header>
        <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-lg font-semibold text-navy-900 mb-4">Pending Assignments</h2>
            <p className="text-slate-500 text-sm">No pending assignments at the moment.</p>
        </div>
      </div>
    </div>
  );
}
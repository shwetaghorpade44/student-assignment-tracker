export const dynamic = "force-dynamic";

"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminDashboard() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDeleteUser = async (id: string) => {
    if (confirm("Permanently delete this user?")) {
      await fetch(`/api/users/${id}`, { method: "DELETE" });
      fetchUsers();
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    await fetch(`/api/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !currentStatus }),
    });
    fetchUsers();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Admin Dashboard</h1>
            <p className="text-slate-500">Manage users and classes.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/admin/classes" className="bg-royal-600 text-white px-4 py-2 rounded-lg hover:bg-royal-700 font-medium shadow-sm">
              Manage Classes
            </Link>
            <form action="/api/auth/logout" method="POST">
              <button className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300 font-medium">Logout</button>
            </form>
          </div>
        </header>

        {loading ? (
          <p className="text-center text-slate-500 mt-10">Loading users...</p>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="p-4 font-semibold text-slate-600">Name</th>
                  <th className="p-4 font-semibold text-slate-600">Email</th>
                  <th className="p-4 font-semibold text-slate-600">Role</th>
                  <th className="p-4 font-semibold text-slate-600">Status</th>
                  <th className="p-4 font-semibold text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b hover:bg-slate-50">
                    <td className="p-4 font-medium text-navy-900">{u.name}</td>
                    <td className="p-4 text-slate-600">{u.email}</td>
                    <td className="p-4 uppercase text-xs font-bold text-royal-600">{u.role}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {u.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-4 flex gap-2">
                      <button 
                        onClick={() => handleToggleActive(u._id, u.isActive)}
                        className="text-blue-600 hover:text-blue-800 text-xs font-semibold bg-blue-50 px-3 py-1 rounded-md"
                      >
                        Toggle Status
                      </button>
                      <button 
                        onClick={() => handleDeleteUser(u._id)}
                        className="text-red-500 hover:text-red-700 text-xs font-semibold bg-red-50 px-3 py-1 rounded-md"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
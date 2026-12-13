"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ManageClasses() {
  const [classes, setClasses] = useState<any[]>([]);
  const [form, setForm] = useState({ className: "", section: "", academicYear: "2026" });
  const [loading, setLoading] = useState(true);

  const fetchClasses = () => {
    fetch("/api/classes")
      .then((res) => res.json())
      .then((data) => {
        setClasses(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  };

  useEffect(() => { fetchClasses(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ className: "", section: "", academicYear: "2026" });
      fetchClasses();
    } else {
      alert("Failed to create class");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Manage Classes</h1>
            <p className="text-slate-500">Create and view school classes.</p>
          </div>
          <Link href="/admin" className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300 font-medium">
            Back to Dashboard
          </Link>
        </header>

        <div className="bg-white p-6 rounded-2xl shadow-sm mb-8">
          <h2 className="text-lg font-bold text-navy-900 mb-4">Add New Class</h2>
          <form onSubmit={handleCreate} className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm text-slate-600 mb-1">Class Name (e.g. 10)</label>
              <input required value={form.className} onChange={e => setForm({...form, className: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div className="flex-1">
              <label className="block text-sm text-slate-600 mb-1">Section (e.g. A)</label>
              <input required value={form.section} onChange={e => setForm({...form, section: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <button type="submit" className="bg-royal-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-royal-700 h-[42px]">
              Create
            </button>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="p-4 font-semibold text-slate-600">Class Name</th>
                <th className="p-4 font-semibold text-slate-600">Section</th>
                <th className="p-4 font-semibold text-slate-600">Academic Year</th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={3} className="p-4 text-center">Loading...</td></tr> : 
                classes.map(c => (
                  <tr key={c._id} className="border-b">
                    <td className="p-4 font-medium">{c.className}</td>
                    <td className="p-4">{c.section}</td>
                    <td className="p-4">{c.academicYear}</td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
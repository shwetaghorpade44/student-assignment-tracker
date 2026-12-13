import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-royal-800 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full text-center">
        <p className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-medium tracking-wide uppercase">
          Academic Management System
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
          Student Assignment &<br />
          <span className="text-sky-300">Performance Tracker</span>
        </h1>

        <p className="mt-5 text-lg text-navy-100 max-w-xl mx-auto">
          One platform for administrators, teachers, and students to
          assign, submit, evaluate, and track academic performance.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="px-7 py-3 rounded-xl bg-white text-navy-900 font-semibold hover:bg-sky-100 shadow-lg shadow-navy-900/30"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="px-7 py-3 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10"
          >
            Create Account
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          {[
            {
              role: "Admin",
              desc: "Manage students, teachers, and classes. Activate or deactivate accounts.",
            },
            {
              role: "Teacher",
              desc: "Create assignments, review submissions, award marks, and give feedback.",
            },
            {
              role: "Student",
              desc: "View assignments, submit answers, and track marks and progress.",
            },
          ].map((item) => (
            <div
              key={item.role}
              className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-5 text-white"
            >
              <h3 className="font-semibold mb-1 text-sky-200">{item.role}</h3>
              <p className="text-sm text-navy-100">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
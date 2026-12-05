"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { users, setSession } from "@/lib/auth";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const u = users.find((x) => x.username === username.trim() && x.password === password);
    if (!u) return setError("Invalid username or password.");
    const { password: _p, ...safe } = u;
    setSession(safe);
    router.push("/admin/dashboard");
  };

  const field =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-leaf";

  return (
    <div className="max-w-md mx-auto px-5 py-20">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
        <h1 className="text-3xl font-bold text-navy text-center">Staff Login</h1>
        <p className="text-center text-sm text-slate-500 mt-1">Administrators and department officials</p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input required className={field} value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input required type="password" className={field} value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p className="rounded-lg bg-red-50 text-red-700 text-sm px-4 py-2">{error}</p>}
          <button className="w-full rounded-full bg-navy text-white py-3 font-semibold hover:bg-navy-mid transition">
            Login
          </button>
        </form>
        <p className="mt-6 text-xs text-slate-400 text-center">Demo: admin / admin123</p>
      </div>
    </div>
  );
}
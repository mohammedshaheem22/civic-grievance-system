"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import AdminBar from "@/components/AdminBar";

function Bars({ title, data, color }) {
  const max = Math.max(1, ...data.map((d) => d[1]));
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <h2 className="text-lg font-bold text-navy mb-4">{title}</h2>
      {data.length === 0 && <p className="text-sm text-slate-500">No data yet.</p>}
      <div className="space-y-3">
        {data.map(([label, n]) => (
          <div key={label}>
            <div className="flex justify-between text-sm mb-1">
              <span className="capitalize">{label}</span>
              <span className="font-semibold">{n}</span>
            </div>
            <div className="h-3 rounded-full bg-slate-100">
              <div className={`h-3 rounded-full ${color}`} style={{ width: `${(n / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function tally(rows, key, limit) {
  const m = {};
  rows.forEach((r) => {
    const k = (r[key] || "Not set").toString().trim().toLowerCase();
    m[k] = (m[k] || 0) + 1;
  });
  const arr = Object.entries(m).sort((a, b) => b[1] - a[1]);
  return limit ? arr.slice(0, limit) : arr;
}

export default function Reports() {
  const router = useRouter();
  const [session, setSession] = useState(null);
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const s = getSession();
    if (!s) return router.replace("/admin");
    if (s.role !== "admin") return router.replace("/admin/dashboard");
    setSession(s);
    supabase.from("complaints").select("*").then(({ data }) => setRows(data || []));
  }, [router]);

  const exportCsv = () => {
    const cols = ["tracking_id", "category", "area", "status", "priority", "department", "created_at"];
    const csv = [cols.join(",")]
      .concat(rows.map((r) => cols.map((c) => `"${(r[c] ?? "").toString().replace(/"/g, '""')}"`).join(",")))
      .join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "complaints-report.csv";
    a.click();
  };

  if (!session) return null;

  return (
    <div>
      <AdminBar session={session} />
      <div className="max-w-6xl mx-auto px-5 py-8">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div>
            <h1 className="text-3xl font-bold text-navy">Reports</h1>
            <div className="w-12 h-1 bg-leaf mt-2 rounded" />
          </div>
          <button onClick={exportCsv} className="rounded-full bg-leaf text-white px-6 py-2 text-sm font-semibold hover:bg-green-700">
            Download CSV
          </button>
        </div>
        <p className="mt-4 text-slate-600">Total complaints recorded: <strong>{rows.length}</strong></p>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Bars title="Category-wise" data={tally(rows, "category")} color="bg-navy" />
          <Bars title="Area-wise (top 8)" data={tally(rows, "area", 8)} color="bg-leaf" />
          <Bars title="Status-wise" data={tally(rows, "status")} color="bg-amber-500" />
        </div>
      </div>
    </div>
  );
}
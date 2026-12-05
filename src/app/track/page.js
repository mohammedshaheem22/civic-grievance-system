"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

const stages = ["Submitted", "Verified", "Assigned", "In Progress", "Resolved"];

export default function Track() {
  const [id, setId] = useState("");
  const [c, setC] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const search = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    setC(null);
    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .eq("tracking_id", id.trim().toUpperCase())
      .maybeSingle();
    setLoading(false);
    if (error) return setMsg("Something went wrong. Please try again.");
    if (!data) return setMsg("No complaint found with this tracking ID.");
    setC(data);
  };

  const current = c ? stages.indexOf(c.status) : -1;

  return (
    <div className="max-w-3xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold text-navy">Track Your Complaint</h1>
      <div className="w-12 h-1 bg-leaf mt-2 mb-8 rounded" />

      <form onSubmit={search} className="flex flex-col sm:flex-row gap-3">
        <input
          required
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Enter tracking ID, e.g. CIV-2026-AB12CD"
          className="flex-1 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-leaf"
        />
        <button className="rounded-full bg-leaf text-white px-8 py-3 font-semibold hover:bg-green-700 transition">
          {loading ? "Searching..." : "Track"}
        </button>
      </form>

      {msg && <p className="mt-6 rounded-lg bg-red-50 text-red-700 text-sm px-4 py-3">{msg}</p>}

      {c && (
        <div className="mt-8 bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8">
          <div className="flex flex-wrap justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">Tracking ID</p>
              <p className="text-xl font-bold text-navy">{c.tracking_id}</p>
            </div>
            <span className="self-start rounded-full bg-leaf-soft text-leaf font-semibold text-sm px-4 py-1.5">
              {c.status}
            </span>
          </div>

          {/* Progress */}
          <div className="mt-8 flex items-start">
            {stages.map((s, i) => (
              <div key={s} className="flex-1 flex flex-col items-center relative">
                {i > 0 && (
                  <div className={`absolute top-4 right-1/2 w-full h-1 -z-0 ${i <= current ? "bg-leaf" : "bg-slate-200"}`} />
                )}
                <div className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${
                  i <= current ? "bg-leaf text-white" : "bg-slate-200 text-slate-500"
                }`}>
                  {i <= current ? "✓" : i + 1}
                </div>
                <p className={`mt-2 text-[11px] sm:text-xs text-center ${i <= current ? "text-navy font-semibold" : "text-slate-400"}`}>
                  {s}
                </p>
              </div>
            ))}
          </div>

          {/* Details */}
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 text-sm">
            <div><dt className="text-slate-500">Category</dt><dd className="font-medium">{c.category}</dd></div>
            <div><dt className="text-slate-500">Area</dt><dd className="font-medium">{c.area}</dd></div>
            <div><dt className="text-slate-500">Priority</dt><dd className="font-medium">{c.priority || "Not yet set"}</dd></div>
            <div><dt className="text-slate-500">Department</dt><dd className="font-medium">{c.department || "Not yet assigned"}</dd></div>
            <div className="sm:col-span-2"><dt className="text-slate-500">Description</dt><dd className="font-medium">{c.description}</dd></div>
            <div><dt className="text-slate-500">Filed on</dt><dd className="font-medium">{new Date(c.created_at).toLocaleString()}</dd></div>
            {c.remarks && <div><dt className="text-slate-500">Remarks</dt><dd className="font-medium">{c.remarks}</dd></div>}
          </dl>

          {c.photo_url && (
            <img src={c.photo_url} alt="Complaint evidence" className="mt-6 rounded-xl max-h-72 object-cover" />
          )}
        </div>
      )}
    </div>
  );
}
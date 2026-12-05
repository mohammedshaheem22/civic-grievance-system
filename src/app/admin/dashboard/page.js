"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { getSession, departments } from "@/lib/auth";
import AdminBar from "@/components/AdminBar";

const statuses = ["Submitted", "Verified", "Assigned", "In Progress", "Resolved"];
const priorities = ["Low", "Medium", "High", "Urgent"];
const badge = {
  Submitted: "bg-slate-100 text-slate-700",
  Verified: "bg-blue-100 text-blue-700",
  Assigned: "bg-amber-100 text-amber-700",
  "In Progress": "bg-orange-100 text-orange-700",
  Resolved: "bg-green-100 text-green-700",
};
const field =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-leaf";

export default function Dashboard() {
  const router = useRouter();
  const [session, setSess] = useState(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(null);
  const [edit, setEdit] = useState({});
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(async (s) => {
    setLoading(true);
    let query = supabase.from("complaints").select("*").order("created_at", { ascending: false });
    if (s.role === "official") query = query.eq("department", s.department);
    const { data, error } = await query;
    if (error) setMsg(error.message);
    setRows(data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    const s = getSession();
    if (!s) return router.replace("/admin");
    setSess(s);
    load(s);
  }, [router, load]);

  const open = (c) => {
    setSel(c);
    setMsg("");
    setEdit({
      status: c.status,
      priority: c.priority || "",
      department: c.department || "",
      remarks: c.remarks || "",
    });
  };

  const save = async () => {
    setSaving(true);
    setMsg("");
    const { error } = await supabase
      .from("complaints")
      .update({
        status: edit.status,
        priority: edit.priority || null,
        department: edit.department || null,
        remarks: edit.remarks || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", sel.id);
    setSaving(false);
    if (error) return setMsg(error.message);
    setSel(null);
    load(session);
  };

  if (!session) return null;

  const isAdmin = session.role === "admin";
  const shown = rows.filter(
    (r) =>
      (filter === "All" || r.status === filter) &&
      (q === "" ||
        r.tracking_id.toLowerCase().includes(q.toLowerCase()) ||
        r.area.toLowerCase().includes(q.toLowerCase()))
  );
  const count = (s) => rows.filter((r) => r.status === s).length;
  const statusOptions = isAdmin ? statuses : ["Assigned", "In Progress", "Resolved"];

  return (
    <div>
      <AdminBar session={session} />
      <div className="max-w-6xl mx-auto px-5 py-8">
        <h1 className="text-3xl font-bold text-navy">
          {isAdmin ? "All Complaints" : `${session.department} Complaints`}
        </h1>
        <div className="w-12 h-1 bg-leaf mt-2 mb-6 rounded" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            ["Total", rows.length, "text-navy"],
            ["Submitted", count("Submitted"), "text-slate-600"],
            ["In Progress", count("In Progress") + count("Assigned"), "text-orange-600"],
            ["Resolved", count("Resolved"), "text-leaf"],
          ].map(([label, n, color]) => (
            <div key={label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
              <p className="text-xs uppercase tracking-widest text-slate-500">{label}</p>
              <p className={`text-3xl font-bold serif ${color}`}>{n}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mb-4">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by ID or area"
            className="flex-1 min-w-[200px] rounded-full border border-slate-300 bg-white px-5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-leaf"
          />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm">
            <option>All</option>
            {statuses.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-navy text-white">
              <tr>
                {["ID", "Category", "Area", "Status", "Priority", "Department", "Filed", ""].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-500">Loading...</td></tr>}
              {!loading && shown.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-500">No complaints found.</td></tr>
              )}
              {shown.map((r) => (
                <tr key={r.id} className="border-t border-slate-100 hover:bg-leaf-soft/50">
                  <td className="px-4 py-3 font-semibold text-navy whitespace-nowrap">{r.tracking_id}</td>
                  <td className="px-4 py-3">{r.category}</td>
                  <td className="px-4 py-3">{r.area}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${badge[r.status]}`}>{r.status}</span>
                  </td>
                  <td className="px-4 py-3">{r.priority || "-"}</td>
                  <td className="px-4 py-3">{r.department || "-"}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{new Date(r.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => open(r)} className="rounded-full bg-leaf text-white px-4 py-1 text-xs font-semibold hover:bg-green-700">
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {sel && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setSel(null)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-500">Complaint</p>
                <h2 className="text-2xl font-bold text-navy">{sel.tracking_id}</h2>
              </div>
              <button onClick={() => setSel(null)} className="text-slate-400 hover:text-slate-700 text-2xl leading-none">×</button>
            </div>

            <dl className="mt-5 grid gap-3 sm:grid-cols-2 text-sm">
              <div><dt className="text-slate-500">Citizen</dt><dd className="font-medium">{sel.name} · {sel.phone}</dd></div>
              <div><dt className="text-slate-500">Category</dt><dd className="font-medium">{sel.category}</dd></div>
              <div><dt className="text-slate-500">Area</dt><dd className="font-medium">{sel.area}</dd></div>
              <div><dt className="text-slate-500">Landmark</dt><dd className="font-medium">{sel.address || "-"}</dd></div>
              <div className="sm:col-span-2"><dt className="text-slate-500">Description</dt><dd className="font-medium">{sel.description}</dd></div>
            </dl>

            {sel.latitude && (
              <a
                className="inline-block mt-3 text-sm text-leaf font-semibold underline"
                target="_blank"
                rel="noreferrer"
                href={`https://www.openstreetmap.org/?mlat=${sel.latitude}&mlon=${sel.longitude}#map=17/${sel.latitude}/${sel.longitude}`}
              >
                View on map ↗
              </a>
            )}
            {sel.photo_url && <img src={sel.photo_url} alt="Evidence" className="mt-4 rounded-xl max-h-64 object-cover" />}

            <hr className="my-6" />

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select className={field} value={edit.status} onChange={(e) => setEdit({ ...edit, status: e.target.value })}>
                  {statusOptions.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Priority</label>
                <select disabled={!isAdmin} className={field} value={edit.priority} onChange={(e) => setEdit({ ...edit, priority: e.target.value })}>
                  <option value="">Not set</option>
                  {priorities.map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Department</label>
                <select disabled={!isAdmin} className={field} value={edit.department} onChange={(e) => setEdit({ ...edit, department: e.target.value })}>
                  <option value="">Not assigned</option>
                  {departments.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Remarks (visible to citizen)</label>
              <textarea rows={3} className={field} value={edit.remarks} onChange={(e) => setEdit({ ...edit, remarks: e.target.value })} />
            </div>

            {msg && <p className="mt-4 rounded-lg bg-red-50 text-red-700 text-sm px-4 py-2">{msg}</p>}

            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setSel(null)} className="rounded-full border border-slate-300 px-6 py-2 text-sm font-semibold">Cancel</button>
              <button onClick={save} disabled={saving} className="rounded-full bg-navy text-white px-6 py-2 text-sm font-semibold hover:bg-navy-mid disabled:opacity-60">
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
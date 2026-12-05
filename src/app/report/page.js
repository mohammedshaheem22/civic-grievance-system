"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

const categories = [
  "Pothole / Road Damage",
  "Streetlight Failure",
  "Drainage / Sewage",
  "Garbage / Waste",
  "Other",
];

function makeId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `CIV-${new Date().getFullYear()}-${s}`;
}

const input =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-leaf focus:border-leaf";

export default function Report() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", category: categories[0],
    description: "", area: "", address: "",
  });
  const [coords, setCoords] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [trackingId, setTrackingId] = useState("");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const useLocation = () => {
    if (!navigator.geolocation) return setError("Location is not supported on this browser.");
    navigator.geolocation.getCurrentPosition(
      (p) => setCoords({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => setError("Could not get your location. Please type the address instead.")
    );
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const id = makeId();
      let photo_url = null;

      if (file) {
        const ext = file.name.split(".").pop();
        const path = `${id}-${Date.now()}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("complaint-photos")
          .upload(path, file);
        if (upErr) throw upErr;
        photo_url = supabase.storage.from("complaint-photos").getPublicUrl(path).data.publicUrl;
      }

      const { error: insErr } = await supabase.from("complaints").insert({
        tracking_id: id,
        ...form,
        latitude: coords?.lat ?? null,
        longitude: coords?.lng ?? null,
        photo_url,
      });
      if (insErr) throw insErr;

      setTrackingId(id);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (trackingId) {
    return (
      <div className="max-w-xl mx-auto px-5 py-20 text-center">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-10">
          <div className="w-16 h-16 mx-auto rounded-full bg-leaf text-white flex items-center justify-center text-3xl">✓</div>
          <h1 className="text-3xl font-bold text-navy mt-5">Complaint Submitted</h1>
          <p className="text-slate-600 mt-2">Save this tracking ID to check your complaint status.</p>
          <div className="mt-6 rounded-xl bg-leaf-soft border border-leaf/30 py-4 text-2xl font-bold tracking-widest text-navy">
            {trackingId}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigator.clipboard.writeText(trackingId)}
              className="rounded-full border border-navy text-navy px-5 py-2 text-sm font-semibold hover:bg-navy hover:text-white transition"
            >
              Copy ID
            </button>
            <a href="/track" className="rounded-full bg-leaf text-white px-5 py-2 text-sm font-semibold hover:bg-green-700 transition">
              Track Complaint
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold text-navy">Report a Civic Issue</h1>
      <div className="w-12 h-1 bg-leaf mt-2 mb-8 rounded" />

      <form onSubmit={submit} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name *</label>
            <input required className={input} value={form.name} onChange={set("name")} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone Number *</label>
            <input required type="tel" pattern="[0-9]{10}" title="10-digit phone number" className={input} value={form.phone} onChange={set("phone")} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium mb-1">Email (optional)</label>
            <input type="email" className={input} value={form.email} onChange={set("email")} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Issue Category *</label>
            <select className={input} value={form.category} onChange={set("category")}>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Describe the Problem *</label>
          <textarea required rows={4} className={input} value={form.description} onChange={set("description")} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium mb-1">Area / Ward *</label>
            <input required className={input} placeholder="e.g. Kadri, Bejai" value={form.area} onChange={set("area")} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Street / Landmark</label>
            <input className={input} value={form.address} onChange={set("address")} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={useLocation} className="rounded-full border border-leaf text-leaf px-4 py-2 text-sm font-semibold hover:bg-leaf hover:text-white transition">
            📍 Use my current location
          </button>
          {coords && <span className="text-sm text-leaf">Location captured ✓</span>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Photograph (evidence)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-leaf-soft file:px-4 file:py-2 file:font-semibold file:text-leaf hover:file:bg-green-100"
          />
        </div>

        {error && <p className="rounded-lg bg-red-50 text-red-700 text-sm px-4 py-3">{error}</p>}

        <button
          disabled={loading}
          className="w-full rounded-full bg-navy text-white py-3 font-semibold hover:bg-navy-mid transition disabled:opacity-60"
        >
          {loading ? "Submitting..." : "Submit Complaint"}
        </button>
      </form>
    </div>
  );
}
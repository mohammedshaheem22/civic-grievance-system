import Link from "next/link";

const steps = [
  { n: "1", title: "Report", text: "Describe the issue, mark the location and attach a photo." },
  { n: "2", title: "Get a Tracking ID", text: "Every complaint receives a unique ID instantly." },
  { n: "3", title: "Action", text: "Officials verify it and assign the concerned department." },
  { n: "4", title: "Resolved", text: "Follow the status until the issue is fixed." },
];

const categories = [
  { icon: "🕳️", name: "Potholes", text: "Damaged and unsafe roads" },
  { icon: "💡", name: "Streetlights", text: "Non-functional street lighting" },
  { icon: "🚰", name: "Drainage", text: "Blocked or overflowing drains" },
  { icon: "🗑️", name: "Garbage", text: "Uncollected waste and dumping" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-navy-mid to-leaf text-white">
        <div className="max-w-6xl mx-auto px-5 py-24 text-center">
          <p className="fade-up text-green-300 uppercase tracking-[0.25em] text-xs mb-4">
            E-Governance · Smart Cities
          </p>
          <h1 className="fade-up delay-1 text-4xl md:text-6xl font-bold leading-tight">
            Your Voice. Your City.<br />Real Change.
          </h1>
          <p className="fade-up delay-2 mt-6 max-w-2xl mx-auto text-slate-200 text-lg">
            Report potholes, faulty streetlights and drainage problems in seconds, and
            track every complaint until it is resolved.
          </p>
          <div className="fade-up delay-2 mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/report" className="rounded-full bg-white text-navy px-7 py-3 font-semibold hover:bg-green-100 transition">
              Report an Issue
            </Link>
            <Link href="/track" className="rounded-full border border-white/60 px-7 py-3 font-semibold hover:bg-white/10 transition">
              Track Complaint
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-5 py-20">
        <h2 className="text-3xl font-bold text-navy text-center">How It Works</h2>
        <div className="w-16 h-1 bg-leaf mx-auto mt-3 mb-12 rounded" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:-translate-y-1 hover:shadow-lg transition">
              <div className="w-10 h-10 rounded-full bg-leaf text-white flex items-center justify-center font-bold mb-4">
                {s.n}
              </div>
              <h3 className="text-lg font-bold text-navy mb-1">{s.title}</h3>
              <p className="text-sm text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-leaf-soft">
        <div className="max-w-6xl mx-auto px-5 py-20">
          <h2 className="text-3xl font-bold text-navy text-center">What You Can Report</h2>
          <div className="w-16 h-1 bg-leaf mx-auto mt-3 mb-12 rounded" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link href="/report" key={c.name} className="bg-white rounded-2xl p-7 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition">
                <div className="text-4xl mb-3">{c.icon}</div>
                <h3 className="text-lg font-bold text-navy">{c.name}</h3>
                <p className="text-sm text-slate-600 mt-1">{c.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SDG strip */}
      <section className="max-w-6xl mx-auto px-5 py-16 text-center">
        <h2 className="text-2xl font-bold text-navy mb-6">Aligned with the UN Sustainable Development Goals</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <span className="rounded-full bg-[#fd9d24] text-white px-5 py-2 font-semibold text-sm">SDG 11 · Sustainable Cities & Communities</span>
          <span className="rounded-full bg-[#00689d] text-white px-5 py-2 font-semibold text-sm">SDG 16 · Peace, Justice & Strong Institutions</span>
        </div>
      </section>
    </>
  );
}
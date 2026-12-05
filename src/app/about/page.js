export const metadata = { title: "About | CivicVoice" };

const objectives = [
  "Enable citizens to report civic issues such as potholes, streetlight failures and drainage problems with descriptions, locations and photographs.",
  "Provide complaint tracking so citizens can check the status of their complaint using a unique tracking ID until it is resolved.",
  "Provide an administrator dashboard to verify complaints, assign them to the concerned departments and update their progress.",
  "Maintain complaint records and generate reports to identify frequently reported issues and improve transparency and accountability.",
];

const users = [
  { title: "Citizens", text: "Register complaints and track their progress using a tracking ID." },
  { title: "Department Officials", text: "Act on the complaints assigned to their department and update the status." },
  { title: "Administrator", text: "Verifies complaints, sets priority, assigns departments and monitors reports." },
];

export default function About() {
  return (
    <div>
      <section className="bg-gradient-to-br from-navy to-navy-mid text-white">
        <div className="max-w-4xl mx-auto px-5 py-16 text-center">
          <h1 className="text-4xl font-bold">About the Project</h1>
          <p className="mt-4 text-slate-200">
            A web-based system for reporting, tracking and resolving civic complaints
            within a municipal area.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-5 py-14 space-y-14">
        <section>
          <h2 className="text-2xl font-bold text-navy">Objectives</h2>
          <div className="w-12 h-1 bg-leaf mt-2 mb-6 rounded" />
          <ol className="space-y-4">
            {objectives.map((o, i) => (
              <li key={i} className="flex gap-4 bg-white rounded-xl p-5 shadow-sm border border-slate-100">
                <span className="shrink-0 w-8 h-8 rounded-full bg-leaf text-white flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </span>
                <p className="text-slate-700">{o}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy">Who Uses the System</h2>
          <div className="w-12 h-1 bg-leaf mt-2 mb-6 rounded" />
          <div className="grid gap-5 sm:grid-cols-3">
            {users.map((u) => (
              <div key={u.title} className="bg-leaf-soft rounded-xl p-5">
                <h3 className="font-bold text-navy mb-1">{u.title}</h3>
                <p className="text-sm text-slate-700">{u.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy">Sustainable Development Goals</h2>
          <div className="w-12 h-1 bg-leaf mt-2 mb-6 rounded" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl p-6 text-white bg-[#fd9d24]">
              <h3 className="font-bold text-lg">SDG 11: Sustainable Cities and Communities</h3>
              <p className="text-sm mt-2">
                Potholes, streetlights and drains are basic urban infrastructure, and reporting
                them quickly helps keep neighbourhoods safe and liveable.
              </p>
            </div>
            <div className="rounded-xl p-6 text-white bg-[#00689d]">
              <h3 className="font-bold text-lg">SDG 16: Peace, Justice and Strong Institutions</h3>
              <p className="text-sm mt-2">
                A traceable complaint record makes local authorities more transparent,
                accountable and responsive to the people they serve.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy">Societal Impact</h2>
          <div className="w-12 h-1 bg-leaf mt-2 mb-6 rounded" />
          <p className="text-slate-700 leading-relaxed">
            The system gives ordinary citizens a direct and simple channel to raise local
            problems without having to know which office to approach. Because the status of
            every complaint is visible, people can see that their concerns are being heard,
            and officials can be held accountable for delays. Recurring problems become easier
            to spot, which helps authorities plan repairs and maintenance instead of reacting
            to each complaint separately.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy">Project Team</h2>
          <div className="w-12 h-1 bg-leaf mt-2 mb-6 rounded" />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Mohammed Shaheem", "4SF25CS128"],
              ["S Chethan Raj", "4SF25CS166"],
              ["Prajwal B S", "4SF25CS252"],
              ["Yashash", "4SF25CS245"],
            ].map(([name, usn]) => (
              <div key={usn} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                <p className="font-semibold text-navy">{name}</p>
                <p className="text-sm text-slate-500">{usn}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-slate-600">
            Under the guidance of <strong>Mrs. Aparna Krishnan</strong>, Assistant Professor,
            Department of CSE, Sahyadri College of Engineering & Management, Mangaluru.
          </p>
        </section>
      </div>
    </div>
  );
}
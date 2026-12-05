import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/report", label: "Report Complaint" },
  { href: "/track", label: "Track Complaint" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur text-white shadow-md">
      <nav className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 px-5 py-3">
        <Link href="/" className="serif text-xl font-bold tracking-wide">
          Civic<span className="text-green-400">Voice</span>
        </Link>
        <div className="flex flex-wrap items-center gap-5 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-green-300 transition-colors">
              {l.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="rounded-full bg-leaf px-4 py-1.5 font-medium hover:bg-green-600 transition-colors"
          >
            Admin Login
          </Link>
        </div>
      </nav>
    </header>
  );
}
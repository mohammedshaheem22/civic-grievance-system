"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearSession } from "@/lib/auth";

export default function AdminBar({ session }) {
  const router = useRouter();
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex gap-5 font-medium">
          <Link href="/admin/dashboard" className="text-navy hover:text-leaf">Dashboard</Link>
          {session?.role === "admin" && (
            <Link href="/admin/reports" className="text-navy hover:text-leaf">Reports</Link>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-500">
            {session?.name}{session?.department ? ` · ${session.department}` : ""}
          </span>
          <button
            onClick={() => { clearSession(); router.push("/admin"); }}
            className="rounded-full border border-navy text-navy px-4 py-1 font-semibold hover:bg-navy hover:text-white transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
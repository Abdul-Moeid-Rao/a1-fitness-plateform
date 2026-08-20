"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Dumbbell } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/exercises", label: "Exercises" },
  { href: "/calculators", label: "Calculators" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827]/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Dumbbell className="h-6 w-6 text-[#C6FF00]" />
          <span>
            Lift<span className="text-[#C6FF00]">Club</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  pathname === l.href
                    ? "bg-white/10 text-[#C6FF00]"
                    : "text-gray-300 hover:text-white"
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          {session?.user ? (
            <>
              <Link
                href="/profile"
                className="rounded-full px-4 py-2 text-sm font-medium text-gray-300 hover:text-white"
              >
                My Account
              </Link>
              <button
                onClick={() => signOut().catch(() => window.location.reload())}
                className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold transition hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-4 py-2 text-sm font-medium text-gray-300 hover:text-white"
              >
                Log In
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-[#C6FF00] px-5 py-2 text-sm font-bold text-[#111827] transition hover:bg-[#a8d600]"
              >
                Join Free
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-[#111827] px-4 pb-4 md:hidden">
          <ul className="flex flex-col gap-1 pt-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-lg px-4 py-2.5 text-sm font-medium",
                    pathname === l.href
                      ? "bg-white/10 text-[#C6FF00]"
                      : "text-gray-300"
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex gap-2 px-4">
              {session?.user ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full border border-white/20 px-4 py-2 text-center text-sm font-semibold"
                  >
                    My Account
                  </Link>
                  <button
                    onClick={() => {
                      signOut().catch(() => window.location.reload());
                      setOpen(false);
                    }}
                    className="flex-1 rounded-full bg-[#C6FF00] px-4 py-2 text-sm font-bold text-[#111827]"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full border border-white/20 px-4 py-2 text-center text-sm font-semibold"
                  >
                    Log In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full bg-[#C6FF00] px-4 py-2 text-center text-sm font-bold text-[#111827]"
                  >
                    Join Free
                  </Link>
                </>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

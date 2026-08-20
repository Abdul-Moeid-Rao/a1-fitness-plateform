import Link from "next/link";
import { Dumbbell } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0d1420]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 text-lg font-bold">
            <Dumbbell className="h-5 w-5 text-[#C6FF00]" />
            Lift<span className="text-[#C6FF00]">Club</span>
          </Link>
          <p className="mt-3 text-sm text-gray-400">
            Train smarter with our exercise library, health calculators, and
            expert content.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400">
            Platform
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/exercises" className="text-gray-300 hover:text-[#C6FF00]">Exercise Library</Link></li>
            <li><Link href="/calculators" className="text-gray-300 hover:text-[#C6FF00]">Calculators</Link></li>
            <li><Link href="/blog" className="text-gray-300 hover:text-[#C6FF00]">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400">
            Company
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="text-gray-300 hover:text-[#C6FF00]">About</Link></li>
            <li><Link href="/contact" className="text-gray-300 hover:text-[#C6FF00]">Contact</Link></li>
            <li><Link href="/faq" className="text-gray-300 hover:text-[#C6FF00]">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400">
            Legal
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="text-gray-300 hover:text-[#C6FF00]">Privacy Policy</Link></li>
            <li><Link href="/terms" className="text-gray-300 hover:text-[#C6FF00]">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Abdul Moeid Rao & Team | All rights reserved.
      </div>
    </footer>
  );
}

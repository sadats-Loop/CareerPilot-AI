import Link from "next/link";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold tracking-tight text-gray-950">
          Starter<span className="text-indigo-600">.</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <Link className="text-sm font-medium text-gray-600 hover:text-gray-950" href="/">Home</Link>
          <Link className="text-sm font-medium text-gray-600 hover:text-gray-950" href="/about">About</Link>
          <Link className="text-sm font-medium text-gray-600 hover:text-gray-950" href="/contact">Contact</Link>
          <Link className="text-sm font-medium text-gray-600 hover:text-gray-950" href="/dashboard">Dashboard</Link>
        </nav>

        <button
          type="button"
          aria-label="Open menu"
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
        >
          <Menu size={22} />
        </button>
      </div>
    </header>
  );
}
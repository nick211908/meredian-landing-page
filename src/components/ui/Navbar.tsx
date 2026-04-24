"use client";

import Link from "next/link";
import { Compass } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-stone-100 bg-stone-50/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Compass className="h-8 w-8 text-emerald-600" />
          <span className="text-xl font-bold tracking-tight text-stone-900">Meridian</span>
        </div>
        <div className="hidden md:block">
          <div className="flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium text-stone-600 hover:text-emerald-600">Features</Link>
            <Link href="#pricing" className="text-sm font-medium text-stone-600 hover:text-emerald-600">Pricing</Link>
            <Link href="/login" className="text-sm font-medium text-stone-600 hover:text-emerald-600">Log in</Link>
            <Link 
              href="/waitlist" 
              className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

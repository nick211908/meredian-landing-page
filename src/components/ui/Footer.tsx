import { Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-50 border-t border-stone-100">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-2">
          <Compass className="h-6 w-6 text-emerald-600" />
          <span className="text-lg font-bold tracking-tight text-stone-900">Meridian</span>
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <p className="text-center text-xs leading-5 text-stone-500 mb-4">
            Meridian is a leading B2B sales intelligence tool helping teams master B2B sales techniques, tools, and analytics. 
            Discover the best B2B sales prospecting techniques and close more deals with hiring intent data.
          </p>
          <p className="text-center text-xs leading-5 text-stone-500">
            &copy; {new Date().getFullYear()} Meridian Labs. All rights reserved.
          </p>
        </div>
        <div className="flex justify-center space-x-6 md:order-2">
          <a href="#" className="text-sm text-stone-500 hover:text-stone-900">Terms</a>
          <a href="#" className="text-sm text-stone-500 hover:text-stone-900">Privacy</a>
          <a href="#" className="text-sm text-stone-500 hover:text-stone-900">Contact</a>
        </div>
      </div>
    </footer>
  );
}

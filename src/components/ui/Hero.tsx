import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-stone-50">
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:pb-32 lg:flex lg:px-8 lg:pt-32">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <a href="#" className="inline-flex space-x-6">
              <span className="rounded-full bg-emerald-600/10 px-3 py-1 text-sm font-semibold leading-6 text-emerald-600 ring-1 ring-inset ring-emerald-600/10">
                New: Salesforce Integration
              </span>
            </a>
          </div>
          <h1 className="mt-10 text-4xl font-bold tracking-tight text-stone-900 sm:text-6xl">
            Modern B2B sales techniques start with better signals.
          </h1>
          <p className="mt-6 text-lg leading-8 text-stone-600">
            Meridian is a powerful B2B sales intelligence tool that turns job postings into early buying signals. Master b2b sales prospecting techniques and know who to contact months before your competitors.
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <a
              href="/waitlist"
              className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-all"
            >
              Start Your 7-Day Free Trial
            </a>
            <a href="#features" className="text-sm font-semibold leading-6 text-stone-900 flex items-center gap-1">
              Learn how it works <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-10 flex flex-col gap-y-3 sm:flex-row sm:gap-x-8 sm:gap-y-0 text-sm text-stone-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              10 free alerts included
            </div>
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <div className="rounded-xl bg-emerald-900/5 p-2 ring-1 ring-inset ring-emerald-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
              <div className="w-[57rem] rounded-md bg-white shadow-2xl ring-1 ring-stone-900/10 p-4 border border-stone-100">
                <div className="flex items-center justify-between border-b pb-4 mb-4">
                  <div className="flex gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="text-xs font-medium text-stone-400">Meridian Dashboard — Feed</div>
                </div>
                <div className="space-y-4">
                  <div className="p-3 bg-emerald-50/50 rounded-lg border border-emerald-100 flex justify-between items-center">
                    <div>
                      <div className="text-xs font-bold text-emerald-600 mb-1">GROWTH SIGNAL</div>
                      <div className="text-sm font-semibold text-stone-900">Acme Corp is hiring 4 Account Managers</div>
                      <div className="text-xs text-stone-500">Signal: Budget expansion for CS and Retention.</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-medium text-stone-400">2h ago</div>
                      <button className="text-xs text-emerald-600 font-bold mt-1">View Lead</button>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-stone-100 flex justify-between items-center opacity-60">
                    <div>
                      <div className="text-xs font-bold text-stone-400 mb-1">TECH EXPANSION</div>
                      <div className="text-sm font-semibold text-stone-900">Globex is hiring 2 DevOps Engineers</div>
                      <div className="text-xs text-stone-500">Signal: Infrastructure migration or platform scaling.</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-medium text-stone-400">5h ago</div>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-stone-100 flex justify-between items-center opacity-40">
                    <div>
                      <div className="text-xs font-bold text-stone-400 mb-1">SALES OPS</div>
                      <div className="text-sm font-semibold text-stone-900">Cyberdyne posted for 1 CRM Admin</div>
                      <div className="text-xs text-stone-500">Signal: CRM cleanup or tool consolidation mandate.</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-medium text-stone-400">1d ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

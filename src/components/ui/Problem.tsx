import { Zap, Clock, ShieldAlert } from "lucide-react";

export default function Problem() {
  return (
    <div className="bg-stone-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-emerald-600">The Problem</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Move upstream — before budget is spent.
          </p>
          <p className="mt-6 text-lg leading-8 text-stone-600">
            What is sales intelligence? It's the ability to find and use data to close more deals. 
            When a company starts hiring, it’s not just filling roles — it’s allocating budget and adopting tools. 
            Meridian provides an AI powered sales intelligence platform to decode these signals.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-stone-900">
                <Clock className="h-5 w-5 flex-none text-emerald-600" aria-hidden="true" />
                The Late Arrival
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-stone-600">
                <p className="flex-auto">Traditional lead lists are reactive. You're competing with 50 other reps for the same "warm" lead that's actually already cold.</p>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-stone-900">
                <ShieldAlert className="h-5 w-5 flex-none text-emerald-600" aria-hidden="true" />
                Zero Context
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-stone-600">
                <p className="flex-auto">Cold outreach feels... cold. Without knowing the "Why" behind a company's search, your message is just noise in an overcrowded inbox.</p>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-stone-900">
                <Zap className="h-5 w-5 flex-none text-emerald-600" aria-hidden="true" />
                The Meridian Advantage
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-stone-600">
                <p className="flex-auto">Decode hiring intent. Know that a new DevOps hire means an infrastructure budget, and a new VP of Sales means a CRM mandate.</p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

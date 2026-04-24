import { Check } from "lucide-react";

const tiers = [
  {
    name: 'Starter',
    id: 'tier-starter',
    href: '#',
    priceMonthly: '$199',
    description: 'Perfect for individual reps starting their signal journey.',
    features: ['Up to 20 alerts/week', 'Email delivery', 'Basic contact discovery', 'LinkedIn profile links'],
    mostPopular: false,
  },
  {
    name: 'Growth',
    id: 'tier-growth',
    href: '#',
    priceMonthly: '$299',
    description: 'Best for power users and small sales teams.',
    features: [
      'Up to 50 alerts/week',
      'Slack + Email delivery',
      'Advanced signal types',
      'Priority contact verified emails',
      'Territory controls',
    ],
    mostPopular: true,
  },
  {
    name: 'Pro',
    id: 'tier-pro',
    href: '#',
    priceMonthly: '$499',
    description: 'Unlimited signals for growing sales organizations.',
    features: [
      'Unlimited alerts',
      'CRM sync (HubSpot/Salesforce)',
      'Team dashboard',
      'Custom signal categories',
      'Dedicated success manager',
    ],
    mostPopular: false,
  },
]

export default function Pricing() {
  return (
    <div id="pricing" className="bg-stone-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl sm:text-center">
          <h2 className="text-base font-semibold leading-7 text-emerald-600">Pricing</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Choose the right plan for your pipeline.
          </p>
          <p className="mt-6 text-lg leading-8 text-stone-600">
            All plans include a 7-day free trial. No credit card required to get started.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-y-6 sm:mt-20 lg:max-w-none lg:grid-cols-3 lg:gap-x-8">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col rounded-3xl p-8 ring-1 ring-stone-200 bg-white ${
                tier.mostPopular ? 'ring-2 ring-emerald-600' : ''
              }`}
            >
              {tier.mostPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-semibold leading-8 text-stone-900">{tier.name}</h3>
              <p className="mt-4 text-sm leading-6 text-stone-600">{tier.description}</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-4xl font-bold tracking-tight text-stone-900">{tier.priceMonthly}</span>
                <span className="text-sm font-semibold leading-6 text-stone-600">/month</span>
              </p>
              <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-stone-600">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-emerald-600" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="/waitlist"
                className={`mt-8 block rounded-full px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-all ${
                  tier.mostPopular
                    ? 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-500 focus-visible:outline-emerald-600'
                    : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                }`}
              >
                Start Trial
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

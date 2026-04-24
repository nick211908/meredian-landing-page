import { 
  TrendingUp, 
  Terminal, 
  Gavel, 
  Settings, 
  Users,
  Search,
  MessageSquare,
  Repeat
} from "lucide-react";

const features = [
  {
    name: 'Growth Signals',
    description: 'Detect mass hiring in CS, Sales, and Account Management. A clear sign of budget expansion.',
    icon: TrendingUp,
  },
  {
    name: 'Tech Expansion',
    description: 'Infrastructure, DevOps, and Platform hires indicate large-scale technical shifts.',
    icon: Terminal,
  },
  {
    name: 'Compliance & Security',
    description: 'Identify Legal and Risk hires that signal upcoming security audits or regulation needs.',
    icon: Gavel,
  },
  {
    name: 'Sales Ops & CRM',
    description: 'Hiring for CRM Admins or Enablement means a tooling mandate is in play.',
    icon: Settings,
  },
  {
    name: 'Executive Movements',
    description: 'VP and C-level hires that indicate a major strategic shift in company direction.',
    icon: Users,
  },
  {
    name: 'Contact Discovery',
    description: 'We surface the economic buyer, not the recruiter. Get LinkedIn profiles and verified emails.',
    icon: Search,
  },
];

export default function Features() {
  return (
    <div id="features" className="bg-stone-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-emerald-600">Advanced B2B Sales Analytics</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Everything you need to master b2b sales methods.
          </p>
          <p className="mt-6 text-lg leading-8 text-stone-600">
            Meridian leverages b2b sales intelligence tools and analytics to monitor job boards and package intent signals directly into your workflow.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-stone-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600">
                    <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-stone-600">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
        
        <div className="mt-32 rounded-3xl bg-stone-900 px-6 py-16 sm:px-16 lg:flex lg:items-center lg:gap-x-20 lg:px-24">
          <div className="lg:min-w-0 lg:flex-1">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Integrated where you live.</h2>
            <p className="mt-4 text-lg leading-8 text-stone-300">
              No new tool to adopt. Meridian pushes signals directly into your existing stack so you never miss a beat.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-white">
                <MessageSquare className="h-6 w-6 text-emerald-400" />
                <span className="font-semibold">Slack</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Repeat className="h-6 w-6 text-emerald-400" />
                <span className="font-semibold">CRM Sync</span>
              </div>
              <div className="flex items-center gap-2 text-white text-opacity-50 italic">
                <span>+ HubSpot, Salesforce, Outreach</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

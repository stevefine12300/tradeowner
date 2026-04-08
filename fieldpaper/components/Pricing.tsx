"use client";

import TrialForm from "./TrialForm";

const tiers = [
  {
    name: "Starter",
    price: "£149",
    description: "Everything you need to get found on Google and start taking bookings online.",
    features: [
      "AI-built, Google-optimised website",
      "Local SEO setup (service + location pages)",
      "Online booking widget",
      "Automated review collection (SMS + email)",
      "Accreditation badge display",
      "Custom domain included",
      "Mobile-first dashboard",
    ],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "£249",
    description: "For tradespeople ready to build a repeat-customer base and ditch lead platforms for good.",
    features: [
      "Everything in Starter",
      "Email & SMS marketing automation",
      "Annual service reminders",
      "Seasonal campaigns",
      "Win-back campaigns",
      "Full customer CRM",
      "Branded customer portal",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "£349",
    description: "For growing firms that want premium branding, analytics, and dedicated support.",
    features: [
      "Everything in Growth",
      "Branded mobile app",
      "Advanced analytics dashboard",
      "Priority support (phone + chat)",
      "Multi-location support",
      "Custom integrations",
      "Quarterly strategy review",
    ],
    cta: "Start free trial",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Simple pricing. No contracts.
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Month-to-month. We earn your business every month. Most customers replace their Checkatrade spend entirely.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 ${
                tier.highlighted
                  ? "bg-slate-900 border-2 border-slate-900 shadow-xl"
                  : "bg-white border border-slate-200"
              }`}
            >
              {tier.highlighted && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full mb-5">
                  Most popular
                </div>
              )}
              <div className="mb-1">
                <span className={`text-sm font-semibold ${tier.highlighted ? "text-slate-300" : "text-slate-500"}`}>
                  {tier.name}
                </span>
              </div>
              <div className="mb-2">
                <span className={`text-4xl font-bold ${tier.highlighted ? "text-white" : "text-slate-900"}`}>
                  {tier.price}
                </span>
                <span className={`text-sm ml-1 ${tier.highlighted ? "text-slate-400" : "text-slate-400"}`}>/mo</span>
              </div>
              <p className={`text-sm mb-6 leading-relaxed ${tier.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                {tier.description}
              </p>
              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <svg
                      className={`w-4 h-4 flex-shrink-0 mt-0.5 ${tier.highlighted ? "text-orange-400" : "text-green-500"}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className={tier.highlighted ? "text-slate-300" : "text-slate-700"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#trial"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("trial")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                  tier.highlighted
                    ? "bg-orange-500 hover:bg-orange-600 text-white"
                    : "bg-slate-900 hover:bg-slate-800 text-white"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm text-slate-400">
            30-day free trial on all plans · No setup fees · Cancel anytime · 1.5% processing fee on platform bookings only
          </p>
        </div>

        <div className="mt-12 bg-white border border-slate-200 rounded-2xl p-8 max-w-2xl mx-auto text-center">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Start your 30-day free trial</h3>
          <p className="text-slate-500 text-sm mb-6">
            See your site live and ranking before you pay a penny.
          </p>
          <div className="flex justify-center">
            <TrialForm size="md" />
          </div>
        </div>
      </div>
    </section>
  );
}

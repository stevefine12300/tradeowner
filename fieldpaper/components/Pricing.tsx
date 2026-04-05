import WaitlistForm from "./WaitlistForm";

export default function Pricing() {
  return (
    <section className="bg-slate-50 py-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          Simple pricing for growing construction teams
        </h2>
        <p className="text-lg text-slate-500 mb-10">
          We&apos;re still in early access. Get in now and lock in our best rate
          — forever.
        </p>

        <div className="bg-white border-2 border-orange-200 rounded-2xl p-8 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-semibold mb-6">
            Early access pricing
          </div>
          <div className="mb-6">
            <span className="text-5xl font-bold text-slate-900">Free</span>
            <span className="text-slate-400 ml-2">during beta</span>
          </div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited reps and jobs",
              "Automated commission calculations",
              "Split commission support",
              "Draw against commission tracking",
              "Rep-facing commission statements",
              "PDF export for payroll",
              "Lock in early-access pricing",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-slate-700">
                <svg
                  className="w-4 h-4 text-green-500 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <WaitlistForm size="md" />
        </div>

        <p className="text-xs text-slate-400 mt-4">
          No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  );
}

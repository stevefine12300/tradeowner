export default function BeforeAfter() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Stop renting customers. Start owning them.
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Every customer you win through Checkatrade belongs to Checkatrade. Every customer you win through TradeOwner belongs to you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Before */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center">
                <svg
                  className="w-3 h-3 text-slate-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                Paying for leads
              </span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-slate-200">
                  <span className="text-slate-600">Checkatrade subscription</span>
                  <span className="font-semibold text-red-600">-£280/mo</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200">
                  <span className="text-slate-600">Leads received this month</span>
                  <span className="font-semibold text-slate-700">14</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200">
                  <span className="text-slate-600">Called back</span>
                  <span className="font-semibold text-slate-700">14</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200">
                  <span className="text-slate-600">Didn&apos;t answer / tyre-kickers</span>
                  <span className="font-semibold text-red-600">9</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200">
                  <span className="text-slate-600">Same lead sent to competitors</span>
                  <span className="font-semibold text-red-600">Up to 4 others</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-600">Customers you own for repeat work</span>
                  <span className="font-semibold text-red-600">0 — they&apos;re Checkatrade&apos;s</span>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Paying £280/mo to compete on price with 4 other plumbers
            </div>
          </div>

          {/* After */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                <svg
                  className="w-3 h-3 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </div>
              <span className="text-sm font-semibold text-green-600 uppercase tracking-wider">
                With TradeOwner
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-slate-200">
                  <span className="text-slate-600">TradeOwner subscription</span>
                  <span className="font-semibold text-slate-700">£149/mo</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200">
                  <span className="text-slate-600">Google ranking</span>
                  <span className="font-semibold text-green-600">#1 for &quot;plumber bristol&quot;</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200">
                  <span className="text-slate-600">Enquiries this month</span>
                  <span className="font-semibold text-slate-700">18</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200">
                  <span className="text-slate-600">Shared with competitors</span>
                  <span className="font-semibold text-green-600">Nobody — exclusive to you</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200">
                  <span className="text-slate-600">Google reviews collected (auto)</span>
                  <span className="font-semibold text-green-600">+6 this month</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-600">Customers you own for repeat work</span>
                  <span className="font-semibold text-green-600">All of them</span>
                </div>
              </div>
              <div className="mt-4 bg-orange-50 border border-orange-100 rounded-lg p-2.5 text-xs text-orange-700 text-center font-medium">
                Replaced £280/mo Checkatrade spend with £149/mo TradeOwner. Saved £131/mo.
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-green-600 font-medium">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Customers find you. You keep them. Forever.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

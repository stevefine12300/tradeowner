"use client";

import WaitlistForm from "./WaitlistForm";

export default function Hero() {
  return (
    <section className="bg-white pt-16 pb-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 border border-orange-200 rounded-full text-xs font-medium text-orange-700 mb-6">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
            Built for construction sales teams
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
            Your reps close the deals.
            <br />
            <span className="text-orange-500">FieldPaper cuts the checks.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-10 max-w-2xl">
            Stop calculating commissions in spreadsheets. FieldPaper
            automatically tracks, calculates, and exports commission payouts for
            your construction sales team — accurate, transparent, and
            dispute-free.
          </p>

          {/* Waitlist form */}
          <div id="waitlist" className="mb-12">
            <WaitlistForm size="lg" />
            <p className="text-sm text-slate-400 mt-3">
              Free during early access. No credit card required.
            </p>
          </div>
        </div>

        {/* Demo card */}
        <div className="mt-4 grid md:grid-cols-2 gap-4 max-w-4xl">
          {/* Input */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-red-400 rounded-full"></div>
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="ml-2 text-xs text-slate-400 font-mono">
                Jobs this pay period
              </span>
            </div>
            <div className="space-y-3 text-sm font-mono text-slate-600">
              <p>Rep: Jake Morrison</p>
              <p>Peterson re-roof — $18,500 @ 8%</p>
              <p>Miller full replacement — $24,000 @ 8%</p>
              <p>Gutters add-on — $3,200 @ 5%</p>
              <p>Draw already paid: $1,000</p>
            </div>
          </div>

          {/* Output */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Commission Statement
              </span>
              <span className="text-xs px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 rounded-full font-medium">
                Auto-calculated
              </span>
            </div>
            <div className="mb-3 text-sm font-semibold text-slate-900">Jake Morrison — Apr 2026</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-700">
                <span>Peterson re-roof</span>
                <span>$1,480.00</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Miller full replacement</span>
                <span>$1,920.00</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Gutters add-on</span>
                <span>$160.00</span>
              </div>
              <div className="border-t border-slate-100 pt-2 flex justify-between text-slate-500 text-xs">
                <span>Total earned</span>
                <span>$3,560.00</span>
              </div>
              <div className="flex justify-between text-slate-500 text-xs">
                <span>Draw paid</span>
                <span className="text-orange-600">-$1,000.00</span>
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-900">
                <span>Commission due</span>
                <span>$2,560.00</span>
              </div>
            </div>
            <button className="mt-4 w-full py-2 bg-orange-500 text-white text-xs font-semibold rounded-lg hover:bg-orange-600 transition-colors">
              Approve & Export
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

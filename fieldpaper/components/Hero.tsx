"use client";

import TrialForm from "./TrialForm";

export default function Hero() {
  return (
    <section className="bg-white pt-16 pb-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 border border-orange-200 rounded-full text-xs font-medium text-orange-700 mb-6">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
            The marketing system UK tradespeople trust
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
            Fill your diary without
            <br />
            <span className="text-orange-500">paying for leads.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-10 max-w-2xl">
            Stop renting customers from Checkatrade. TradeOwner gives you a
            Google-ranking website, online booking, automated reviews, and
            repeat-customer marketing — so every customer you win stays yours.
          </p>

          {/* Trial form */}
          <div id="trial" className="mb-12">
            <TrialForm size="lg" />
            <p className="text-sm text-slate-400 mt-3">
              30-day free trial. No credit card required. Cancel anytime.
            </p>
          </div>
        </div>

        {/* Demo card */}
        <div className="mt-4 grid md:grid-cols-2 gap-4 max-w-4xl">
          {/* Google ranking mock */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-red-400 rounded-full"></div>
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="ml-2 text-xs text-slate-400 font-mono">
                google.co.uk — plumber bristol
              </span>
            </div>
            <div className="space-y-3">
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="text-xs text-slate-400 mb-0.5">Ad · checkatrade.com</div>
                <div className="text-sm text-slate-500 line-through">Find a Plumber in Bristol — Compare Quotes</div>
              </div>
              <div className="bg-white border-2 border-orange-300 rounded-lg p-3 shadow-sm">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-xs font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded">#1</span>
                  <span className="text-xs text-green-700">daves-plumbing.co.uk</span>
                </div>
                <div className="text-sm font-semibold text-blue-700">
                  Dave&apos;s Plumbing Bristol | Emergency &amp; Boiler
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Local, trusted plumber covering Bristol &amp; Bath. Boiler servicing, emergency callouts, bathroom installs. Book online today.
                </div>
                <div className="flex items-center gap-1 mt-1.5">
                  <span className="text-yellow-400 text-xs">★★★★★</span>
                  <span className="text-xs text-slate-500">4.9 · 84 reviews</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking + stats */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                This week
              </span>
              <span className="text-xs px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 rounded-full font-medium">
                Live
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">7</div>
                <div className="text-xs text-slate-400 mt-0.5">New bookings</div>
              </div>
              <div className="text-center border-x border-slate-100">
                <div className="text-2xl font-bold text-slate-900">4.9</div>
                <div className="text-xs text-slate-400 mt-0.5">Google rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-500">#1</div>
                <div className="text-xs text-slate-400 mt-0.5">Google rank</div>
              </div>
            </div>
            <div className="space-y-2 text-sm border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-xs font-semibold text-slate-600">SH</div>
                  <div>
                    <div className="text-slate-800 font-medium text-xs">Sarah Harris</div>
                    <div className="text-slate-400 text-xs">Boiler service · Tue 2pm</div>
                  </div>
                </div>
                <span className="text-xs px-2 py-0.5 bg-orange-50 text-orange-700 rounded-full">New</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-xs font-semibold text-slate-600">MJ</div>
                  <div>
                    <div className="text-slate-800 font-medium text-xs">Mark Jenkins</div>
                    <div className="text-slate-400 text-xs">Leak repair · Wed 10am</div>
                  </div>
                </div>
                <span className="text-xs px-2 py-0.5 bg-green-50 text-green-700 rounded-full">Confirmed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

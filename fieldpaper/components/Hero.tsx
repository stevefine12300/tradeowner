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
            Now in early access
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
            You do the work.
            <br />
            <span className="text-orange-500">We do the paperwork.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-10 max-w-2xl">
            FieldPaper turns a voice note or a few bullet points from the job
            site into a professional invoice, estimate, or contract — in under
            60 seconds.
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
                Job description
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed font-mono">
              fixed leaking pipe under kitchen sink for mike johnson at 42 elm
              st. replaced p-trap and supply line. 1.5 hrs labor. parts: p-trap
              $18, supply line $12. he already paid $50 deposit
            </p>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
          </div>

          {/* Output */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Generated Invoice
              </span>
              <span className="text-xs px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 rounded-full font-medium">
                Ready in 8s
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-700">
                <span>P-trap replacement</span>
                <span>$18.00</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Supply line</span>
                <span>$12.00</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Labor (1.5 hrs @ $85/hr)</span>
                <span>$127.50</span>
              </div>
              <div className="border-t border-slate-100 pt-2 flex justify-between text-slate-500 text-xs">
                <span>Subtotal</span>
                <span>$157.50</span>
              </div>
              <div className="flex justify-between text-slate-500 text-xs">
                <span>Tax (8.75%)</span>
                <span>$13.78</span>
              </div>
              <div className="flex justify-between text-slate-500 text-xs">
                <span>Deposit paid</span>
                <span className="text-green-600">-$50.00</span>
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-900">
                <span>Balance due</span>
                <span>$121.28</span>
              </div>
            </div>
            <button className="mt-4 w-full py-2 bg-orange-500 text-white text-xs font-semibold rounded-lg hover:bg-orange-600 transition-colors">
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function BeforeAfter() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            From job-site shorthand to sent invoice
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            No templates. No typing it up twice. Just tell FieldPaper what
            happened.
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
                What you type
              </span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <p className="text-sm text-slate-600 leading-relaxed font-mono whitespace-pre-wrap">
                {`replaced furnace filter + cleaned coils at 88 pine ridge dr (the chen job). 2 hrs, charged my normal rate. they have the annual plan so 10% off. filter was $34. they paid the deposit already ($75 i think). send invoice`}
              </p>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Takes 30 seconds to type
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
                What gets sent
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="border-b border-slate-100 pb-4 mb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-slate-900 text-lg">
                      INVOICE
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      #INV-2024-0842
                    </div>
                  </div>
                  <div className="text-right text-xs text-slate-500">
                    <div>Date: Apr 4, 2026</div>
                    <div>Due: Apr 19, 2026</div>
                  </div>
                </div>
                <div className="mt-3 text-xs text-slate-500">
                  <div className="font-medium text-slate-700">Bill to:</div>
                  <div>Chen Residence</div>
                  <div>88 Pine Ridge Dr</div>
                </div>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-slate-700">
                  <span>HVAC maintenance – coil cleaning</span>
                  <span>$170.00</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Labor (2 hrs @ $85/hr)</span>
                  <span>$170.00</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Furnace filter (16x25x1)</span>
                  <span>$34.00</span>
                </div>
                <div className="border-t border-slate-100 pt-2 flex justify-between text-slate-500 text-xs">
                  <span>Subtotal</span>
                  <span>$374.00</span>
                </div>
                <div className="flex justify-between text-slate-500 text-xs">
                  <span>Annual plan discount (10%)</span>
                  <span className="text-green-600">-$37.40</span>
                </div>
                <div className="flex justify-between text-slate-500 text-xs">
                  <span>Deposit paid</span>
                  <span className="text-green-600">-$75.00</span>
                </div>
                <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-900">
                  <span>Balance due</span>
                  <span>$261.60</span>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-100 rounded-lg p-2 text-xs text-orange-700 text-center">
                Payment due within 15 days · Net 15
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <svg
                className="w-4 h-4 text-green-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-green-600 font-medium">
                Generated in 11 seconds
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

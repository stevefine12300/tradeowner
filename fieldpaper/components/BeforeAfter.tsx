export default function BeforeAfter() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            From scattered notes to clean commission statements
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            No templates. No formulas to maintain. Just add the jobs and approve.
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
                How it is now
              </span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <p className="text-sm text-slate-600 leading-relaxed font-mono whitespace-pre-wrap">
                {`ok so jake did the peterson job $18500, hes at 8%, then the miller re-roof $24k same rate, and the add-on gutters $3200 at 5%. minus his $1k draw. can you calc his commish and also do the same for brandon except he split the miller job with jake 60/40`}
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
              Texting your accountant at 9pm before payday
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
                With FieldPaper
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="border-b border-slate-100 pb-4 mb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-slate-900 text-lg">
                      Commission Statement
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Jake Morrison — April 2026
                    </div>
                  </div>
                  <span className="text-xs px-2 py-0.5 bg-orange-50 text-orange-700 border border-orange-100 rounded-full font-medium">
                    Pending approval
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-slate-700">
                  <span>Peterson re-roof ($18,500 × 8%)</span>
                  <span>$1,480.00</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Miller replacement — 60% split ($24,000 × 8%)</span>
                  <span>$1,152.00</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Gutters add-on ($3,200 × 5%)</span>
                  <span>$160.00</span>
                </div>
                <div className="border-t border-slate-100 pt-2 flex justify-between text-slate-500 text-xs">
                  <span>Total earned</span>
                  <span>$2,792.00</span>
                </div>
                <div className="flex justify-between text-slate-500 text-xs">
                  <span>Draw paid</span>
                  <span className="text-orange-600">-$1,000.00</span>
                </div>
                <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-900">
                  <span>Commission due</span>
                  <span>$1,792.00</span>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-100 rounded-lg p-2 text-xs text-orange-700 text-center">
                Rep receives this exact statement — no surprises at payday
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-green-600 font-medium">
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
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Calculated instantly. Splits handled automatically.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

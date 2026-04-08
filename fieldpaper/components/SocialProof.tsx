const trades = [
  "Plumbers",
  "Electricians",
  "Gas Engineers",
  "HVAC Engineers",
  "Locksmiths",
  "Painters & Decorators",
  "Handymen",
  "Roofers",
  "Bathroom Fitters",
  "Builders",
];

export default function SocialProof() {
  return (
    <section className="bg-slate-900 py-10 px-4 overflow-hidden">
      <p className="text-center text-sm text-slate-400 mb-6 uppercase tracking-widest font-medium">
        Built for UK tradespeople
      </p>
      <div className="flex gap-8 flex-wrap justify-center">
        {trades.map((trade) => (
          <span
            key={trade}
            className="text-slate-300 font-semibold text-sm whitespace-nowrap"
          >
            {trade}
          </span>
        ))}
      </div>
    </section>
  );
}

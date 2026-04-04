const trades = [
  "Plumbers",
  "Electricians",
  "HVAC Techs",
  "Cleaners",
  "Landscapers",
  "Painters",
  "Roofers",
  "General Contractors",
];

export default function SocialProof() {
  return (
    <section className="bg-slate-900 py-10 px-4 overflow-hidden">
      <p className="text-center text-sm text-slate-400 mb-6 uppercase tracking-widest font-medium">
        Built for the trades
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

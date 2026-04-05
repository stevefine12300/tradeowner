const niches = [
  "Roofing Companies",
  "Solar Installers",
  "Windows & Doors",
  "Siding Contractors",
  "HVAC Companies",
  "Paving & Concrete",
  "General Contractors",
  "Home Remodelers",
];

export default function SocialProof() {
  return (
    <section className="bg-slate-900 py-10 px-4 overflow-hidden">
      <p className="text-center text-sm text-slate-400 mb-6 uppercase tracking-widest font-medium">
        Built for construction sales teams
      </p>
      <div className="flex gap-8 flex-wrap justify-center">
        {niches.map((niche) => (
          <span
            key={niche}
            className="text-slate-300 font-semibold text-sm whitespace-nowrap"
          >
            {niche}
          </span>
        ))}
      </div>
    </section>
  );
}

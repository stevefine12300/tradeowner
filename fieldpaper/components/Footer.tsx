export default function Footer() {
  return (
    <footer className="bg-slate-900 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75"
                />
              </svg>
            </div>
            <span className="font-bold text-white">TradeOwner</span>
          </div>

          {/* Tagline */}
          <p className="text-sm text-slate-400 text-center">
            Stop renting customers. Start owning them.
          </p>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <a href="mailto:hello@tradeowner.co.uk" className="hover:text-white transition-colors">
              Contact
            </a>
            <span>·</span>
            <span className="text-slate-500">© 2026 TradeOwner</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

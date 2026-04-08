"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How is TradeOwner different from Checkatrade or MyBuilder?",
    a: "Checkatrade and MyBuilder sell you shared leads — the same enquiry goes to 3-5 other tradespeople and you race to the bottom on price. TradeOwner builds your own website that ranks on Google, so customers come directly to you. No sharing, no platform cut, no competing. You own every customer you win.",
  },
  {
    q: "How long does it take to rank on Google?",
    a: "Most customers see their first page-one rankings within 4–8 weeks. SEO isn't instant, but while you wait, the booking widget and review automation deliver value from day one. We set clear expectations during onboarding and show you weekly progress (impressions, clicks, ranking movements) so you always know it's working.",
  },
  {
    q: "I'm not good with technology — will I be able to use this?",
    a: "TradeOwner is built specifically for tradespeople, not tech people. We build the website for you based on your answers to a simple questionnaire. The dashboard is designed for checking on your phone between jobs — big buttons, minimal typing, WhatsApp-simple. And if you ever need help, we're on the phone.",
  },
  {
    q: "What if I already have a Wix or DIY website?",
    a: "We'll replace it with something that actually ranks. Most DIY websites have no local SEO, no schema markup, and poor mobile performance — they look okay but Google ignores them. TradeOwner builds a site that's technically optimised from the start. Setup fee is £0 and you can bring your existing domain.",
  },
  {
    q: "Does it work alongside Tradify, Powered Now, or ServiceM8?",
    a: "Yes. TradeOwner is a marketing and customer acquisition system — it gets you customers. Tradify, Powered Now, and ServiceM8 help you manage jobs you already have. They complement each other perfectly. We're not trying to replace your job management tool.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "You take it all with you. We export your full customer list, job history, and communication records in a standard format whenever you ask — even if you're cancelling. Your customers are yours. That's the whole point.",
  },
  {
    q: "Is there a contract or minimum term?",
    a: "No contract, no minimum term. Month-to-month only. We believe if TradeOwner isn't filling your diary, you shouldn't pay for it. Our job is to earn your business every single month.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-5 flex items-start justify-between gap-4"
      >
        <span className="font-semibold text-slate-900 text-sm sm:text-base">
          {q}
        </span>
        <svg
          className={`w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
          />
        </svg>
      </button>
      {open && (
        <p className="pb-5 text-sm text-slate-500 leading-relaxed">{a}</p>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-white py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Frequently asked questions
          </h2>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl px-6 divide-y divide-slate-200">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

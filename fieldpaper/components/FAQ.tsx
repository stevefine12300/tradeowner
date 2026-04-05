"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What commission structures does it support?",
    a: "FieldPaper supports flat rate, tiered (e.g. 8% up to $50k, 10% above), gross profit-based, and custom per-rep structures. You set your rules once and they apply automatically every pay period.",
  },
  {
    q: "Can my reps see their own commission breakdown?",
    a: "Yes. Each rep gets a clear, itemized statement showing every job, the rate applied, any splits, draws netted out, and the final amount due. They see exactly what you see — no more 'why did I get this number' conversations.",
  },
  {
    q: "How do split commissions work?",
    a: "You define the split when entering the job — setter/closer, referral, manager override, whatever your structure is. FieldPaper calculates each person's share and adds it to their individual statement automatically.",
  },
  {
    q: "Does it handle draws against commission?",
    a: "Yes. Log any advance paid to a rep and FieldPaper automatically nets it out at the next payout. Full draw history is tracked so nothing gets missed or applied twice.",
  },
  {
    q: "Does it integrate with our CRM or job management software?",
    a: "We're building integrations with common construction CRMs. During early access, job entry is manual (takes about 30 seconds per job). Tell us what tools you use — your feedback directly shapes what we build next.",
  },
  {
    q: "What happens to my early access pricing when you launch?",
    a: "Early access users lock in a discounted rate permanently. If you sign up during beta, you'll never pay the standard rate — that's our promise to early supporters.",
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

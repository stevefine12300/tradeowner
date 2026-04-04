"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Do I need to learn any templates or formats?",
    a: "No. Just describe the job the way you'd explain it to someone. FieldPaper understands trade shorthand, partial info, and messy notes. The AI figures out the rest.",
  },
  {
    q: "What if the AI gets something wrong?",
    a: "Before the PDF is generated, you see the document in an editable preview. You can adjust any line item, price, or detail before downloading or sending.",
  },
  {
    q: "Is my business information secure?",
    a: "Yes. Your business profile, rates, and job history are stored securely and never shared. We use industry-standard encryption and each account is completely isolated.",
  },
  {
    q: "Can I use this on my phone at the job site?",
    a: "Absolutely. FieldPaper is fully mobile-optimized. Pull it up in your browser, speak or type the job description, and have a PDF in your email before you leave the driveway.",
  },
  {
    q: "Does it work for my trade? I'm a [plumber/electrician/landscaper/etc.]",
    a: "Yes. FieldPaper works for any home service trade. It understands trade-specific terminology for plumbing, electrical, HVAC, landscaping, cleaning, painting, roofing, and general contracting.",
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

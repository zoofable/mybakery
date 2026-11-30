"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { faqs } from "@/data/products";
import BakeryIcon from "@/components/BakeryIcon";
import Link from "next/link";

function AccordionItem({ faq, isOpen, toggle }: { faq: { q: string; a: string }; isOpen: boolean; toggle: () => void }) {
  const reduced = useReducedMotion();

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-pink/10 transition-colors"
      >
        <span className="font-display font-semibold text-brown-dark text-lg pr-4">{faq.q}</span>
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-pink-dark flex-shrink-0"
          animate={reduced ? {} : { rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <path d="M6 9l6 6 6-6" />
        </motion.svg>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={reduced ? {} : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? {} : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6">
              <p className="text-text-light leading-relaxed">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-gradient-to-b from-pink/40 to-cream py-16 text-center">
        <h1 className="font-display text-5xl font-bold text-brown-dark mb-4">FAQ</h1>
        <p className="text-text-light text-lg max-w-xl mx-auto">Got questions? We&apos;ve got answers!</p>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="space-y-4 mb-12">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm text-center">
          <BakeryIcon size={60} variant="cookie" className="mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-brown-dark mb-2">Still have questions?</h2>
          <p className="text-text-light mb-6">Can&apos;t find what you&apos;re looking for? We&apos;re here to help!</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-pink-dark text-white px-8 py-3 rounded-full font-display font-semibold hover:bg-peach-dark transition-colors shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

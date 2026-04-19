"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";

const faqs = [
  {
    q: "What is a Virtual Assistant and what do they do?",
    a: "A Virtual Assistant (VA) is a remote professional who provides administrative, technical, or creative support to businesses and entrepreneurs. They handle tasks like email management, scheduling, research, customer support, and much more.",
  },
  {
    q: "How quickly can I get started with a VA?",
    a: "Our onboarding process is fast and streamlined. You can have a dedicated VA assigned and working for you within 24–48 hours of signing up.",
  },
  {
    q: "Can I change my plan anytime?",
    a: "Absolutely! You can upgrade, downgrade, or pause your plan at any time. We believe in complete flexibility to match your evolving business needs.",
  },
  {
    q: "What hours are your VAs available?",
    a: "Our VAs are available 24/7 across multiple time zones, so you get support whenever you need it — day or night, weekdays or weekends.",
  },
  {
    q: "How do you ensure confidentiality and data security?",
    a: "All our VAs sign strict NDAs before starting any project. We also use secure communication channels and enterprise-grade data protection protocols to keep your business information safe.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-[#7C3AED] font-semibold text-sm uppercase tracking-widest">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a0f3c] mt-3 mb-6 leading-tight">
            Got Questions?{" "}
            <span className="block">
              We&#39;ve Got{" "}
              <span className="italic text-[#F59E0B]">Answers!</span>
            </span>
          </h2>
          <p className="text-gray-500 leading-relaxed mb-8">
            Still have questions? Our team is always happy to help. Reach out
            via chat, call, or email and we&#39;ll get back to you quickly.
          </p>

          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_15px_50px_rgba(124,58,237,0.12)]">
            <Image
              src="/images/pexels-bertellifotografia-16094057.jpg"
              alt="Team answering questions"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Right: Accordion */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-4"
        >
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIdx === i
                  ? "border-[#7C3AED]/40 bg-[#F5F3FF] shadow-[0_4px_20px_rgba(124,58,237,0.1)]"
                  : "border-gray-100 bg-gray-50 hover:border-[#7C3AED]/20"
              }`}
            >
              <button
                id={`faq-${i}`}
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span
                  className={`font-semibold text-sm leading-snug pr-4 ${
                    openIdx === i ? "text-[#7C3AED]" : "text-[#1a0f3c]"
                  }`}
                >
                  {faq.q}
                </span>
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    openIdx === i
                      ? "bg-[#7C3AED] text-white"
                      : "bg-white border border-gray-200 text-[#7C3AED]"
                  }`}
                >
                  {openIdx === i ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {openIdx === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

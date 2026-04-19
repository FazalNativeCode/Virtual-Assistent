"use client";
import { motion } from "framer-motion";
import { Shield, Layers, ThumbsUp, Clock } from "lucide-react";

const reasons = [
  {
    num: "01",
    icon: <Shield className="w-6 h-6 text-[#7C3AED]" />,
    title: "100% Confidential & Secure",
    desc: "Your business data stays protected under strict NDAs and enterprise-grade security protocols.",
  },
  {
    num: "02",
    icon: <Layers className="w-6 h-6 text-[#7C3AED]" />,
    title: "Scalable & Flexible Services",
    desc: "Easily scale your virtual team up or down based on your current workload and budget needs.",
  },
  {
    num: "03",
    icon: <ThumbsUp className="w-6 h-6 text-[#7C3AED]" />,
    title: "Client Satisfaction Guaranteed",
    desc: "We stand behind our quality — if you're not happy, we'll make it right, no questions asked.",
  },
  {
    num: "04",
    icon: <Clock className="w-6 h-6 text-[#7C3AED]" />,
    title: "Time-Saving & Cost-Effective",
    desc: "Cut overhead costs by up to 70% while boosting productivity with our skilled VA professionals.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-[#F5F3FF]">
      <div className="max-w-7xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#7C3AED] font-semibold text-sm uppercase tracking-widest">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a0f3c] mt-3 leading-tight">
            We&#39;re{" "}
            <span className="italic text-[#7C3AED]">Dedicated Partners</span>{" "}
            in Your Success
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group bg-white rounded-3xl p-6 shadow-sm hover:shadow-[0_10px_40px_rgba(124,58,237,0.15)] border border-[#EDE9FE] hover:border-[#7C3AED]/30 transition-all duration-400 hover:-translate-y-1"
            >
              <div className="text-5xl font-extrabold text-[#7C3AED]/10 group-hover:text-[#7C3AED]/20 transition-colors mb-4 leading-none">
                {r.num}
              </div>
              <div className="w-12 h-12 bg-[#F5F3FF] group-hover:bg-[#7C3AED]/10 rounded-2xl flex items-center justify-center mb-4 transition-colors">
                {r.icon}
              </div>
              <h3 className="text-[#1a0f3c] font-bold text-base mb-2">{r.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

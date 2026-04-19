"use client";
import { motion } from "framer-motion";
import { ArrowRight, Users, Star } from "lucide-react";
import Image from "next/image";

const trustLogos = [
  { name: "LegalPoint", abbr: "LP" },
  { name: "BuildCorp", abbr: "BC" },
  { name: "NexaGroup", abbr: "NG" },
  { name: "FlowBase", abbr: "FB" },
];

export default function Hero2() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-[#2D1B69] via-[#1a0f3c] to-[#0d0620] relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-20 w-72 h-72 bg-[#7C3AED]/15 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-[#F59E0B]/8 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-widest mb-4 block">
              Hire A VA Today
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6">
              Say Goodbye to Overwhelm – Hire Your{" "}
              <span className="italic text-[#F59E0B]">VA Today!</span>
            </h2>
            <p className="text-white/65 text-base leading-relaxed mb-8 max-w-lg">
              Stop juggling everything yourself. Our virtual assistants are ready
              to take over your to-do list so you can focus on what truly
              matters — growing your business.
            </p>
            <a
              href="#pricing"
              id="hero2-cta-btn"
              className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-[#1a0f3c] font-bold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.45)] hover:scale-105"
            >
              Get Started Now <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative w-full aspect-video md:aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(124,58,237,0.3)]">
              <Image
                src="/images/pexels-thirdman-7236850.jpg"
                alt="Team working together"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1a0f3c]/50 to-transparent" />
            </div>

            {/* Achieve more card */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#7C3AED] flex items-center justify-center">
                <Star className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <p className="text-[#1a0f3c] font-bold text-sm">Achieve More</p>
                <p className="text-gray-500 text-xs">with Professional VAs</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-white/10 pt-12"
        >
          <p className="text-white/40 text-xs text-center uppercase tracking-widest mb-8">
            Trusted by leading companies worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
            {trustLogos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-5 py-2.5 hover:bg-white/10 transition-colors"
              >
                <div className="w-6 h-6 rounded bg-[#7C3AED]/50 flex items-center justify-center text-white text-xs font-bold">
                  {logo.abbr}
                </div>
                <span className="text-white/60 text-sm font-medium">{logo.name}</span>
              </div>
            ))}
          </div>

          {/* Bottom stats */}
          <div className="flex flex-wrap gap-8 justify-center">
            {[
              { icon: <Users className="w-6 h-6 text-[#F59E0B]" />, val: "78K+", label: "Virtual Assistants Served" },
              { icon: <Star className="w-6 h-6 text-[#F59E0B] fill-[#F59E0B]" />, val: "254M", label: "Trusted Partners" },
            ].map((s) => (
              <div key={s.val} className="flex items-center gap-3">
                {s.icon}
                <div>
                  <p className="text-white font-extrabold text-2xl">{s.val}</p>
                  <p className="text-white/50 text-sm">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

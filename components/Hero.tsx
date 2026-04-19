"use client";
import { motion } from "framer-motion";
import { Phone, ArrowRight, Star, Users, Clock } from "lucide-react";
import Image from "next/image";

const floatingCards = [
  {
    id: "card-support",
    icon: <Clock className="w-5 h-5 text-[#F59E0B]" />,
    title: "24/7 Support",
    sub: "Always available",
    bg: "from-[#7C3AED]/80 to-[#2D1B69]/80",
  },
  {
    id: "card-response",
    icon: <Users className="w-5 h-5 text-[#7C3AED]" />,
    title: "Client Response",
    sub: "< 5 min avg.",
    bg: "from-white/90 to-white/80",
    dark: true,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-[#2D1B69] via-[#1a0f3c] to-[#0d0620] overflow-hidden flex items-center"
    >
      {/* Background glow orbs */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-[#7C3AED]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7C3AED]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 pt-28 pb-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-[#C4B5FD] text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
            #1 Virtual Assistant Agency
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
            Your Personal{" "}
            <span className="block italic text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#C4B5FD]">
              Virtual Assistant,
            </span>
            Anytime, Anywhere
          </h1>

          <p className="text-white/65 text-base md:text-lg leading-relaxed mb-8 max-w-md">
            Delegate tasks, reclaim your time, and scale your business with our
            expert virtual assistants available around the clock. No contracts,
            no hassle.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              id="hero-contact-btn"
              className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-[#1a0f3c] font-bold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:scale-105 text-sm"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:bg-white/5 text-sm"
            >
              <Phone className="w-4 h-4" /> Our Services
            </a>
          </div>

          {/* Stats row */}
          <div className="flex gap-8 mt-10 pt-8 border-t border-white/10">
            {[
              { val: "500+", label: "Team Members" },
              { val: "99%", label: "Satisfaction" },
              { val: "24/7", label: "Availability" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-extrabold text-[#F59E0B]">{s.val}</p>
                <p className="text-white/50 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Image + floating cards */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          {/* Main image */}
          <div className="relative w-80 h-96 md:w-[400px] md:h-[480px] rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(124,58,237,0.4)]">
            <Image
              src="/images/pexels-mart-production-7709211.jpg"
              alt="Professional Virtual Assistant"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f3c]/60 via-transparent to-transparent" />
          </div>

          {/* Floating card: 24/7 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
            className="absolute -left-6 top-16 bg-gradient-to-br from-[#7C3AED] to-[#2D1B69] backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#F59E0B]/20 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">24/7 Support</p>
                <p className="text-white/60 text-xs">Always available</p>
              </div>
            </div>
          </motion.div>

          {/* Floating card: Client Response */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -right-4 top-1/3 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#7C3AED]/10 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-[#7C3AED]" />
              </div>
              <div>
                <p className="text-[#1a0f3c] font-bold text-sm">Client Response</p>
                <p className="text-[#7C3AED] text-xs font-semibold">{"< 5 min avg."}</p>
              </div>
            </div>
          </motion.div>

          {/* Floating card: Projects */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
            className="absolute -left-4 bottom-16 bg-[#F59E0B] rounded-2xl p-4 shadow-xl"
          >
            <p className="text-[#1a0f3c] font-extrabold text-2xl">759K+</p>
            <p className="text-[#1a0f3c]/70 text-xs font-medium">Projects Done</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";
import { Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const team = [
  {
    name: "Maure Brookly",
    role: "Senior VA",
    img: "/images/pexels-esmihel-15599144.jpg",
  },
  {
    name: "Mia Thompson",
    role: "Project Manager",
    img: "/images/pexels-diva-plavalaguna-6937658.jpg",
  },
];

const features = [
  "Dedicated account manager",
  "Flexible hiring — hourly or full-time",
  "Expert-vetted professionals",
  "Seamless onboarding process",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Image collage */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(124,58,237,0.15)]">
            <Image
              src="/images/pexels-mikhail-nilov-8297845.jpg"
              alt="Working professional on phone"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B69]/30 to-transparent" />
          </div>

          {/* Tagline card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-8 -right-6 bg-gradient-to-br from-[#7C3AED] to-[#2D1B69] rounded-2xl p-5 shadow-xl max-w-[200px]"
          >
            <p className="text-white font-bold text-sm leading-tight">
              Your Partners in Productivity
            </p>
            <div className="mt-3 flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#F59E0B]" />
              <span className="text-white/80 text-xs">+1 302 625 71 80</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-[#7C3AED] font-semibold text-sm uppercase tracking-widest">
            About Us
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a0f3c] mt-3 mb-5 leading-tight">
            Empowering{" "}
            <span className="italic text-[#7C3AED]">Productivity,</span> One
            Task at a Time
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            At VirtuSync, we connect businesses with highly skilled virtual
            assistants who are committed to delivering results. From day-to-day
            administrative tasks to complex project management, our team is your
            invisible force multiplier — helping you do more with less.
          </p>

          {/* Feature list */}
          <ul className="space-y-3 mb-8">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-gray-700 text-sm">
                <CheckCircle2 className="w-5 h-5 text-[#7C3AED] flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          {/* Team mini cards */}
          <div className="flex gap-4 mb-8">
            {team.map((t) => (
              <div
                key={t.name}
                className="flex items-center gap-3 bg-[#F5F3FF] border border-[#EDE9FE] rounded-2xl px-4 py-3 flex-1"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-[#7C3AED]/30">
                  <Image src={t.img} alt={t.name} width={40} height={40} className="object-cover w-full h-full" />
                </div>
                <div>
                  <p className="text-[#1a0f3c] font-bold text-xs">{t.name}</p>
                  <p className="text-[#7C3AED] text-xs">{t.role}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="#services"
            id="about-learn-more-btn"
            className="inline-flex items-center gap-2 border-2 border-[#7C3AED] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white font-bold px-7 py-3 rounded-full transition-all duration-300 text-sm"
          >
            Learn More <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

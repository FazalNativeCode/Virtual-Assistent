"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "Team Online", suffix: "" },
  { value: "759K", label: "Projects Completed", suffix: "+" },
  { value: "99%", label: "Satisfaction Rate", suffix: "" },
  { value: "150+", label: "Industries Served", suffix: "+" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-gradient-to-r from-[#EDE9FE] to-[#F5F3FF]">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center relative"
            >
              {/* vertical divider */}
              {i !== stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-px bg-[#7C3AED]/20" />
              )}
              <p className="text-4xl md:text-5xl font-extrabold text-[#7C3AED] mb-2">
                {stat.value}
                <span className="text-[#F59E0B]">{stat.suffix}</span>
              </p>
              <p className="text-[#2D1B69]/70 text-sm font-medium uppercase tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";
import {
  Headphones,
  Monitor,
  Database,
  Calendar,
  Mail,
  BarChart2,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    id: "svc-admin",
    icon: <Calendar className="w-7 h-7" />,
    title: "Administrative Support",
    color: "from-[#7C3AED] to-[#9F67FF]",
    tasks: [
      "Email & calendar management",
      "Travel & meeting scheduling",
      "Document preparation",
      "Data entry & filing",
    ],
  },
  {
    id: "svc-tech",
    icon: <Monitor className="w-7 h-7" />,
    title: "Technical Support",
    color: "from-[#F59E0B] to-[#FBBF24]",
    tasks: [
      "Website management & updates",
      "CRM administration",
      "Software troubleshooting",
      "IT coordination",
    ],
  },
  {
    id: "svc-data",
    icon: <Database className="w-7 h-7" />,
    title: "Data & Research Assistance",
    color: "from-[#06B6D4] to-[#0EA5E9]",
    tasks: [
      "Market research & reports",
      "Competitor analysis",
      "Lead generation",
      "Data cleaning & analysis",
    ],
  },
  {
    id: "svc-customer",
    icon: <Headphones className="w-7 h-7" />,
    title: "Customer Support",
    color: "from-[#EC4899] to-[#F472B6]",
    tasks: [
      "Live chat & email support",
      "Ticket management",
      "FAQ & knowledge base",
      "Customer onboarding",
    ],
  },
  {
    id: "svc-social",
    icon: <Mail className="w-7 h-7" />,
    title: "Social Media Management",
    color: "from-[#10B981] to-[#34D399]",
    tasks: [
      "Content creation & scheduling",
      "Community engagement",
      "Analytics reporting",
      "Brand monitoring",
    ],
  },
  {
    id: "svc-reports",
    icon: <BarChart2 className="w-7 h-7" />,
    title: "Reporting & Analytics",
    color: "from-[#8B5CF6] to-[#A78BFA]",
    tasks: [
      "KPI dashboards",
      "Monthly performance reports",
      "Business insights",
      "Strategic recommendations",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <span className="text-[#7C3AED] font-semibold text-sm uppercase tracking-widest">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a0f3c] mt-3 leading-tight">
            Innovative{" "}
            <span className="italic text-[#7C3AED]">Solutions</span> Designed to
            Maximize Your Productivity and{" "}
            <span className="italic text-[#F59E0B]">Efficiency</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.id}
              id={svc.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group bg-[#F5F3FF] hover:bg-white border border-[#EDE9FE] hover:border-[#7C3AED]/20 rounded-3xl p-7 shadow-sm hover:shadow-[0_15px_50px_rgba(124,58,237,0.12)] transition-all duration-400 hover:-translate-y-1"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${svc.color} flex items-center justify-center text-white mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                {svc.icon}
              </div>

              <h3 className="text-[#1a0f3c] font-bold text-lg mb-4">
                {svc.title}
              </h3>

              <ul className="space-y-2 mb-5">
                {svc.tasks.map((task) => (
                  <li
                    key={task}
                    className="flex items-center gap-2 text-gray-500 text-sm"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#7C3AED] flex-shrink-0" />
                    {task}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="inline-flex items-center gap-1 text-[#7C3AED] font-semibold text-sm hover:gap-2 transition-all duration-200"
              >
                Learn More <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

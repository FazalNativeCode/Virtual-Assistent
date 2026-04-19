"use client";
import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    id: "plan-basic",
    name: "Basic Plan",
    price: 199,
    desc: "Perfect for solopreneurs and startups",
    features: [
      "1 Dedicated Virtual Assistant",
      "20 hours per month",
      "Email & calendar management",
      "Basic research tasks",
      "Email support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    id: "plan-standard",
    name: "Standard Plan",
    price: 399,
    desc: "Ideal for growing SMBs",
    features: [
      "2 Dedicated Virtual Assistants",
      "60 hours per month",
      "Full administrative support",
      "Social media management",
      "Priority chat & email support",
      "Monthly performance reports",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    id: "plan-premium",
    name: "Premium Plan",
    price: 799,
    desc: "For large teams and enterprises",
    features: [
      "5 Dedicated Virtual Assistants",
      "Unlimited hours",
      "Full admin + tech support",
      "Advanced analytics & reports",
      "24/7 priority support",
      "Dedicated account manager",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#7C3AED] font-semibold text-sm uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a0f3c] mt-3 leading-tight">
            Choose a Plan That Fits{" "}
            <span className="italic text-[#7C3AED]">Your Needs</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-lg mx-auto">
            No contracts, no hidden fees. Cancel anytime. All plans include a
            7-day free trial.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              id={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative rounded-3xl p-8 transition-all duration-300 ${
                plan.popular
                  ? "bg-gradient-to-br from-[#2D1B69] to-[#1a0f3c] shadow-[0_30px_80px_rgba(124,58,237,0.35)] scale-105 border border-[#7C3AED]/40"
                  : "bg-[#F5F3FF] border border-[#EDE9FE] hover:shadow-[0_15px_50px_rgba(124,58,237,0.1)] hover:-translate-y-1"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 bg-[#F59E0B] text-[#1a0f3c] text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    <Zap className="w-3.5 h-3.5 fill-[#1a0f3c]" />
                    Most Popular
                  </div>
                </div>
              )}

              <p
                className={`font-bold text-sm mb-2 ${
                  plan.popular ? "text-[#C4B5FD]" : "text-[#7C3AED]"
                }`}
              >
                {plan.name}
              </p>
              <div className="flex items-end gap-1 mb-2">
                <span
                  className={`text-5xl font-extrabold ${
                    plan.popular ? "text-white" : "text-[#1a0f3c]"
                  }`}
                >
                  ${plan.price}
                </span>
                <span
                  className={`mb-2 text-sm ${
                    plan.popular ? "text-white/50" : "text-gray-400"
                  }`}
                >
                  /month
                </span>
              </div>
              <p
                className={`text-sm mb-7 ${
                  plan.popular ? "text-white/60" : "text-gray-500"
                }`}
              >
                {plan.desc}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.popular
                          ? "bg-[#7C3AED] text-white"
                          : "bg-[#7C3AED]/10 text-[#7C3AED]"
                      }`}
                    >
                      <Check className="w-3 h-3" />
                    </div>
                    <span
                      className={`text-sm ${
                        plan.popular ? "text-white/80" : "text-gray-600"
                      }`}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center font-bold py-3.5 rounded-full transition-all duration-300 text-sm ${
                  plan.popular
                    ? "bg-[#F59E0B] hover:bg-[#D97706] text-[#1a0f3c] hover:shadow-[0_0_25px_rgba(245,158,11,0.4)]"
                    : "border-2 border-[#7C3AED] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

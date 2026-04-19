"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    text: "VirtuSync completely transformed how I run my business. My VA handles everything from inbox management to client communications, and I've reclaimed 20+ hours every week. It's the best investment I've made all year.",
    name: "Sarah Mitchell",
    title: "CEO, BrightPath Marketing",
    img: "/images/pexels-bertellifotografia-16094057.jpg",
  },
  {
    text: "I was skeptical about virtual assistants, but VirtuSync proved me wrong from day one. The onboarding was seamless, the VA was professional, and the quality of work exceeded my expectations. Highly recommended!",
    name: "James Okonkwo",
    title: "Founder, NexaTech Solutions",
    img: "/images/pexels-davdkuko-17794199.jpg",
  },
  {
    text: "Having a VirtuSync VA has been a game-changer for our startup. The flexibility to scale support up or down, combined with their 24/7 availability, makes them an indispensable part of our operations.",
    name: "Priya Sharma",
    title: "COO, FlowBase Inc.",
    img: "/images/pexels-shvetsa-5614124.jpg",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((idx - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx((idx + 1) % testimonials.length);
  const t = testimonials[idx];

  return (
    <section id="testimonials" className="py-24 bg-[#F5F3FF]">
      <div className="max-w-5xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#7C3AED] font-semibold text-sm uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a0f3c] mt-3 leading-tight">
            See Why{" "}
            <span className="italic text-[#7C3AED]">Businesses</span> Rely on Us
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_20px_60px_rgba(124,58,237,0.1)] border border-[#EDE9FE]"
            >
              {/* Quote icon */}
              <div className="w-14 h-14 bg-gradient-to-br from-[#7C3AED] to-[#8B5CF6] rounded-2xl flex items-center justify-center mb-8">
                <Quote className="w-7 h-7 text-white fill-white" />
              </div>

              <p className="text-[#1a0f3c] text-lg md:text-xl leading-relaxed mb-10 font-medium">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden ring-4 ring-[#7C3AED]/20">
                  <Image
                    src={t.img}
                    alt={t.name}
                    width={56}
                    height={56}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <p className="text-[#1a0f3c] font-bold">{t.name}</p>
                  <p className="text-[#7C3AED] text-sm">{t.title}</p>
                </div>
                <div className="ml-auto flex gap-1">
                  {[...Array(5)].map((_, si) => (
                    <div key={si} className="w-4 h-4 text-[#F59E0B]">★</div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex gap-3 justify-center mt-8">
            <button
              id="testimonial-prev"
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-[#7C3AED]/30 hover:border-[#7C3AED] hover:bg-[#7C3AED] text-[#7C3AED] hover:text-white flex items-center justify-center transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 self-center ${
                  i === idx ? "bg-[#7C3AED] w-8" : "bg-[#7C3AED]/25"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
            <button
              id="testimonial-next"
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-[#7C3AED]/30 hover:border-[#7C3AED] hover:bg-[#7C3AED] text-[#7C3AED] hover:text-white flex items-center justify-center transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

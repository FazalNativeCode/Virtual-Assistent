"use client";
import { motion } from "framer-motion";
import { ArrowRight, Tag } from "lucide-react";
import Image from "next/image";

const posts = [
  {
    id: "blog-1",
    category: "Productivity",
    title: "How to Effectively Communicate with Your Virtual Assistant",
    date: "January 12, 2026",
    img: "/images/pexels-mkvisuals-32228263.jpg",
    read: "5 min read",
  },
  {
    id: "blog-2",
    category: "Business",
    title: "Be Specific: The Most Important Skill When Delegating Tasks",
    date: "February 8, 2026",
    img: "/images/pexels-shvetsa-5614124.jpg",
    read: "4 min read",
  },
  {
    id: "blog-3",
    category: "Hiring",
    title: "Ready to Delegate? Find Your Perfect Virtual Assistant Today",
    date: "March 15, 2026",
    img: "/images/pexels-diva-plavalaguna-6937658.jpg",
    read: "6 min read",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-[#F5F3FF]">
      <div className="max-w-7xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-[#7C3AED] font-semibold text-sm uppercase tracking-widest">
              Resources
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a0f3c] mt-3 leading-tight">
              Your Go-To{" "}
              <span className="italic text-[#7C3AED]">Resource</span> for
              Business Efficiency
            </h2>
          </div>
          <a
            href="#blog"
            className="shrink-0 inline-flex items-center gap-2 border-2 border-[#7C3AED] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white font-bold px-6 py-3 rounded-full transition-all duration-300 text-sm"
          >
            View All Posts <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.id}
              id={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group bg-white rounded-3xl overflow-hidden border border-[#EDE9FE] hover:shadow-[0_15px_50px_rgba(124,58,237,0.12)] hover:-translate-y-1 transition-all duration-400"
            >
              <div className="relative w-full aspect-video overflow-hidden">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 bg-white/90 text-[#7C3AED] text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm">
                    <Tag className="w-3 h-3" />
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-400 text-xs mb-2">{post.date} · {post.read}</p>
                <h3 className="text-[#1a0f3c] font-bold text-base leading-snug mb-4 group-hover:text-[#7C3AED] transition-colors">
                  {post.title}
                </h3>
                <a
                  href="#blog"
                  className="inline-flex items-center gap-1.5 text-[#7C3AED] font-semibold text-sm hover:gap-3 transition-all duration-200"
                >
                  Read More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import { Zap, MapPin, Phone, Mail, Share2, MessageCircle, Camera, Link2 } from "lucide-react";

const links = {
  "Quick Links": [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
  Services: [
    { label: "Administrative Support", href: "#services" },
    { label: "Technical Support", href: "#services" },
    { label: "Data & Research", href: "#services" },
    { label: "Customer Support", href: "#services" },
    { label: "Social Media Mgmt", href: "#services" },
    { label: "Reporting & Analytics", href: "#services" },
  ],
};

const socials = [
  { icon: <Share2 className="w-4 h-4" />, href: "#", label: "Facebook" },
  { icon: <MessageCircle className="w-4 h-4" />, href: "#", label: "Twitter" },
  { icon: <Camera className="w-4 h-4" />, href: "#", label: "Instagram" },
  { icon: <Link2 className="w-4 h-4" />, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#1a0f3c] to-[#0d0620] pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#F59E0B] flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-xl">
                Virtu<span className="text-[#F59E0B]">Sync</span>
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Professional virtual assistant services to help your business scale,
              save time, and stay focused on what matters most.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-[#7C3AED] hover:text-white hover:border-[#7C3AED] transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-bold text-sm mb-5">{heading}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-white/50 hover:text-[#F59E0B] text-sm transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact info */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#7C3AED] flex-shrink-0 mt-0.5" />
                <span className="text-white/50 text-sm">
                  123 Business Ave, Suite 100,<br />New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#7C3AED] flex-shrink-0" />
                <a
                  href="tel:+13026257180"
                  className="text-white/50 hover:text-[#F59E0B] text-sm transition-colors"
                >
                  +1 302 625 71 80
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#7C3AED] flex-shrink-0" />
                <a
                  href="mailto:hello@virtusync.com"
                  className="text-white/50 hover:text-[#F59E0B] text-sm transition-colors"
                >
                  hello@virtusync.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} VirtuSync. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-white/40 hover:text-white/70 text-xs transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

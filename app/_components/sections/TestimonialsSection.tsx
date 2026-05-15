"use client";

import { Badge } from "@/app/_components/ui/Badge";
import { PrimaryBtn } from "@/app/_components/ui/PrimaryBtn";
import { TESTIMONIALS } from "@/app/_data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28" style={{ background: "#0d1c2e" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge color="#81f2eb">Real Facilities. Real Results.</Badge>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold text-white">
            Trusted Globally
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl p-8 relative overflow-hidden"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              {/* Quote mark */}
              <div className="text-6xl font-bold leading-none mb-4 -mt-2" style={{ color: t.color, opacity: 0.4 }}></div>
              <p className="text-base leading-relaxed text-white/80 mb-6">{t.quote}</p>
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)` }}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-12">
          <PrimaryBtn href="#demo">Get a Free Demo</PrimaryBtn>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white" }}>
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

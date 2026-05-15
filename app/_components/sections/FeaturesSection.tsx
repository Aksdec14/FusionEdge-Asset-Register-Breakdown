"use client";

import { Badge } from "@/app/_components/ui/Badge";
import { FEATURES } from "@/app/_data/features";

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 sm:py-20 lg:py-28" style={{ background: "#f8f9ff" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <Badge color="#006a66">Full Visibility</Badge>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: "#0d1c2e" }}>
            Every Breakdown. Fully Tracked.<br />
            <span style={{ color: "#532aa8" }}>Fully Documented.</span>
          </h2>
          <p className="mt-4 text-base max-w-2xl mx-auto" style={{ color: "#494453" }}>
            Gain absolute control over facility incidents with intelligent logging, real-time workflow tracking, and deep historical analytics to prevent future failures.
          </p>
        </div>

        <div className="space-y-12 lg:space-y-20">
          {FEATURES.map((feature, index) => (
            <div
              key={feature.id}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${index % 2 === 1 ? "lg:direction-rtl" : ""}`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${feature.tagColor}12`, color: feature.tagColor, border: `1px solid ${feature.tagColor}20` }}>
                    {feature.icon}
                  </div>
                  <Badge color={feature.tagColor}>{feature.tag}</Badge>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-4" style={{ color: "#0d1c2e" }}>
                  {feature.title}
                </h3>
                <p className="text-base leading-relaxed mb-6" style={{ color: "#494453" }}>
                  {feature.description}
                </p>
                <a
                  href="#demo"
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
                  style={{ color: feature.tagColor }}
                >
                  Learn more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>

              {/* Image */}
              <div className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative rounded-2xl overflow-hidden" style={{ border: "1px solid #dce9ff", boxShadow: "0 8px 40px rgba(83,42,168,0.08)" }}>
                  <img
                    src={feature.img}
                    alt={feature.title}
                    className="w-full h-56 sm:h-72 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,28,46,0.4) 0%, transparent 60%)" }} />
                  {/* Floating badge */}
                  <div className="absolute bottom-4 left-4 rounded-lg px-3 py-2 flex items-center gap-2" style={{ background: "rgba(13,28,46,0.85)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    <div className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ background: feature.tagColor }} />
                    <span className="text-xs font-medium text-white">{feature.title}</span>
                  </div>
                </div>
                {/* Decorative blob */}
                <div className="absolute -z-10 -bottom-4 -right-4 w-48 h-48 rounded-full" style={{ background: `radial-gradient(circle, ${feature.tagColor}15, transparent 70%)`, filter: "blur(20px)" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden" style={{ background: "#ffffff" }}>

      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #6b46c1, transparent 70%)", filter: "blur(60px)" }} />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #006a66, transparent 70%)", filter: "blur(60px)" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 md:py-4 lg:py-10">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center gap-2 rounded-full px-3 py-1.5" style={{ background: "rgba(107,70,193,0.08)", border: "1px solid rgba(107,70,193,0.2)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse-dot" />
              <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "#0d9488" }}>Asset Register Breakdown</span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6" style={{ color: "#0d1c2e" }}>
            Fault to Fix.
            <span className="block" style={{ color: "#532aa8" }}>Every Step</span>
            <span className="block" style={{ color: "#0d1c2e" }}>Documented.</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-lg leading-relaxed max-w-2xl mb-10" style={{ color: "#4b5563" }}>
            One of the assets has just failed. Do you know the exact time it broke, the cause, the time to repair, and whether it has occurred before?
            <strong className="font-semibold" style={{ color: "#0d1c2e" }}> Under FusionEdge, every failure event is recorded, monitored, addressed, and fully documented.</strong>
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #532aa8, #6b46c1)", boxShadow: "0 4px 24px rgba(83,42,168,0.3)" }}
            >
              Get a Free Demo
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: "rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.12)", color: "#0d1c2e" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.08)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.04)"; }}
            >
              Contact Us
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-16 flex flex-wrap gap-8">
            {[
              { val: "100%", label: "Breakdown coverage" },
              { val: "2.4h", label: "Avg. MTTR improvement" },
              { val: "0", label: "Records unaccounted for" },
            ].map(({ val, label }) => (
              <div key={label}>
                <p className="text-3xl font-bold" style={{ color: "#532aa8" }}>{val}</p>
                <p className="text-sm mt-0.5" style={{ color: "#6b7280" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Floating dashboard mock */}
        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-[440px] animate-float">
          <div className="rounded-2xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 20px 60px rgba(83,42,168,0.12), 0 4px 16px rgba(0,0,0,0.06)" }}>
            {/* Topbar */}
            <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: "#fafafa" }}>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#532aa8" }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#006a66" }} />
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              </div>
              <span className="text-xs text-gray-400 ml-2">FusionEdge — Breakdown Log</span>
            </div>
            {/* Content */}
            <div className="p-5 space-y-3">
              {[
                { asset: "HVAC Unit — Roof A", sev: "High", sevColor: "#ba1a1a", status: "In Progress", time: "14m ago" },
                { asset: "Pump P-102 — Basement", sev: "Medium", sevColor: "#d97706", status: "Resolved", time: "2h ago" },
                { asset: "Generator G-01 — Block B", sev: "Critical", sevColor: "#532aa8", status: "Reported", time: "Just now" },
              ].map(({ asset, sev, sevColor, status, time }) => (
                <div key={asset} className="flex items-center justify-between rounded-lg px-3 py-2.5" style={{ background: "#f8f9ff", border: "1px solid rgba(0,0,0,0.06)" }}>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate" style={{ color: "#0d1c2e" }}>{asset}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{time}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${sevColor}18`, color: sevColor }}>{sev}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: status === "Resolved" ? "#006a6615" : status === "In Progress" ? "#532aa815" : "#d9780615", color: status === "Resolved" ? "#006a66" : status === "In Progress" ? "#532aa8" : "#d97806" }}>{status}</span>
                  </div>
                </div>
              ))}
              {/* MTTR bar */}
              <div className="rounded-lg p-3 mt-2" style={{ background: "#f8f9ff", border: "1px solid rgba(0,0,0,0.06)" }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-medium" style={{ color: "#6b7280" }}>Avg. MTTR this week</span>
                  <span className="text-[10px] font-bold" style={{ color: "#006a66" }}>↓ 18% vs last week</span>
                </div>
                <div className="flex items-end gap-1 h-10">
                  {[60, 45, 72, 38, 55, 30, 42].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t" style={{ height: `${(h / 80) * 100}%`, background: i === 5 ? "#006a66" : "rgba(107,70,193,0.2)" }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24" style={{ background: "linear-gradient(to bottom, transparent, #f8f9ff)" }} />
    </section>
  );
}

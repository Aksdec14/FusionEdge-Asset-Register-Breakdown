"use client";

export function CustomisationSection() {
  return (
    <section className="py-16 sm:py-20" style={{ background: "#eff4ff" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl p-8 sm:p-12 lg:p-16 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #532aa8 0%, #6b46c1 60%, #2d5a57 100%)" }}>
          {/* BG pattern */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 0%, transparent 50%), radial-gradient(circle at 80% 20%, #81f2eb 0%, transparent 40%)" }} />

          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
                Your facility has its own way of handling breakdowns. Your system should too.
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.75)" }}>
                FusionEdge can be configured to match your asset categories, severity levels, repair workflows, and escalation structures — so it works exactly the way your facility operates, not the other way around.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#demo" className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg" style={{ color: "#532aa8" }}>
                  Get a Free Demo →
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5" style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", color: "white" }}>
                  Contact Us
                </a>
              </div>
            </div>

            {/* Config chips */}
            <div className="grid grid-cols-2 gap-3">
              {["Asset Categories", "Severity Levels", "Repair Workflows", "Escalation Rules", "Technician Assignment", "Approval Structures"].map((item) => (
                <div key={item} className="rounded-xl px-4 py-3 flex items-center gap-2 text-sm font-medium" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)" }}>
                  <svg className="w-4 h-4 flex-shrink-0" style={{ color: "#81f2eb" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

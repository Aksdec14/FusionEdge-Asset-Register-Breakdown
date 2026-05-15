"use client";

export function SecurityBanner() {
  return (
    <section className="py-12 sm:py-16" style={{ background: "#0d1c2e" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(107,70,193,0.2)", border: "1px solid rgba(107,70,193,0.3)" }}>
              <svg className="w-7 h-7" style={{ color: "#81f2eb" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Safe while you stay. Gone when you leave.</h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                We do not see, store or share your data — and when you go, it is permanently wiped. 256-bit AES encryption at rest and in transit. No copies. No exceptions.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            {["AES-256 Encryption", "RBAC Access Control", "Permanent Deletion"].map((item) => (
              <div key={item} className="rounded-full px-4 py-2 text-xs font-semibold" style={{ background: "rgba(129,242,235,0.1)", border: "1px solid rgba(129,242,235,0.2)", color: "#81f2eb" }}>
                ✓ {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

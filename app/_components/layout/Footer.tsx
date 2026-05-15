"use client";

export function Footer() {
  const cols = [
    {
      title: "Solutions",
      links: ["Asset Management", "Work Order Management", "Maintenance Scheduling", "Inventory Management", "Visitor Management", "Analytics & Reporting", "Helpdesk"],
    },
    {
      title: "Industries",
      links: ["Corporate & Campuses", "Manufacturing & Industrial", "Healthcare & Hospitals", "Educational Institutions", "Retail & Commercial", "Real Estate"],
    },
    {
      title: "Company",
      links: ["Home", "What is FM?", "Why FusionEdge", "Customer Stories", "FAQs"],
    },
  ];

  return (
    <footer style={{ background: "#fff", borderTop: "1px solid #e5eeff" }}>
      {/* Ambient orbs */}
      <div className="relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-5" style={{ background: "#532aa8", filter: "blur(80px)" }} />
        <div className="absolute bottom-0 right-0 w-56 h-56 rounded-full opacity-6" style={{ background: "#006a66", filter: "blur(80px)" }} />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
            {/* Brand */}
            <div className="col-span-2 lg:col-span-2">
              <div className="mb-5">
                <img
                  src="/FusionEdge_logo.png"
                  alt="FusionEdge"
                  className="h-14 w-auto object-contain"
                />
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "#494453" }}>
                Empowering facility teams with intelligent asset tracking, work order management, and real-time operational visibility — all in one platform.
              </p>
              {/* Socials */}
              <div className="flex gap-3">
                {[
                  { label: "LinkedIn", path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" },
                  { label: "Twitter", path: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
                  { label: "Facebook", path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                ].map(({ label, path }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                    style={{ background: "#eff4ff", border: "1px solid #dce9ff", color: "#7a7484" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#532aa8"; (e.currentTarget as HTMLElement).style.color = "white"; (e.currentTarget as HTMLElement).style.borderColor = "#532aa8"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#eff4ff"; (e.currentTarget as HTMLElement).style.color = "#7a7484"; (e.currentTarget as HTMLElement).style.borderColor = "#dce9ff"; }}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Columns */}
            {cols.map((col) => (
              <div key={col.title}>
                <h6 className="text-xs font-bold uppercase tracking-widest mb-5 relative inline-block" style={{ color: "#006a66" }}>
                  {col.title}
                  <span className="absolute -bottom-1.5 left-0 w-6 h-0.5 rounded-full" style={{ background: "linear-gradient(90deg, #532aa8, #006a66)" }} />
                </h6>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm transition-colors hover:pl-0.5" style={{ color: "#494453" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "#532aa8")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "#494453")}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid #e5eeff" }}>
            <p className="text-xs" style={{ color: "#7a7484" }}>
              © {new Date().getFullYear()} FusionEdge Systems. All rights reserved.
            </p>
            <div className="flex gap-5">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                <a key={item} href="/privacy-policy" className="text-xs transition-colors" style={{ color: "#7a7484" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#006a66")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#7a7484")}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
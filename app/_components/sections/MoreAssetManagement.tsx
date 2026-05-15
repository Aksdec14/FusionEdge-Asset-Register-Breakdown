"use client";

import { Badge } from "@/app/_components/ui/Badge";
import { MORE_AM } from "@/app/_data/moreAm";

export function MoreAssetManagement() {
  return (
    <section className="py-16 sm:py-20 lg:py-28" style={{ background: "#f8f9ff" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge color="#532aa8">Expand Your Platform</Badge>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: "#0d1c2e" }}>
            There Is More to Asset Management
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {MORE_AM.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group rounded-2xl p-7 card-hover block"
              style={{ background: "#fff", border: "1px solid #dce9ff" }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-colors" style={{ background: `${item.color}10`, color: item.color, border: `1px solid ${item.color}20` }}>
                {item.icon}
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-purple-700 transition-colors" style={{ color: "#0d1c2e" }}>
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "#494453" }}>{item.desc}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-2.5" style={{ color: item.color }}>
                Explore →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

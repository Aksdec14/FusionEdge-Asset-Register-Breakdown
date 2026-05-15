"use client";

import { Badge } from "@/app/_components/ui/Badge";
import { PrimaryBtn } from "@/app/_components/ui/PrimaryBtn";
import { OutlineBtn } from "@/app/_components/ui/OutlineBtn";

export function FinalCTA() {
  return (
    <section id="demo" className="py-16 sm:py-20 lg:py-28" style={{ background: "#f8f9ff" }}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <Badge color="#532aa8">Take Action</Badge>
        <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight" style={{ color: "#0d1c2e" }}>
          Each Breakdown Warrants a Response.
          <span className="block" style={{ color: "#532aa8" }}>Not Just a Quick Fix.</span>
        </h2>
        <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: "#494453" }}>
          No longer allow asset failures to remain unrecorded. FusionEdge gives you the framework, visibility, and data to react faster, repair smarter, and prevent the next breakdown before it occurs.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <PrimaryBtn href="#demo">Get a Free Demo</PrimaryBtn>
          <OutlineBtn href="#contact">Contact Us</OutlineBtn>
        </div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {["AES-256 Encrypted", "No Long-Term Contracts", "Setup in Days, Not Months", "Dedicated Onboarding"].map((item) => (
            <div key={item} className="flex items-center gap-2 text-xs font-medium" style={{ color: "#494453" }}>
              <svg className="w-4 h-4" style={{ color: "#006a66" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

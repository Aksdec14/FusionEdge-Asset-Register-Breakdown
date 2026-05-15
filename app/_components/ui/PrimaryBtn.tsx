"use client";

export function PrimaryBtn({ children, href = "#contact" }: { children: React.ReactNode; href?: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98]"
      style={{ background: "linear-gradient(135deg, #532aa8, #6b46c1)", boxShadow: "0 4px 16px rgba(83,42,168,0.3)" }}
    >
      {children}
    </a>
  );
}

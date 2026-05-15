"use client";

export function OutlineBtn({ children, href = "#contact" }: { children: React.ReactNode; href?: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-lg border px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
      style={{ borderColor: "#532aa820", color: "#532aa8", background: "white" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "#532aa840";
        (e.currentTarget as HTMLElement).style.background = "#f0ebff";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "#532aa820";
        (e.currentTarget as HTMLElement).style.background = "white";
      }}
    >
      {children}
    </a>
  );
}

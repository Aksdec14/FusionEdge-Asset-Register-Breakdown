"use client";

import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/app/_data/navigation";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(248,249,255,0.95)" : "rgba(248,249,255,0.8)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: scrolled ? "1px solid rgba(83,42,168,0.08)" : "1px solid transparent",
          boxShadow: scrolled ? "0 2px 20px rgba(83,42,168,0.06)" : "none",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center flex-shrink-0">
              <img
                src="/FusionEdge_logo.png"
                alt="FusionEdge"
                className="h-14 w-auto object-contain"
              />
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  className="px-3 py-2 rounded-md text-sm font-medium transition-all duration-150"
                  style={{
                    color: activeLink === link.href ? "#532aa8" : "#494453",
                    background: activeLink === link.href ? "#532aa810" : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (activeLink !== link.href) {
                      (e.currentTarget as HTMLElement).style.color = "#532aa8";
                      (e.currentTarget as HTMLElement).style.background = "#532aa808";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeLink !== link.href) {
                      (e.currentTarget as HTMLElement).style.color = "#494453";
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                    }
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="#contact" className="text-sm font-medium transition-colors" style={{ color: "#494453" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#532aa8")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#494453")}
              >
                Contact Us
              </a>
              <a
                href="#demo"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg"
                style={{ background: "linear-gradient(135deg, #532aa8, #6b46c1)", boxShadow: "0 2px 12px rgba(83,42,168,0.3)" }}
              >
                Get a Free Demo
              </a>
            </div>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg transition-colors"
              style={{ background: mobileOpen ? "#532aa810" : "transparent" }}
              aria-label="Open menu"
            >
              <span className="block w-5 h-0.5 rounded-full" style={{ background: "#0d1c2e" }} />
              <span className="block w-5 h-0.5 rounded-full" style={{ background: "#0d1c2e" }} />
              <span className="block w-3.5 h-0.5 rounded-full" style={{ background: "#0d1c2e", marginLeft: "-3px" }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          style={{ background: "rgba(13,28,46,0.4)", backdropFilter: "blur(4px)" }}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-72 flex flex-col transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
          style={{ background: "#f8f9ff", boxShadow: "-8px 0 40px rgba(83,42,168,0.12)" }}
        >
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(83,42,168,0.08)" }}>
            <img src="/logo.png" alt="FusionEdge" className="h-7 w-auto object-contain" />
            <button onClick={() => setMobileOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full transition-colors hover:bg-purple-50" style={{ color: "#494453" }}>
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto py-4 px-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center px-4 py-3 rounded-xl text-sm font-medium mb-1 transition-all"
                style={{ color: "#0d1c2e" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#532aa810"; (e.currentTarget as HTMLElement).style.color = "#532aa8"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#0d1c2e"; }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="p-4" style={{ borderTop: "1px solid rgba(83,42,168,0.08)" }}>
            <a
              href="#demo"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-3 rounded-xl text-sm font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #532aa8, #6b46c1)" }}
            >
              Get a Free Demo
            </a>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
}
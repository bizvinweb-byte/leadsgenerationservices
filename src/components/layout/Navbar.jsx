"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X, Phone, ChevronRight } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919990613140?text=Hi%20Brandmingo,%20I%20would%20like%20to%20book%20a%20Free%20Strategy%20Call%20for%20my%20brand.";

// Exact landing page sequence of sections (absolute root anchors work on subpages too)
const NAV_LINKS = [
  { label: "Home", id: "hero", href: "/#hero" },
  { label: "Opportunity", id: "opportunity", href: "/#opportunity" },
  { label: "Case Studies", id: "case-study", href: "/#case-study" },
  { label: "Why Us", id: "why-sqroot", href: "/#why-sqroot" },
  { label: "Services", id: "services", href: "/services", matchPrefix: "/services" },
  { label: "Noida Areas", id: "locations", href: "/locations", matchPrefix: "/locations" },
  { label: "Guides", id: "blog", href: "/blog", matchPrefix: "/blog" },
  { label: "Contact Us", id: "get-started", href: "/#get-started" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  const mobileMenuOpen = menuOpenPath === pathname;
  const setMobileMenuOpen = (val) => {
    setMenuOpenPath((prev) => {
      const currentlyOpen = prev === pathname;
      const next = typeof val === "function" ? val(currentlyOpen) : val;
      return next ? pathname : null;
    });
  };

  const isHomePage = pathname === "/";

  // Dynamic route highlighting + ScrollSpy + Scrolled State Listener
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (!isHomePage) {
        const matched = NAV_LINKS.find(
          (link) => link.matchPrefix && pathname.startsWith(link.matchPrefix)
        );
        if (matched) {
          setActiveSection(matched.id);
        } else {
          setActiveSection("");
        }
        return;
      }

      const scrollPosition = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(NAV_LINKS[i].id);
            return;
          }
        }
      }
      setActiveSection("hero");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage, pathname]);

  // Lock body scroll & handle Escape key when mobile/tablet menu is open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpenPath(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full pointer-events-none transition-all duration-300 ${
        scrolled ? "pt-2 sm:pt-2.5" : "pt-3 sm:pt-4 lg:pt-5"
      }`}
    >
      <div className="site-container pointer-events-auto">
        {/* Floating Capsule Bar - Zero Overflow from 320px Mobile to Ultra-Wide Desktop */}
        <nav
          aria-label="Main Navigation"
          className={`relative w-full rounded-full px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-[#fb8002] via-[#fa5500] to-[#f03c00] ring-1 transition-all duration-300 flex items-center justify-between gap-2 sm:gap-3 ${
            scrolled
              ? "min-h-[54px] sm:min-h-[60px] lg:min-h-[64px] shadow-[0_20px_45px_-10px_rgba(251,128,2,0.45)] ring-white/35 backdrop-blur-md"
              : "min-h-[58px] sm:min-h-[64px] lg:min-h-[68px] shadow-[0_16px_36px_-10px_rgba(251,128,2,0.35)] ring-white/25"
          }`}
        >
          {/* Subtle glossy glass wave overlay */}
          <div className="absolute inset-0 rounded-full pointer-events-none bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.28),_transparent_72%)]" />

          {/* LEFT: Brandmingo Logo with White Pill Patch */}
          <div className="relative z-10 shrink-0 flex items-center">
            <Link
              href="/"
              onClick={() => handleNavClick("hero")}
              className="inline-flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
              aria-label="Brandmingo Homepage"
            >
              <div className="bg-white rounded-full px-3 sm:px-3.5 py-1.5 shadow-sm ring-1 ring-white/70 group-hover:shadow-md group-hover:scale-[1.03] transition-all duration-200 flex items-center justify-center">
                <div className="relative h-5.5 sm:h-6.5 lg:h-7 w-24 sm:w-28 xl:w-[118px] 2xl:w-32">
                  <Image
                    src="/images/logo/blacktransprint.png"
                    alt="Brandmingo - Best Lead Generation Service in Noida & India | B2B & B2C Agency"
                    fill
                    priority
                    sizes="(max-width: 640px) 100px, (max-width: 1280px) 120px, 140px"
                    className="object-contain object-center"
                  />
                </div>
              </div>
            </Link>
          </div>

          {/* CENTER: Full Navigation Links (xl: 1280px+ ensures generous breathing room inside capsule) */}
          <div className="relative z-10 hidden xl:flex items-center justify-center gap-0.5 2xl:gap-1 min-w-0">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-2.5 2xl:px-3.5 py-1.5 rounded-full text-[12.5px] 2xl:text-[13px] font-semibold tracking-normal transition-all duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive
                      ? "bg-white/25 text-white backdrop-blur-xs shadow-xs ring-1 ring-white/40 font-bold"
                      : "text-white/95 hover:text-white hover:bg-white/15"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* RIGHT: CTA Button (sm+) + Drawer Toggle (below xl) */}
          <div className="relative z-10 shrink-0 flex items-center gap-2 sm:gap-2.5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-1.5 px-4 xl:px-4.5 py-2 xl:py-2.5 rounded-full bg-white hover:bg-slate-50 text-[#fb8002] hover:text-[#e07000] text-xs xl:text-[12.5px] font-bold tracking-wide shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.03] active:scale-95 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Free Strategy Call</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#fb8002] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" />
            </a>

            {/* Tablet / Compact Laptop / Mobile Hamburger Button (shown below 1280px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 flex items-center justify-center text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white ring-1 ring-white/30 shadow-xs cursor-pointer"
              aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 transition-transform duration-200 rotate-90" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* ===================================================================
          PREMIUM MOBILE & TABLET BLURRED DRAWER (below 1280px)
          =================================================================== */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 z-50 flex flex-col justify-start pointer-events-auto">
          {/* Backdrop Blur Dark Overlay */}
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Panel (Centered nicely on tablets, full-bleed inset on phones) */}
          <div className="relative z-50 mx-3 mt-3 sm:mx-auto sm:mt-5 sm:w-full sm:max-w-md rounded-3xl bg-white border border-slate-100 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200">
            {/* Top Bar with Prominent Logo & Close Button */}
            <div className="px-5 py-3.5 bg-gradient-to-r from-[#fb8002] via-[#fa5500] to-[#f03c00] flex items-center justify-between gap-3">
              <div className="bg-white rounded-full px-3.5 py-1.5 shadow-sm flex items-center justify-center">
                <div className="relative h-6 w-28">
                  <Image
                    src="/images/logo/blacktransprint.png"
                    alt="Brandmingo - Best Lead Generation Service in Noida & India | B2B & B2C Agency"
                    fill
                    priority
                    sizes="120px"
                    className="object-contain object-center"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer"
                aria-label="Close Navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Menu Items List */}
            <div className="p-4 max-h-[calc(100dvh-210px)] overflow-y-auto space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={() => handleNavClick(link.id)}
                    className={`group flex items-center justify-between px-4 py-2.5 sm:py-3 rounded-2xl text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-orange-50 text-[#fb8002] font-bold border border-orange-200/70 shadow-2xs"
                        : "text-slate-800 hover:text-[#fb8002] hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`w-2 h-2 rounded-full transition-all ${
                          isActive ? "bg-[#fb8002] scale-125" : "bg-slate-300 group-hover:bg-[#fb8002]"
                        }`}
                      />
                      <span>{link.label}</span>
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform ${
                        isActive
                          ? "text-[#fb8002] translate-x-0.5"
                          : "text-slate-400 group-hover:text-[#fb8002] group-hover:translate-x-1"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Bottom Actions Card (Phone + WhatsApp Redirect Button) */}
            <div className="p-4 pt-3 bg-slate-50/80 border-t border-slate-100 space-y-2.5">
              <a
                href="tel:+919990613140"
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-200/80 hover:border-orange-200 hover:text-[#fb8002] transition-colors shadow-2xs"
              >
                <Phone className="w-3.5 h-3.5 text-[#fb8002] fill-[#fb8002]" />
                <span>Call Us: +91 99906 13140</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#fb8002] via-[#fa5500] to-[#f03c00] text-white text-sm font-bold tracking-wide shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] transition-all"
              >
                <span>Free Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

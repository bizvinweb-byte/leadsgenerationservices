"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStrategyModal } from "@/context/StrategyModalContext";
import {
  Mail,
  TrendingUp,
  Users,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  MapPin,
  Phone,
} from "lucide-react";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";
import { LOCATIONS, NOIDA_LOCATIONS } from "@/data/locations";

export default function Footer() {
  const { openModal } = useStrategyModal();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Mobile Accordion States (Keeps mobile footer ultra-compact)
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  // Smooth scroll handler for Navbar tabs in Footer (falls back to navigation from subpages)
  const handleNavScroll = (e, href) => {
    if (href.startsWith("/locations") || href.startsWith("/services") || href.startsWith("/blog")) return;
    const id = href.replace("/#", "").replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const servicesLinks = [
    { label: "Meta Ads (FB & Insta)" },
    { label: "Google & PMax Ads" },
    { label: "YouTube Ad Funnels" },
    { label: "Creative Strategy" },
    { label: "Funnel CRO" },
    { label: "E-Commerce Scaling" },
    { label: "Lead Gen Funnels" },
  ];

  const solutionLinks = [
    { label: "D2C & E-Commerce" },
    { label: "Real Estate Growth" },
    { label: "B2B & SaaS Funnels" },
    { label: "High-Ticket Pipeline" },
    { label: "EdTech Scaling" },
    { label: "Automobile & Retail" },
    { label: "Ad Account Audit" },
  ];

  // Exact Navbar tabs matching Navbar.jsx sequence & destinations
  const navTabs = [
    { label: "Home", href: "/#hero" },
    { label: "Opportunity", href: "/#opportunity" },
    { label: "Case Studies", href: "/#case-study" },
    { label: "Why Us", href: "/#why-sqroot" },
    { label: "Services", href: "/services" },
    { label: "Noida Areas", href: "/locations" },
    { label: "Guides & Blog", href: "/blog" },
    { label: "Contact Us", href: "/#get-started" },
  ];

  const popularSearches = [
    { label: "Lead Generation Services in Noida", href: "/locations/noida" },
    { label: "Leads Generation Services Near By Me", href: "/lead-generation-services-near-me" },
    { label: "Lead Generation Services in Noida Sector 62", href: "/locations/noida-sector-62" },
    { label: "Industrial Leads Noida Sector 63", href: "/locations/noida-sector-63" },
    { label: "Real Estate Lead Generation Noida Expressway", href: "/locations/noida-expressway" },
    { label: "Luxury Property Leads Sector 150", href: "/locations/noida-sector-150" },
    { label: "Yamuna Expressway & Jewar Leads", href: "/locations/yamuna-expressway" },
    { label: "Retail & Clinic Leads Sector 18", href: "/locations/noida-sector-18" },
    { label: "Greater Noida Lead Generation", href: "/locations/greater-noida" },
    { label: "Noida Extension Lead Generation", href: "/locations/greater-noida-west" },
    { label: "Lead Generation Services in Delhi", href: "/locations/delhi" },
    { label: "Lead Generation Services in Ghaziabad", href: "/locations/ghaziabad" },
    { label: "Lead Generation Services in Faridabad", href: "/locations/faridabad" },
    { label: "Lead Generation Services in Gurgaon", href: "/locations/gurgaon" },
    { label: "Lead Generation Services in Delhi NCR", href: "/locations/delhi-ncr" },
    { label: "Sector 62 Buyer's Guide (2026)", href: "/blog/how-to-choose-lead-generation-company-noida-sector-62" },
    { label: "All Service Areas", href: "/locations" },
  ];

  return (
    <footer
      aria-label="Brandmingo Footer"
      className="relative w-full bg-gradient-to-r from-[#fb8002] via-[#fa5500] to-[#f03c00] text-white pt-8 sm:pt-10 lg:pt-12 pb-6 lg:pb-8 overflow-hidden"
    >
      {/* Subtle glossy glass wave highlight overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.22),_transparent_70%)]" />

      <div className="site-container relative z-10">
        {/* ===================================================================
            TOP MAIN SECTION: 5 Columns (xl+) / 3 Columns (lg) / 2 Columns (md) / Accordions (Mobile)
            =================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.35fr_0.85fr_0.9fr_0.8fr_1.35fr] gap-6 lg:gap-7 pb-6 sm:pb-8">
          {/* Column 1: Brand Info & 3 Badges in 1 Single Row */}
          <div className="space-y-3">
            <Link href="/" className="inline-block group focus:outline-none" aria-label="Brandmingo Homepage">
              <div className="bg-white rounded-full px-4 sm:px-4.5 py-1.5 sm:py-2 shadow-sm ring-1 ring-white/60 group-hover:shadow-md group-hover:scale-105 transition-all duration-200 inline-flex items-center justify-center">
                <div className="relative h-6.5 sm:h-7.5 lg:h-8 w-32 sm:w-36 lg:w-40">
                  <Image
                    src="/images/logo/blacktransprint.png"
                    alt="Brandmingo - Best Lead Generation Service in Noida & India | #1 Performance Marketing Agency"
                    fill
                    priority
                    sizes="(max-width: 640px) 140px, 180px"
                    className="object-contain object-center"
                  />
                </div>
              </div>
            </Link>

            <p className="text-white/90 text-xs leading-relaxed max-w-sm">
              We design, develop, and scale high-converting performance marketing funnels, paid media campaigns, and profitable growth engines for modern brands.
            </p>

            {/* Exact GMB Physical NAP Consistency for Local Google SEO */}
            <div className="pt-1 space-y-1 text-[11px] text-white/95">
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Brandmingo+Media+Private+Limited+ITHUM+TOWER+B-806+Sector+62+Noida"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline leading-snug"
                >
                  8th Floor, ITHUM TOWER, B-806, Block A, Sector 62, Noida, UP 201309
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-white shrink-0" />
                <a href="tel:+919990613140" className="hover:underline font-semibold">+91 99906 13140</a>
              </div>
            </div>

            {/* 3 Trust Badges (Wraps gracefully on narrow viewports & 1024px) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 pt-1">
              {/* Badge 1 */}
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-[10px] sm:text-[10.5px] font-bold text-white whitespace-nowrap">Meta & Google</p>
                  <p className="text-[9px] sm:text-[9.5px] text-white/80 whitespace-nowrap">Certified</p>
                </div>
              </div>

              {/* Badge 2 */}
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0 shadow-xs">
                  <Users className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-[10px] sm:text-[10.5px] font-bold text-white whitespace-nowrap">End-to-End</p>
                  <p className="text-[9px] sm:text-[9.5px] text-white/80 whitespace-nowrap">Support</p>
                </div>
              </div>

              {/* Badge 3 */}
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0 shadow-xs">
                  <TrendingUp className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-[10px] sm:text-[10.5px] font-bold text-white whitespace-nowrap">Growth</p>
                  <p className="text-[9px] sm:text-[9.5px] text-white/80 whitespace-nowrap">Focused</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Services (Tablet/Desktop: Open List | Mobile: Tap to Expand) */}
          <div className="border-t border-white/15 pt-3 md:border-t-0 md:pt-0">
            {/* Mobile Header (Tap to toggle) */}
            <button
              type="button"
              onClick={() => toggleSection("services")}
              className="w-full flex items-center justify-between text-left md:hidden py-1"
            >
              <h3 className="text-xs sm:text-[13px] font-bold tracking-wider uppercase text-white">
                Services
              </h3>
              <ChevronDown
                className={`w-4 h-4 text-white/80 transition-transform duration-200 ${
                  openSection === "services" ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Tablet / Desktop Static Header */}
            <h3 className="hidden md:block text-xs sm:text-[13px] font-bold tracking-wider uppercase text-white mb-2.5">
              Services
            </h3>

            {/* Links List - clicking opens strategy call popup */}
            <ul
              className={`space-y-1.5 pt-1.5 md:pt-0 ${
                openSection === "services" ? "block" : "hidden md:block"
              }`}
            >
              {servicesLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => openModal(`Footer Service: ${item.label}`)}
                    className="group inline-flex items-center gap-1.5 text-xs text-white/85 hover:text-white transition-colors py-0.5 whitespace-nowrap cursor-pointer text-left font-inherit"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3 h-3 text-white/60 group-hover:text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Solutions (Tablet/Desktop: Open List | Mobile: Tap to Expand) */}
          <div className="border-t border-white/15 pt-3 md:border-t-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggleSection("solutions")}
              className="w-full flex items-center justify-between text-left md:hidden py-1"
            >
              <h3 className="text-xs sm:text-[13px] font-bold tracking-wider uppercase text-white">
                Solutions
              </h3>
              <ChevronDown
                className={`w-4 h-4 text-white/80 transition-transform duration-200 ${
                  openSection === "solutions" ? "rotate-180" : ""
                }`}
              />
            </button>

            <h3 className="hidden md:block text-xs sm:text-[13px] font-bold tracking-wider uppercase text-white mb-2.5">
              Solutions
            </h3>

            {/* Links List - clicking opens strategy call popup */}
            <ul
              className={`space-y-1.5 pt-1.5 md:pt-0 ${
                openSection === "solutions" ? "block" : "hidden md:block"
              }`}
            >
              {solutionLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => openModal(`Footer Solution: ${item.label}`)}
                    className="group inline-flex items-center gap-1.5 text-xs text-white/85 hover:text-white transition-colors py-0.5 whitespace-nowrap cursor-pointer text-left font-inherit"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3 h-3 text-white/60 group-hover:text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company / Navbar Tabs (Tablet/Desktop: Open List | Mobile: Tap to Expand) */}
          <div className="border-t border-white/15 pt-3 md:border-t-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggleSection("company")}
              className="w-full flex items-center justify-between text-left md:hidden py-1"
            >
              <h3 className="text-xs sm:text-[13px] font-bold tracking-wider uppercase text-white">
                Company
              </h3>
              <ChevronDown
                className={`w-4 h-4 text-white/80 transition-transform duration-200 ${
                  openSection === "company" ? "rotate-180" : ""
                }`}
              />
            </button>

            <h3 className="hidden md:block text-xs sm:text-[13px] font-bold tracking-wider uppercase text-white mb-2.5">
              Company
            </h3>

            {/* Exact Navbar Tabs sequence - Clickable smooth scroll */}
            <ul
              className={`space-y-1.5 pt-1.5 md:pt-0 ${
                openSection === "company" ? "block" : "hidden md:block"
              }`}
            >
              {navTabs.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavScroll(e, item.href)}
                    className="group inline-flex items-center gap-1.5 text-xs text-white/85 hover:text-white transition-colors py-0.5 whitespace-nowrap cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3 h-3 text-white/60 group-hover:text-white group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Stay Updated & Social */}
          <div className="border-t border-white/15 pt-3 md:border-t-0 md:pt-0 md:col-span-2 lg:col-span-2 xl:col-span-1 space-y-2.5">
            <h3 className="text-xs sm:text-[13px] font-bold tracking-wider uppercase text-white">
              Stay Updated
            </h3>
            <p className="text-white/90 text-xs leading-relaxed">
              Get weekly performance marketing playbooks and scaling insights.
            </p>

            {/* Newsletter Input Capsule */}
            <form onSubmit={handleSubscribe} className="space-y-1.5 pt-0.5 w-full">
              <div className="relative flex items-center rounded-full bg-white/20 backdrop-blur-md p-1 border border-white/35 focus-within:ring-2 focus-within:ring-white/60 transition-all shadow-xs w-full">
                <Mail className="w-3.5 h-3.5 text-white/80 ml-2.5 shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  className="w-full min-w-0 bg-transparent px-2.5 py-1 text-xs text-white placeholder-white/75 focus:outline-none rounded-full"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-full bg-white text-[#fb8002] hover:bg-slate-50 text-[11px] font-bold shrink-0 transition-all shadow-xs hover:scale-105 active:scale-95 cursor-pointer"
                >
                  Subscribe
                </button>
              </div>

              {subscribed && (
                <p className="flex items-center gap-1.5 text-xs text-white font-medium animate-in fade-in">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  <span>Subscribed successfully!</span>
                </p>
              )}
            </form>

            {/* Social Icons (4 Circular Translucent Pills) */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://www.linkedin.com/company/brandmingo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brandmingo on LinkedIn"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#fb8002] flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-xs cursor-pointer"
              >
                <FaLinkedinIn className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com/brandmingo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brandmingo on Instagram"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#fb8002] flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-xs cursor-pointer"
              >
                <FaInstagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.facebook.com/brandmingo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brandmingo on Facebook"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#fb8002] flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-xs cursor-pointer"
              >
                <FaFacebookF className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://x.com/brandmingo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brandmingo on X Twitter"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#fb8002] flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-xs cursor-pointer"
              >
                <FaXTwitter className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================================
            MIDDLE BAR: Divider & Centered Copyright
            =================================================================== */}
        <div className="py-3.5 border-t border-white/20 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center text-xs text-white/90">
          <div>
            &copy; 2026{" "}
            <a
              href="https://brandmingo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-semibold"
            >
              Brandmingo Media Private Limited
            </a>
            . All rights reserved.
          </div>
          <span className="hidden sm:inline text-white/40">|</span>
          <div className="flex items-center gap-3 text-[11.5px]">
            <Link href="/html-sitemap" className="hover:underline font-semibold">
              HTML Sitemap
            </Link>
            <span className="text-white/40">•</span>
            <a href="/sitemap.xml" className="hover:underline font-semibold">
              XML Sitemap
            </a>
            <span className="text-white/40">•</span>
            <Link href="/lead-generation-services-near-me" className="hover:underline font-semibold">
              Near Me
            </Link>
          </div>
        </div>

        {/* ===================================================================
            BOTTOM POPULAR SEARCHES SEO BOOSTER BOX (Compact & Clean)
            =================================================================== */}
        <div className="mt-1 rounded-2xl bg-white/10 backdrop-blur-xs p-3 sm:p-3.5 border border-white/15 flex flex-col lg:flex-row items-start lg:items-center gap-2 sm:gap-3.5 text-xs">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold shrink-0">
            <TrendingUp className="w-3.5 h-3.5 text-white" />
            <span>Popular Searches</span>
          </div>

          {/* Keywords List with real internal links */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-white/90 leading-relaxed text-[11px] sm:text-[11.5px]">
            {popularSearches.map((item, index) => (
              <span key={item.label} className="inline-flex items-center gap-2.5">
                <Link
                  href={item.href}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {item.label}
                </Link>
                {index < popularSearches.length - 1 && (
                  <span className="text-white/40">|</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* ===================================================================
            NOIDA LOCAL AREAS SEO DIRECTORY (Top Priority Internal Links)
            =================================================================== */}
        <div className="mt-2 rounded-2xl bg-white/10 backdrop-blur-xs p-3 sm:p-3.5 border border-white/15 flex flex-col lg:flex-row items-start lg:items-center gap-2 sm:gap-3.5 text-xs">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold shrink-0">
            <MapPin className="w-3.5 h-3.5 text-white" />
            <span>Noida Local Areas</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-white/90 leading-relaxed text-[11px] sm:text-[11.5px]">
            {NOIDA_LOCATIONS.map((loc, index) => (
              <span key={loc.slug} className="inline-flex items-center gap-2.5">
                <Link
                  href={`/locations/${loc.slug}`}
                  className="hover:text-white hover:underline transition-colors"
                >
                  {loc.name}
                </Link>
                {index < NOIDA_LOCATIONS.length - 1 && (
                  <span className="text-white/40">|</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* ===================================================================
            PAN-INDIA LOCATIONS SERVED SEO DIRECTORY (Dofollow Internal Links)
            =================================================================== */}
        <div className="mt-2 rounded-2xl bg-white/10 backdrop-blur-xs p-3 sm:p-3.5 border border-white/15 flex flex-col lg:flex-row items-start lg:items-center gap-2 sm:gap-3.5 text-xs">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold shrink-0">
            <MapPin className="w-3.5 h-3.5 text-white" />
            <span>Pan-India Locations</span>
          </div>

          {/* Location Links */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-white/90 leading-relaxed text-[11px] sm:text-[11.5px]">
            {LOCATIONS.filter((l) => l.regionGroup !== "noida").map((loc, index, arr) => (
              <span key={loc.slug} className="inline-flex items-center gap-2.5">
                <Link
                  href={`/locations/${loc.slug}`}
                  className="hover:text-white hover:underline transition-colors"
                >
                  {loc.name}
                </Link>
                {index < arr.length - 1 && (
                  <span className="text-white/40">|</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FloatingActions } from "@/components/ui";
import { StrategyModalProvider } from "@/context/StrategyModalContext";
import {
  LOCATIONS,
  NOIDA_LOCATIONS,
  NCR_LOCATIONS,
  METRO_LOCATIONS,
  STATE_LOCATIONS,
} from "@/data/locations";
import { SERVICES } from "@/data/services";
import { BLOG_POSTS } from "@/data/blog";
import { MapPin, Layers, BookOpen, Compass, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "HTML Sitemap | All Brandmingo Lead Generation Pages",
  description:
    "Browse every service, Noida sector, Delhi NCR city, pan-India location, and guide on leadsgenerationservices.in by Brandmingo Media Private Limited.",
  alternates: {
    canonical: "https://leadsgenerationservices.in/html-sitemap",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HtmlSitemapPage() {
  const totalPages = 5 + SERVICES.length + LOCATIONS.length + BLOG_POSTS.length;

  return (
    <StrategyModalProvider>
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <FloatingActions />
        <Navbar />
        <main className="flex-1 w-full pt-24 sm:pt-28 lg:pt-32 pb-16">
          <div className="site-container space-y-10">
            <header className="max-w-3xl space-y-3 border-b border-slate-100 pb-6">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-500 font-medium">
                <ol className="flex items-center gap-1.5">
                  <li><Link href="/" className="hover:text-[#fb8002]">Home</Link></li>
                  <li>/</li>
                  <li className="text-[#fb8002] font-semibold">HTML Sitemap</li>
                </ol>
              </nav>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0b0f19] tracking-tight">
                Complete Site Directory ({totalPages} Pages)
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Quick index of every page on{" "}
                <strong className="text-slate-900">leadsgenerationservices.in</strong> by{" "}
                <a
                  href="https://brandmingo.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#fb8002] font-semibold hover:underline"
                >
                  Brandmingo Media Private Limited
                </a>
                . XML Sitemap:{" "}
                <a href="/sitemap.xml" className="text-[#fb8002] font-semibold hover:underline">
                  /sitemap.xml
                </a>
              </p>
            </header>

            {/* Core Hubs */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#0b0f19] flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#fb8002]" /> Core Pages
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-sm">
                {[
                  { label: "Home — Lead Generation Services in Noida", href: "/" },
                  { label: "Lead Generation Services Near Me", href: "/lead-generation-services-near-me" },
                  { label: "All Lead Generation Services", href: "/services" },
                  { label: "All Noida & India Locations", href: "/locations" },
                  { label: "Lead Generation Guides & Blog", href: "/blog" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-[#fb8002] hover:text-[#fb8002] font-semibold transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </Link>
                ))}
              </div>
            </section>

            {/* Services */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#0b0f19] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#fb8002]" /> Services ({SERVICES.length})
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm">
                {SERVICES.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="block px-3.5 py-2.5 rounded-lg border border-slate-200/70 hover:border-[#fb8002] hover:text-[#fb8002] font-medium transition-colors"
                    >
                      {svc.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* Noida Sectors */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#0b0f19] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#fb8002]" /> Noida Sectors &amp; Expressways ({NOIDA_LOCATIONS.length})
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 text-xs sm:text-sm">
                {NOIDA_LOCATIONS.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="block px-3 py-2 rounded-lg border border-slate-200/70 hover:border-[#fb8002] hover:text-[#fb8002] transition-colors"
                    >
                      {loc.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* Delhi NCR & Cities */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#0b0f19] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#fb8002]" /> Delhi NCR &amp; Indian Cities ({NCR_LOCATIONS.length + METRO_LOCATIONS.length})
              </h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 text-xs sm:text-sm">
                {[...NCR_LOCATIONS, ...METRO_LOCATIONS].map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="block px-3 py-2 rounded-lg border border-slate-200/70 hover:border-[#fb8002] hover:text-[#fb8002] transition-colors"
                    >
                      {loc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* States */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#0b0f19] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#fb8002]" /> States ({STATE_LOCATIONS.length})
              </h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 text-xs sm:text-sm">
                {STATE_LOCATIONS.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="block px-3 py-2 rounded-lg border border-slate-200/70 hover:border-[#fb8002] hover:text-[#fb8002] transition-colors"
                    >
                      {loc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* Guides & Blog */}
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-[#0b0f19] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#fb8002]" /> Guides &amp; Blog ({BLOG_POSTS.length})
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                {BLOG_POSTS.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block px-3.5 py-2.5 rounded-lg border border-slate-200/70 hover:border-[#fb8002] hover:text-[#fb8002] font-medium transition-colors"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </StrategyModalProvider>
  );
}

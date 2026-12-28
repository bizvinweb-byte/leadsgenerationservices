import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FloatingActions } from "@/components/ui";
import { StrategyModalProvider } from "@/context/StrategyModalContext";
import {
  NOIDA_LOCATIONS,
  NCR_LOCATIONS,
  METRO_LOCATIONS,
  STATE_LOCATIONS,
} from "@/data/locations";
import { MapPin, ArrowRight, Building2, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Lead Generation Service Areas in Noida & India | Brandmingo Locations",
  description:
    "Explore Brandmingo's hyper-local lead generation services across every Noida sector (Sector 62, 63, 18, 16, 15, 44, 50, 75, 104, 125, 128, 132, 142, 150, Expressway, Greater Noida) and major Indian cities.",
  keywords: [
    "lead generation services in noida sectors",
    "lead generation company in noida areas",
    "lead generation services noida sector 62",
    "lead generation services noida expressway",
    "lead generation services greater noida",
    "lead generation agency india locations",
    "brandmingo locations",
  ],
  alternates: {
    canonical: "https://leadsgenerationservices.in/locations",
  },
  openGraph: {
    title: "Lead Generation Service Areas in Noida & India | Brandmingo",
    description:
      "Area-wise lead generation services across all major Noida sectors, Greater Noida, Delhi NCR, and top Indian metros.",
    url: "https://leadsgenerationservices.in/locations",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/logo/blacktransprint.png",
        width: 1200,
        height: 630,
        alt: "Brandmingo Lead Generation Service Areas in Noida & India",
      },
    ],
  },
};

export default function LocationsHubPage() {
  const allItems = [...NOIDA_LOCATIONS, ...NCR_LOCATIONS, ...METRO_LOCATIONS, ...STATE_LOCATIONS];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://leadsgenerationservices.in",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Locations",
            item: "https://leadsgenerationservices.in/locations",
          },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": "https://leadsgenerationservices.in/locations#collection",
        name: "Lead Generation Service Areas in Noida & India",
        url: "https://leadsgenerationservices.in/locations",
        description:
          "Directory of hyper-local lead generation service pages across Noida sectors, Greater Noida, Delhi NCR, and pan-India.",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: allItems.length,
          itemListElement: allItems.map((loc, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: loc.h1,
            url: `https://leadsgenerationservices.in/locations/${loc.slug}`,
          })),
        },
      },
    ],
  };

  return (
    <StrategyModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#fb8002] selection:text-white">
        <FloatingActions />
        <Navbar />

        <main className="flex-1 flex flex-col w-full">
          {/* Header Hero */}
          <section className="relative w-full overflow-hidden bg-white pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-12 border-b border-slate-100">
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
            <div className="site-container relative z-10">
              <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500 font-medium">
                <ol className="flex items-center gap-1.5">
                  <li>
                    <Link href="/" className="hover:text-[#fb8002] transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>/</li>
                  <li className="text-[#fb8002] font-semibold">Locations</li>
                </ol>
              </nav>

              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff5ec] border border-[#ffeedd] text-xs font-bold text-[#fb8002] tracking-wider uppercase">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>All Noida Sectors &bull; Delhi NCR &bull; Pan-India</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0b0f19] tracking-tight leading-tight">
                  Lead Generation Services{" "}
                  <span className="text-[#fb8002]">By Local Area</span>
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Headquartered in Noida Sector 62, Brandmingo (
                  <a
                    href="https://brandmingo.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#fb8002] hover:underline"
                  >
                    brandmingo.com
                  </a>
                  ) delivers hyper-local, OTP-verified B2B, SaaS, Real Estate, Education, and Healthcare leads across every major Noida sector, Greater Noida, Delhi NCR, and pan-India metros.
                </p>
                <Link
                  href="/lead-generation-services-near-me"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#fb8002] hover:underline"
                >
                  <span>Looking for Lead Generation Services Near Me? See Travel Times &amp; HQ Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* 1. Noida Local Areas & Sectors */}
          <section className="site-section bg-slate-50/60">
            <div className="site-container space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#fb8002]">
                  Primary Local Coverage
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19] tracking-tight">
                  Noida Sectors, Expressway &amp; Greater Noida Areas ({NOIDA_LOCATIONS.length})
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {NOIDA_LOCATIONS.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#fb8002] p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#fb8002] bg-[#fff5ec] border border-[#ffeedd] px-2.5 py-1 rounded-full">
                          <MapPin className="w-3 h-3" />
                          {loc.name}
                        </span>
                        {loc.pincode && (
                          <span className="text-[10.5px] font-semibold text-slate-400">
                            PIN {loc.pincode}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-[#0b0f19] group-hover:text-[#fb8002] transition-colors">
                        {loc.h1}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {loc.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {loc.industries.slice(0, 3).map((ind) => (
                          <span
                            key={ind}
                            className="inline-flex items-center gap-1 text-[10.5px] font-medium text-slate-600 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200/70"
                          >
                            <CheckCircle2 className="w-2.5 h-2.5 text-[#fb8002]" />
                            {ind}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#fb8002]">
                      <span>Explore {loc.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 2. Delhi NCR & Top Indian Metros */}
          <section className="site-section bg-white">
            <div className="site-container space-y-10">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#fb8002]">
                    NCR &amp; Metro Cities
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19] tracking-tight">
                    Delhi NCR &amp; Major Indian Cities
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {[...NCR_LOCATIONS, ...METRO_LOCATIONS].map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="p-3.5 rounded-xl border border-slate-200/80 hover:border-[#fb8002] bg-white hover:bg-orange-50/30 transition-all text-left group"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-[#fb8002]">
                        <Building2 className="w-3.5 h-3.5 text-[#fb8002] shrink-0" />
                        <span>{loc.name}</span>
                      </div>
                      <span className="block text-[11px] text-slate-500 mt-0.5">
                        {loc.state}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#fb8002]">
                    State-Wide Coverage
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19] tracking-tight">
                    States We Serve Across India
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {STATE_LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="p-3.5 rounded-xl border border-slate-200/80 hover:border-[#fb8002] bg-slate-50/50 hover:bg-orange-50/30 transition-all text-left group"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-[#fb8002]">
                        <MapPin className="w-3.5 h-3.5 text-[#fb8002] shrink-0" />
                        <span>{loc.name}</span>
                      </div>
                      <span className="block text-[11px] text-slate-500 mt-0.5">
                        State-wide Campaigns
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </StrategyModalProvider>
  );
}

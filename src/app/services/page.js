import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FloatingActions } from "@/components/ui";
import { StrategyModalProvider } from "@/context/StrategyModalContext";
import { SERVICES } from "@/data/services";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export const metadata = {
  title: "Lead Generation Services in Noida by Industry & Channel | Brandmingo",
  description:
    "Explore specialized lead generation services in Noida: B2B, Real Estate, Google Ads, Meta Ads, Education & Healthcare funnels by Brandmingo Media Private Limited.",
  alternates: {
    canonical: "https://leadsgenerationservices.in/services",
  },
  openGraph: {
    title: "Lead Generation Services in Noida | Brandmingo",
    description:
      "Dedicated B2B, Real Estate, Google Ads, Meta Ads, Education & Healthcare lead generation funnels in Noida.",
    url: "https://leadsgenerationservices.in/services",
    type: "website",
    locale: "en_IN",
  },
};

export default function ServicesHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://leadsgenerationservices.in" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://leadsgenerationservices.in/services" },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Lead Generation Services in Noida",
        url: "https://leadsgenerationservices.in/services",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: SERVICES.map((s, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: s.h1,
            url: `https://leadsgenerationservices.in/services/${s.slug}`,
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
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <FloatingActions />
        <Navbar />
        <main className="flex-1 w-full">
          <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-12 border-b border-slate-100">
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
            <div className="site-container relative z-10 max-w-3xl space-y-4">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-500 font-medium">
                <ol className="flex items-center gap-1.5">
                  <li><Link href="/" className="hover:text-[#fb8002]">Home</Link></li>
                  <li>/</li>
                  <li className="text-[#fb8002] font-semibold">Services</li>
                </ol>
              </nav>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff5ec] border border-[#ffeedd] text-xs font-bold text-[#fb8002] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Specialized Lead Generation Funnels</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0b0f19] tracking-tight leading-tight">
                Industry-Specific <span className="text-[#fb8002]">Lead Generation Services</span> in Noida
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every industry buys differently. Choose a dedicated acquisition engine built by Brandmingo Media Private Limited (ITHUM Tower, Sector 62, Noida) for your exact market.
              </p>
            </div>
          </section>

          <section className="site-section bg-slate-50/60">
            <div className="site-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#fb8002] p-6 shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#fb8002] bg-[#fff5ec] border border-[#ffeedd] px-2.5 py-1 rounded-full">
                        {svc.badge}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {svc.avgRoas}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#0b0f19] group-hover:text-[#fb8002] transition-colors">
                      {svc.h1}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {svc.description}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {svc.idealFor.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#fb8002] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#fb8002]">
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </StrategyModalProvider>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FloatingActions } from "@/components/ui";
import { StrategyModalProvider } from "@/context/StrategyModalContext";
import StrategyCallForm from "@/components/forms/StrategyCallForm";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { getLocationBySlug } from "@/data/locations";
import {
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Star,
  MapPin,
  ArrowRight,
  HelpCircle,
  IndianRupee,
} from "lucide-react";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) return { title: "Service Not Found | Brandmingo" };

  const canonical = `https://leadsgenerationservices.in/services/${svc.slug}`;
  return {
    title: svc.metaTitle,
    description: svc.description,
    keywords: [
      svc.h1.toLowerCase(),
      `${svc.shortName.toLowerCase()} in noida`,
      `best ${svc.shortName.toLowerCase()} noida`,
      "lead generation services in noida",
      "lead generation company in noida",
      "brandmingo noida",
    ],
    alternates: { canonical },
    openGraph: {
      title: svc.metaTitle,
      description: svc.description,
      url: canonical,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: svc.metaTitle,
      description: svc.description,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) notFound();

  const noidaHubs = (svc.noidaHubSlugs || [])
    .map((s) => getLocationBySlug(s))
    .filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://leadsgenerationservices.in" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://leadsgenerationservices.in/services" },
          { "@type": "ListItem", position: 3, name: svc.shortName, item: `https://leadsgenerationservices.in/services/${svc.slug}` },
        ],
      },
      {
        "@type": "Service",
        name: svc.h1,
        description: svc.description,
        serviceType: svc.shortName,
        url: `https://leadsgenerationservices.in/services/${svc.slug}`,
        provider: {
          "@type": "ProfessionalService",
          "@id": "https://leadsgenerationservices.in/#service",
          name: "Brandmingo Media Private Limited",
          telephone: "+91-9990613140",
          address: {
            "@type": "PostalAddress",
            streetAddress: "8th Floor, ITHUM TOWER, B-806, Block A, Sector 62",
            addressLocality: "Noida",
            addressRegion: "Uttar Pradesh",
            postalCode: "201309",
            addressCountry: "IN",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5.0",
            reviewCount: "36",
            bestRating: "5",
          },
        },
        areaServed: [
          { "@type": "City", name: "Noida" },
          { "@type": "AdministrativeArea", name: "Delhi NCR" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: svc.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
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
          {/* Hero */}
          <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-12 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
            <div className="site-container relative z-10">
              <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500 font-medium">
                <ol className="flex items-center gap-1.5 flex-wrap">
                  <li><Link href="/" className="hover:text-[#fb8002]">Home</Link></li>
                  <li>/</li>
                  <li><Link href="/services" className="hover:text-[#fb8002]">Services</Link></li>
                  <li>/</li>
                  <li className="text-[#fb8002] font-semibold">{svc.shortName}</li>
                </ol>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff5ec] border border-[#ffeedd] text-xs font-bold text-[#fb8002] uppercase">
                    {svc.badge} &bull; Noida &amp; Delhi NCR
                  </span>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0b0f19] tracking-tight leading-tight">
                    {svc.h1}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {svc.description}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs pt-1">
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 border border-orange-100">
                      <ShieldCheck className="w-4 h-4 text-[#fb8002] shrink-0" />
                      <span className="font-semibold text-slate-800">OTP Verified</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 border border-orange-100">
                      <TrendingUp className="w-4 h-4 text-[#fb8002] shrink-0" />
                      <span className="font-semibold text-slate-800">{svc.avgRoas}</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 border border-orange-100 col-span-2 sm:col-span-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
                      <span className="font-semibold text-slate-800">5.0★ (36 Reviews)</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <StrategyCallForm source={`Service Page - ${svc.shortName}`} />
                </div>
              </div>
            </div>
          </section>

          {/* Overview + Deliverables */}
          <section className="site-section bg-slate-50/70 border-y border-slate-100">
            <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19]">
                  How Brandmingo Delivers Qualified Leads
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {svc.overview}
                </p>
                <div className="space-y-2.5 pt-2">
                  {svc.deliverables.map((d) => (
                    <div key={d} className="flex items-start gap-2.5 bg-white p-3.5 rounded-xl border border-slate-200/80">
                      <CheckCircle2 className="w-4 h-4 text-[#fb8002] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-slate-800">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl bg-white border border-orange-200/80 p-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#fb8002] uppercase mb-1">
                    <IndianRupee className="w-3.5 h-3.5" />
                    <span>Typical Cost Benchmark</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{svc.cplRange}</p>
                </div>

                <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-2.5">
                  <h3 className="text-sm font-bold text-[#0b0f19]">Ideal For</h3>
                  <div className="flex flex-wrap gap-2">
                    {svc.idealFor.map((item) => (
                      <span key={item} className="text-xs font-semibold bg-slate-50 border border-slate-200 px-3 py-1 rounded-full text-slate-700">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {noidaHubs.length > 0 && (
                  <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-2.5">
                    <h3 className="text-sm font-bold text-[#0b0f19]">Top Noida Areas for This Service</h3>
                    <div className="flex flex-wrap gap-2">
                      {noidaHubs.map((hub) => (
                        <Link
                          key={hub.slug}
                          href={`/locations/${hub.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#fb8002] bg-[#fff5ec] border border-[#ffeedd] px-3 py-1 rounded-full hover:underline"
                        >
                          <MapPin className="w-3 h-3" />
                          {hub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Visible FAQs (Matches FAQPage JSON-LD 1:1) */}
          <section className="site-section bg-white">
            <div className="site-container max-w-4xl space-y-6">
              <div className="text-center space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#fb8002]">
                  <HelpCircle className="w-3.5 h-3.5" /> FAQs
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19]">
                  {svc.shortName} FAQs (Noida)
                </h2>
              </div>
              <div className="space-y-3">
                {svc.faqs.map((f, i) => (
                  <div key={i} className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 space-y-1.5">
                    <h3 className="text-sm sm:text-base font-bold text-[#0b0f19]">{f.q}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Other Services */}
          <section className="site-section bg-slate-50/60 border-t border-slate-100">
            <div className="site-container space-y-5">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0b0f19]">
                Other Lead Generation Services in Noida
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {SERVICES.filter((s) => s.slug !== svc.slug).map((other) => (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="flex items-center justify-between gap-2 p-4 rounded-xl bg-white border border-slate-200/80 hover:border-[#fb8002] text-sm font-bold text-slate-800 hover:text-[#fb8002] transition-colors"
                  >
                    <span>{other.h1}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </StrategyModalProvider>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FloatingActions } from "@/components/ui";
import { StrategyModalProvider } from "@/context/StrategyModalContext";
import StrategyCallForm from "@/components/forms/StrategyCallForm";
import {
  TrustedBrands,
  RealCampaigns,
  ClientReviews,
} from "@/components/sections";
import {
  LOCATIONS,
  NOIDA_LOCATIONS,
  NCR_LOCATIONS,
  METRO_LOCATIONS,
  getLocationBySlug,
  getNearbyLocations,
} from "@/data/locations";
import { SERVICES } from "@/data/services";
import {
  MapPin,
  Building2,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Star,
  TrainFront,
  Landmark,
  IndianRupee,
  HelpCircle,
  ArrowRight,
  Target,
  Zap,
  Phone,
} from "lucide-react";

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({
    slug: loc.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const loc = getLocationBySlug(resolvedParams.slug);

  if (!loc) {
    return {
      title: "Location Not Found | Brandmingo",
    };
  }

  // Keep titles tight (<= 60 chars) so Google never truncates in SERPs
  const title =
    loc.metaTitle || `Lead Generation Services in ${loc.name} | Brandmingo`;
  const description = loc.description;
  const canonicalUrl = `https://leadsgenerationservices.in/locations/${loc.slug}`;
  const locLower = loc.name.toLowerCase();

  const otherMeta = {
    "geo.region": loc.regionGroup === "noida" ? "IN-UP" : "IN",
    "geo.placename": loc.name,
  };
  if (loc.lat && loc.lng) {
    otherMeta["geo.position"] = `${loc.lat};${loc.lng}`;
    otherMeta["ICBM"] = `${loc.lat}, ${loc.lng}`;
  }

  return {
    title,
    description,
    keywords: [
      `lead generation services in ${locLower}`,
      `leads generation services in ${locLower}`,
      `lead generation agency in ${locLower}`,
      `lead generation company in ${locLower}`,
      `best lead generation services in ${locLower}`,
      `b2b lead generation ${locLower}`,
      `real estate lead generation ${locLower}`,
      `lead generation services near me`,
      `meta ads agency ${locLower}`,
      `google ads agency ${locLower}`,
      "lead generation services",
      `brandmingo ${locLower}`,
      "brandmingo.com",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: `Brandmingo - Lead Generation Services in ${loc.name}`,
      images: [
        {
          url: "/images/logo/blacktransprint.png",
          width: 1200,
          height: 630,
          alt: `${loc.h1} - Brandmingo`,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/logo/blacktransprint.png"],
    },
    other: otherMeta,
  };
}

export default async function LocationPage({ params }) {
  const resolvedParams = await params;
  const loc = getLocationBySlug(resolvedParams.slug);

  if (!loc) {
    notFound();
  }

  const nearbyLocations = getNearbyLocations(loc);
  const isNoida = loc.regionGroup === "noida";
  const faqsToRender =
    loc.faqs && loc.faqs.length > 0
      ? loc.faqs
      : [
          {
            q: `Which is the best lead generation agency in ${loc.name}?`,
            a: `Brandmingo Media Private Limited (brandmingo.com) delivers OTP-verified B2B & B2C lead generation services in ${loc.name}, rated 5.0/5 on Google across 36 reviews with an average 3.8x ROAS.`,
          },
          {
            q: `What industries does Brandmingo generate leads for in ${loc.name}?`,
            a: `In ${loc.name}, Brandmingo specializes in ${loc.industries.join(", ")} using custom Meta Ads & Google Search funnels.`,
          },
          {
            q: `How quickly can campaigns go live for businesses in ${loc.name}?`,
            a: `Campaigns go live in 3–5 business days after audience profiling, landing page setup, ad creative design, and conversion tracking integration.`,
          },
          {
            q: `How does Brandmingo prevent fake or junk leads in ${loc.name}?`,
            a: `We use multi-step intent qualification forms, OTP phone verification, negative audience/keyword exclusions, and instant CRM/WhatsApp delivery so your team only calls genuine prospects.`,
          },
        ];

  const serviceSchema = {
    "@type": "ProfessionalService",
    "@id": `https://leadsgenerationservices.in/locations/${loc.slug}#service`,
    name: `${loc.h1} by Brandmingo`,
    url: `https://leadsgenerationservices.in/locations/${loc.slug}`,
    sameAs: [
      "https://brandmingo.com/",
      "https://www.linkedin.com/company/brandmingo",
      "https://instagram.com/brandmingo",
    ],
    parentOrganization: {
      "@id": "https://brandmingo.com/#organization",
    },
    image: "https://leadsgenerationservices.in/images/logo/blacktransprint.png",
    telephone: "+91-9990613140",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "8th Floor, ITHUM TOWER, B-806, Block A, Sector 62",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201309",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": loc.type === "state" ? "AdministrativeArea" : loc.type === "city" ? "City" : "Place",
      name: loc.name,
    },
    serviceType: [
      "Lead Generation Services",
      "B2B Lead Generation",
      "Real Estate Lead Generation",
      "Google Ads Management",
      "Meta Ads Lead Generation",
    ],
    description: loc.description,
    hasMap: "https://www.google.com/maps/search/?api=1&query=Brandmingo+Media+Private+Limited+ITHUM+TOWER+B-806+Sector+62+Noida",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "36",
      bestRating: "5",
    },
  };

  if (loc.lat && loc.lng) {
    serviceSchema.geo = {
      "@type": "GeoCoordinates",
      latitude: Number(loc.lat),
      longitude: Number(loc.lng),
    };
    serviceSchema.serviceArea = {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: Number(loc.lat),
        longitude: Number(loc.lng),
      },
      geoRadius: loc.type === "area" ? 10000 : 35000,
    };
  }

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
          {
            "@type": "ListItem",
            position: 3,
            name: loc.name,
            item: `https://leadsgenerationservices.in/locations/${loc.slug}`,
          },
        ],
      },
      serviceSchema,
      {
        "@type": "FAQPage",
        "@id": `https://leadsgenerationservices.in/locations/${loc.slug}#faq`,
        mainEntity: faqsToRender.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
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

      <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#fb8002] selection:text-white">
        <FloatingActions />
        <Navbar />

        <main className="flex-1 flex flex-col w-full">
          {/* ===================================================================
              LOCALIZED HERO SECTION
              =================================================================== */}
          <section className="relative w-full overflow-hidden bg-white pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-12">
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-[420px] sm:w-[580px] lg:w-[720px] h-[420px] sm:h-[580px] lg:h-[720px] rounded-full bg-gradient-to-bl from-[#fb8002]/20 via-[#fa5500]/10 to-transparent blur-3xl pointer-events-none" />

            <div className="site-container relative z-10">
              {/* Breadcrumb Navigation */}
              <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500 font-medium">
                <ol className="flex items-center gap-1.5 flex-wrap">
                  <li>
                    <Link href="/" className="hover:text-[#fb8002] transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>/</li>
                  <li>
                    <Link href="/locations" className="hover:text-[#fb8002] transition-colors">
                      Locations
                    </Link>
                  </li>
                  <li>/</li>
                  <li className="text-[#fb8002] font-semibold">{loc.name}</li>
                </ol>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Column: Localized Copy */}
                <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff5ec] border border-[#ffeedd] text-xs font-bold text-[#fb8002] tracking-wider uppercase shadow-2xs">
                    <MapPin className="w-3.5 h-3.5 text-[#fb8002] shrink-0" />
                    <span>
                      Serving {loc.name} &bull; {loc.state}
                      {loc.pincode ? ` (${loc.pincode})` : ""}
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-bold text-[#0b0f19] tracking-tight leading-[1.14]">
                    {loc.h1} &mdash;{" "}
                    <span className="text-[#fb8002]">Verified Sales Leads</span>
                  </h1>

                  <p className="text-sm sm:text-base lg:text-[16.5px] text-slate-700 leading-relaxed font-normal">
                    {loc.description}
                  </p>

                  {isNoida && (
                    <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#fb8002]" />
                        Noida HQ: ITHUM Tower, B-806, Block A, Sector 62
                      </span>
                      <a href="tel:+919990613140" className="inline-flex items-center gap-1 text-[#fb8002] hover:underline">
                        <Phone className="w-3.5 h-3.5" /> +91 99906 13140
                      </a>
                    </div>
                  )}

                  {/* Local Business Hubs Pill Tags */}
                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Active Business Hubs &amp; Commercial Clusters in {loc.name}:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {loc.hubs.map((hub, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-slate-50 text-slate-700 border border-slate-200/80"
                        >
                          <Building2 className="w-3 h-3 text-[#fb8002]" />
                          {hub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Trust Highlights */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 border border-orange-100">
                      <ShieldCheck className="w-4 h-4 text-[#fb8002] shrink-0" />
                      <span className="font-semibold text-slate-800">OTP Verified Leads</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 border border-orange-100">
                      <TrendingUp className="w-4 h-4 text-[#fb8002] shrink-0" />
                      <span className="font-semibold text-slate-800">3.8x Avg ROAS</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 border border-orange-100 col-span-2 sm:col-span-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
                      <span className="font-semibold text-slate-800">5.0★ (36 Reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Embedded Form Tagged with Area */}
                <div className="lg:col-span-5 w-full">
                  <StrategyCallForm source={`Location Page - ${loc.name}`} />
                </div>
              </div>
            </div>
          </section>

          {/* ===================================================================
              UNIQUE HYPER-LOCAL MARKET OVERVIEW (Prevents Cannibalization)
              =================================================================== */}
          <section className="py-10 sm:py-12 bg-slate-50/70 border-y border-slate-100">
            <div className="site-container space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#fb8002]">
                    Local Market Intelligence &bull; {loc.name}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19] tracking-tight">
                    Why Businesses in {loc.name} Choose Brandmingo
                  </h2>
                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {loc.localOverview ||
                      `Businesses across ${loc.name} partner with Brandmingo (brandmingo.com) to replace unpredictable referrals and stale databases with exclusive, OTP-verified Meta Ads and Google Search funnels. Our team manages creative strategy, landing page CRO, intent qualification, and instant CRM/WhatsApp delivery end-to-end.`}
                  </p>
                  <div className="pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Top Industries We Scale in {loc.name}:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {loc.industries.map((ind) => (
                        <span
                          key={ind}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-white px-3 py-1.5 rounded-full border border-slate-200/80 shadow-2xs"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#fb8002]" />
                          {ind}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Info Cards: Landmarks, Metro, CPL Benchmark */}
                <div className="lg:col-span-5 grid grid-cols-1 gap-3">
                  {loc.costRange && (
                    <div className="rounded-2xl bg-white border border-orange-200/80 p-4 shadow-2xs">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#fb8002] uppercase tracking-wider mb-1">
                        <IndianRupee className="w-3.5 h-3.5" />
                        <span>Estimated Lead Cost in {loc.name}</span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-800">
                        {loc.costRange}
                      </p>
                    </div>
                  )}

                  {loc.landmarks && loc.landmarks.length > 0 && (
                    <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-2xs">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        <Landmark className="w-3.5 h-3.5 text-[#fb8002]" />
                        <span>Key Landmarks Covered</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {loc.landmarks.join(" • ")}
                      </p>
                    </div>
                  )}

                  {loc.metroStations && loc.metroStations.length > 0 && (
                    <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-2xs">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        <TrainFront className="w-3.5 h-3.5 text-[#fb8002]" />
                        <span>Nearby Metro &amp; Transit</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {loc.metroStations.join(" • ")}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Nearby Areas Internal Silo Links */}
              {nearbyLocations.length > 0 && (
                <div className="pt-4 border-t border-slate-200/70 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 mr-1">
                    Nearby Areas:
                  </span>
                  {nearbyLocations.map((near) => (
                    <Link
                      key={near.slug}
                      href={`/locations/${near.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-[#fb8002] bg-white border border-slate-200/80 hover:border-[#fb8002] px-3 py-1 rounded-full transition-colors"
                    >
                      <span>{near.name}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ===================================================================
              LOCALIZED 3-STAGE LEAD VERIFICATION (Unique City Heading!)
              =================================================================== */}
          <section className="site-section bg-white border-b border-slate-100">
            <div className="site-container space-y-6">
              <div className="max-w-3xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#fb8002]">
                  Zero Junk Guarantee &bull; {loc.name}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19] tracking-tight">
                  Our 3-Stage Lead Verification System for {loc.name}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Unlike shared directory resellers in {loc.name}, every campaign built by{" "}
                  <a
                    href="https://brandmingo.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#fb8002] hover:underline"
                  >
                    Brandmingo
                  </a>{" "}
                  filters out spam before your sales team picks up the phone.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    icon: Target,
                    step: "01",
                    title: `Hyper-Local ${loc.name} Targeting`,
                    desc: `Pin-code & radius-locked Meta and Google Search campaigns built specifically around ${loc.hubs.slice(0, 3).join(", ")}.`,
                  },
                  {
                    icon: ShieldCheck,
                    step: "02",
                    title: "Intent Forms & OTP Validation",
                    desc: `Multi-step qualification questions (budget, service need, timeline) paired with phone/OTP verification to eliminate bots and fake clicks.`,
                  },
                  {
                    icon: Zap,
                    step: "03",
                    title: "Instant WhatsApp & CRM Delivery",
                    desc: `100% exclusive inquiries land on your ${loc.name} sales rep's phone in under 60 seconds with automated follow-up tracking.`,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-[#fff5ec] border border-[#ffeedd] text-[#fb8002] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-black text-[#fb8002]">{item.step}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#0b0f19]">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ===================================================================
              LOCALIZED SERVICES AVAILABLE IN {loc.name}
              =================================================================== */}
          <section className="site-section bg-slate-50/60 border-b border-slate-100">
            <div className="site-container space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#fb8002]">
                    Specialized Funnels
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19] tracking-tight">
                    Lead Generation Services We Offer in {loc.name}
                  </h2>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#fb8002] hover:underline shrink-0"
                >
                  All Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#fb8002] p-5 shadow-2xs hover:shadow-md transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#fb8002] bg-[#fff5ec] px-2.5 py-0.5 rounded-full">
                        {svc.badge}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-700">
                        {svc.avgRoas}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0b0f19] group-hover:text-[#fb8002] transition-colors">
                      {svc.shortName} in {loc.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {svc.description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#fb8002] pt-1">
                      Explore Funnel <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Shared Proof Sections (Trusted Brands, Live Dashboards, Google Reviews) */}
          <TrustedBrands />
          <RealCampaigns />
          <ClientReviews />

          {/* ===================================================================
              VISIBLE LOCAL FAQ SECTION (Matches FAQPage JSON-LD 1:1!)
              =================================================================== */}
          <section id="local-faq" className="site-section bg-white border-t border-slate-100">
            <div className="site-container max-w-4xl">
              <div className="text-center space-y-2 mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fff5ec] border border-[#ffeedd] text-xs font-bold text-[#fb8002] uppercase">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{loc.name} FAQs</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19] tracking-tight">
                  Frequently Asked Questions About Lead Generation in {loc.name}
                </h2>
              </div>

              <div className="space-y-3">
                {faqsToRender.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-5 space-y-2"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-[#0b0f19]">
                      {item.q}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===================================================================
              NOIDA, NCR & PAN-INDIA INTERLINKING DIRECTORY SECTION
              =================================================================== */}
          <section id="service-areas" className="site-section bg-slate-50/60 border-t border-slate-100">
            <div className="site-container space-y-8">
              <div className="max-w-3xl mx-auto text-center space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#fb8002]">
                  All Noida Local Areas &amp; Pan-India Network
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Explore Lead Generation Services Across Noida &amp; India
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Headquartered in Noida Sector 62 (ITHUM Tower) &bull; Serving Delhi NCR and major cities nationwide.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                {NOIDA_LOCATIONS.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/locations/${item.slug}`}
                    className={`p-3 rounded-xl border text-center transition-all text-xs font-semibold ${
                      item.slug === loc.slug
                        ? "bg-[#fb8002] text-white border-[#fb8002] shadow-sm shadow-orange-500/20"
                        : "bg-white text-slate-700 border-slate-200/80 hover:border-[#fb8002] hover:text-[#fb8002] hover:shadow-xs"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{item.name}</span>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {[...NCR_LOCATIONS, ...METRO_LOCATIONS.slice(0, 10)].map((item) => (
                  <Link
                    key={item.slug}
                    href={`/locations/${item.slug}`}
                    className={`px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors ${
                      item.slug === loc.slug
                        ? "bg-[#fb8002] text-white border-[#fb8002]"
                        : "bg-white text-slate-700 border-slate-200/80 hover:border-[#fb8002] hover:text-[#fb8002]"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold">
                <Link
                  href="/lead-generation-services-near-me"
                  className="inline-flex items-center gap-1.5 text-[#fb8002] hover:underline"
                >
                  <span>Lead Generation Services Near Me</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#fb8002] hover:underline"
                >
                  <span>View All Locations ({LOCATIONS.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </StrategyModalProvider>
  );
}

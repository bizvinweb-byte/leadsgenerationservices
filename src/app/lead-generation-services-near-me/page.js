import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FloatingActions } from "@/components/ui";
import { StrategyModalProvider } from "@/context/StrategyModalContext";
import StrategyCallForm from "@/components/forms/StrategyCallForm";
import {
  NOIDA_LOCATIONS,
  NCR_LOCATIONS,
  METRO_LOCATIONS,
  STATE_LOCATIONS,
} from "@/data/locations";
import { SERVICES } from "@/data/services";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  TrendingUp,
  Star,
  ArrowRight,
  CheckCircle2,
  Building2,
  Navigation,
  HelpCircle,
} from "lucide-react";

export const metadata = {
  title: "Lead Generation Services Near Me | Brandmingo Noida HQ",
  description:
    "Searching for leads generation services near by me? Brandmingo (brandmingo.com) serves Noida Sector 62, Greater Noida, Delhi, Ghaziabad, Gurgaon, Faridabad & pan-India with OTP-verified leads.",
  keywords: [
    "leads generation services near by me",
    "lead generation services near me",
    "lead generation agency near me",
    "lead generation company near me",
    "best lead generation services near me",
    "lead generation services in noida sector 62",
    "lead generation services in noida",
    "brandmingo near me",
    "brandmingo noida",
  ],
  alternates: {
    canonical: "https://leadsgenerationservices.in/lead-generation-services-near-me",
  },
  openGraph: {
    title: "Lead Generation Services Near Me | Brandmingo Noida HQ",
    description:
      "Local OTP-verified B2B, real estate & healthcare lead generation agency near you in Noida Sector 62, Delhi NCR & across India.",
    url: "https://leadsgenerationservices.in/lead-generation-services-near-me",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/logo/blacktransprint.png",
        width: 1200,
        height: 630,
        alt: "Brandmingo Lead Generation Services Near Me",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead Generation Services Near Me | Brandmingo Noida HQ",
    description:
      "Find Brandmingo's verified lead generation services near you in Noida, Delhi NCR & India.",
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Noida Sector 62",
    "geo.position": "28.6280;77.3649",
    ICBM: "28.6280, 77.3649",
  },
};

const FAQS = [
  {
    q: "Which is the best lead generation agency near me in Noida & Delhi NCR?",
    a: "Brandmingo Media Private Limited (brandmingo.com), headquartered at 8th Floor, ITHUM TOWER, B-806, Block A, Sector 62, Noida (near Noida Electronic City Metro), is rated 5.0/5 across 36 Google reviews and delivers OTP-verified B2B, SaaS, Real Estate, Education & Clinic leads across Delhi NCR and India.",
  },
  {
    q: "Can I visit your office for a face-to-face lead generation consultation?",
    a: "Yes. Walk-in and scheduled consultations are available Monday to Saturday, 09:30 AM – 07:00 PM at ITHUM Tower, Block A, Sector 62, Noida — 5–15 minutes from Sector 63, Indirapuram, Sector 58, and NH-24.",
  },
  {
    q: "Do you serve businesses outside Noida if I search for lead generation services near me?",
    a: "Yes. Beyond every Noida sector, our team runs dedicated local campaigns for Delhi, Ghaziabad, Gurgaon, Faridabad, Greater Noida, and 20+ major Indian cities including Mumbai, Bangalore, Hyderabad, Pune, Ahmedabad, Jaipur, Chennai, and Kolkata.",
  },
  {
    q: "How does Brandmingo verify leads so my team doesn't waste time on fake calls?",
    a: "Every campaign uses our 3-stage framework: (1) Price-anchored, intent-filtering landing pages, (2) Phone/OTP verification to block wrong numbers and bots, and (3) Direct WhatsApp & CRM sync with offline conversion feedback.",
  },
];

export default function NearMePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://leadsgenerationservices.in" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Lead Generation Services Near Me",
            item: "https://leadsgenerationservices.in/lead-generation-services-near-me",
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://leadsgenerationservices.in/#service",
        name: "Brandmingo - Lead Generation Services Near Me",
        url: "https://leadsgenerationservices.in/lead-generation-services-near-me",
        sameAs: ["https://brandmingo.com/"],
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
        geo: {
          "@type": "GeoCoordinates",
          latitude: 28.628,
          longitude: 77.3649,
        },
        serviceArea: {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: 28.628,
            longitude: 77.3649,
          },
          geoRadius: 50000,
        },
        hasMap: "https://www.google.com/maps/search/?api=1&query=Brandmingo+Media+Private+Limited+ITHUM+TOWER+B-806+Sector+62+Noida",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "19:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "36",
          bestRating: "5",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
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
      <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#fb8002] selection:text-white">
        <FloatingActions />
        <Navbar />

        <main className="flex-1 w-full">
          {/* Hero Section */}
          <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-12 overflow-hidden border-b border-slate-100">
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-[480px] h-[480px] rounded-full bg-gradient-to-bl from-[#fb8002]/18 via-[#fa5500]/8 to-transparent blur-3xl pointer-events-none" />

            <div className="site-container relative z-10">
              <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500 font-medium">
                <ol className="flex items-center gap-1.5 flex-wrap">
                  <li><Link href="/" className="hover:text-[#fb8002]">Home</Link></li>
                  <li>/</li>
                  <li className="text-[#fb8002] font-semibold">Lead Generation Services Near Me</li>
                </ol>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff5ec] border border-[#ffeedd] text-xs font-bold text-[#fb8002] uppercase">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Closest Verified Lead Generation Agency &bull; Sector 62, Noida</span>
                  </span>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0b0f19] tracking-tight leading-tight">
                    Lead Generation Services{" "}
                    <span className="text-[#fb8002]">Near Me</span> &mdash; Brandmingo
                  </h1>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Looking for reliable <strong>leads generation services near by me</strong>?{" "}
                    <strong>Brandmingo Media Private Limited</strong> (
                    <a
                      href="https://brandmingo.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#fb8002] font-semibold hover:underline"
                    >
                      brandmingo.com
                    </a>
                    ) operates from <strong>ITHUM Tower, Block A, Sector 62, Noida</strong> and delivers OTP-verified B2B, Real Estate, Healthcare &amp; Education leads across every Noida sector, Greater Noida, Delhi, Ghaziabad, Gurgaon, Faridabad, and pan-India.
                  </p>

                  {/* Office NAP Strip */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2 text-xs sm:text-sm">
                    <div className="flex items-start gap-2 text-slate-800">
                      <MapPin className="w-4 h-4 text-[#fb8002] shrink-0 mt-0.5" />
                      <span>
                        <strong>Noida HQ:</strong> 8th Floor, ITHUM TOWER, B-806, Block A, Sector 62, Noida, UP 201309 (near Noida Electronic City Metro)
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-slate-700">
                      <a href="tel:+919990613140" className="inline-flex items-center gap-1.5 font-bold text-[#fb8002] hover:underline">
                        <Phone className="w-3.5 h-3.5" /> +91 99906 13140
                      </a>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#fb8002]" /> Mon–Sat: 09:30 AM – 07:00 PM
                      </span>
                    </div>
                  </div>

                  {/* Trust Pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50/50 border border-orange-100">
                      <ShieldCheck className="w-4 h-4 text-[#fb8002] shrink-0" />
                      <span className="font-semibold text-slate-800">100% OTP Verified</span>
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

                <div className="lg:col-span-5">
                  <StrategyCallForm source="Near Me Landing Page" />
                </div>
              </div>
            </div>
          </section>

          {/* Local Distance From Noida HQ Table (Great for AI Overviews & Local Search) */}
          <section className="site-section bg-slate-50/70 border-b border-slate-100">
            <div className="site-container max-w-5xl space-y-5">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#fb8002]">
                  Nearby Coverage &amp; Travel Time
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19]">
                  How Close Is Brandmingo Sector 62 HQ to Your Area?
                </h2>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-800">
                    <tr>
                      <th className="px-4 py-3 font-bold">Area / City</th>
                      <th className="px-4 py-3 font-bold">Approx. Time from HQ</th>
                      <th className="px-4 py-3 font-bold">Top Focus Industries</th>
                      <th className="px-4 py-3 font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { name: "Noida Sector 62", slug: "noida-sector-62", time: "Same Building (ITHUM Tower)", focus: "B2B IT, SaaS & MBA Institutes" },
                      { name: "Noida Sector 63", slug: "noida-sector-63", time: "5–8 mins", focus: "Manufacturing, MSME & Exporters" },
                      { name: "Indirapuram / Ghaziabad", slug: "ghaziabad", time: "10–15 mins", focus: "Real Estate, Interiors & Clinics" },
                      { name: "Noida Sector 18", slug: "noida-sector-18", time: "15–20 mins", focus: "Retail, Clinics & Luxury Brands" },
                      { name: "East / South Delhi", slug: "delhi", time: "20–30 mins", focus: "B2B, Clinics, D2C & Real Estate" },
                      { name: "Noida Expressway & Sec 150", slug: "noida-expressway", time: "25–35 mins", focus: "Luxury Property & IT Parks" },
                      { name: "Greater Noida & West", slug: "greater-noida-west", time: "20–30 mins", focus: "Housing, Schools & Interiors" },
                      { name: "Gurgaon / Faridabad", slug: "gurgaon", time: "45–60 mins (Remote + On-site)", focus: "SaaS, Auto & Corporate Leads" },
                    ].map((row) => (
                      <tr key={row.slug} className="hover:bg-orange-50/30 transition-colors">
                        <td className="px-4 py-3 font-bold text-slate-900 whitespace-nowrap">{row.name}</td>
                        <td className="px-4 py-3 text-slate-600">{row.time}</td>
                        <td className="px-4 py-3 text-slate-600">{row.focus}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <Link
                            href={`/locations/${row.slug}`}
                            className="inline-flex items-center gap-1 font-bold text-[#fb8002] hover:underline"
                          >
                            View Page <ArrowRight className="w-3 h-3" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Services Grid */}
          <section className="site-section bg-white">
            <div className="site-container space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#fb8002]">
                  Industry Funnels
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19]">
                  Specialized Lead Generation Services Available Near You
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="group rounded-2xl border border-slate-200/80 hover:border-[#fb8002] p-5 bg-white hover:shadow-md transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#fb8002] bg-[#fff5ec] px-2.5 py-0.5 rounded-full">
                        {svc.badge}
                      </span>
                      <span className="font-bold text-emerald-700">{svc.avgRoas}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#0b0f19] group-hover:text-[#fb8002] transition-colors">
                      {svc.h1}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{svc.description}</p>
                    <div className="pt-1 inline-flex items-center gap-1 text-xs font-bold text-[#fb8002]">
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Complete Area Directory */}
          <section className="site-section bg-slate-50/70 border-y border-slate-100">
            <div className="site-container space-y-8">
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0b0f19]">
                  All Noida Sectors &amp; Expressways ({NOIDA_LOCATIONS.length})
                </h2>
                <div className="flex flex-wrap gap-2">
                  {NOIDA_LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 hover:border-[#fb8002] hover:text-[#fb8002] transition-colors"
                    >
                      <MapPin className="w-3 h-3 text-[#fb8002]" />
                      {loc.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0b0f19]">
                  Delhi NCR &amp; Pan-India Cities ({NCR_LOCATIONS.length + METRO_LOCATIONS.length})
                </h2>
                <div className="flex flex-wrap gap-2">
                  {[...NCR_LOCATIONS, ...METRO_LOCATIONS].map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 hover:border-[#fb8002] hover:text-[#fb8002] transition-colors"
                    >
                      <Building2 className="w-3 h-3 text-[#fb8002]" />
                      {loc.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0b0f19]">
                  States We Serve ({STATE_LOCATIONS.length})
                </h2>
                <div className="flex flex-wrap gap-2">
                  {STATE_LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 hover:border-[#fb8002] hover:text-[#fb8002] transition-colors"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#fb8002]" />
                      {loc.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="site-section bg-white">
            <div className="site-container max-w-4xl space-y-5">
              <div className="text-center space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#fb8002]">
                  <HelpCircle className="w-3.5 h-3.5" /> Near Me FAQs
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f19]">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-3">
                {FAQS.map((f, i) => (
                  <div key={i} className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 space-y-1.5">
                    <h3 className="text-sm sm:text-base font-bold text-[#0b0f19]">{f.q}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{f.a}</p>
                  </div>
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

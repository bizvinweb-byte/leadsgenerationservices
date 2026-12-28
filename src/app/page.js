import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FloatingActions } from "@/components/ui";
import { StrategyModalProvider } from "@/context/StrategyModalContext";
import {
  Hero,
  TrustedBrands,
  Opportunity,
  CaseStudy,
  RealCampaigns,
  WhySqroot,
  OurServices,
  PerformanceMarketing,
  NoidaHubs,
  OurProcess,
  SearchingForUs,
  ClientReviews,
  FAQSection,
  GetStarted,
} from "@/components/sections";
import { NOIDA_LOCATIONS } from "@/data/locations";

export default function Home() {
  // Homepage-only ProfessionalService, FAQPage & BreadcrumbList Schema
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://leadsgenerationservices.in/#service",
        name: "Lead Generation Services in Noida by Brandmingo",
        alternateName: [
          "Brandmingo Media Private Limited",
          "Leads Generation Services in Noida Sector 62",
          "Lead Generation Agency Near Me - Brandmingo Noida",
        ],
        url: "https://leadsgenerationservices.in",
        sameAs: [
          "https://brandmingo.com/",
          "https://www.linkedin.com/company/brandmingo",
          "https://instagram.com/brandmingo",
          "https://www.facebook.com/brandmingo",
          "https://x.com/brandmingo",
        ],
        hasMap: "https://www.google.com/maps/search/?api=1&query=Brandmingo+Media+Private+Limited+ITHUM+TOWER+B-806+Sector+62+Noida",
        parentOrganization: {
          "@id": "https://brandmingo.com/#organization",
        },
        image: "https://leadsgenerationservices.in/images/logo/blacktransprint.png",
        telephone: "+91-9990613140",
        priceRange: "$$",
        serviceArea: {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: 28.628,
            longitude: 77.3649,
          },
          geoRadius: 50000,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "36",
          bestRating: "5",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "19:00",
          },
        ],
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
          latitude: "28.6280",
          longitude: "77.3649",
        },
        areaServed: [
          ...NOIDA_LOCATIONS.map((loc) => ({
            "@type": loc.type === "city" ? "City" : "Place",
            name: loc.name,
          })),
          { "@type": "AdministrativeArea", name: "Delhi NCR" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "Lead Generation Services",
          "Leads Generation Services in Noida",
          "Lead Generation Services in Noida Sector 62",
          "Lead Generation Services Near Me",
          "B2B Lead Generation",
          "Real Estate Lead Generation",
          "Meta Ads Funnel Optimization",
          "Google Ads Lead Generation",
          "Performance Marketing",
          "OTP Verified Lead Funnels",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Lead Generation Services Noida",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "B2B Lead Generation Services Noida",
                description:
                  "High-intent B2B sales leads for Noida & Delhi NCR companies via LinkedIn, Google Ads & ABM funnels.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Real Estate & High-Ticket Lead Generation Noida",
                description:
                  "Pre-qualified property buyers and investors leads for Noida & Expressway real estate developers.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Meta & Google Ads Funnel Optimization",
                description:
                  "Data-driven paid media campaigns optimized for lowest cost per qualified lead in Noida & pan-India.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Education & Study Abroad Student Enquiries",
                description:
                  "Scalable student recruitment funnels for MBBS, B.Tech & Overseas Counselling admissions.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "E-Commerce & D2C Revenue Scaling",
                description: "High ROAS paid customer acquisition funnels for consumer brands.",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://leadsgenerationservices.in/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Why is Brandmingo considered the best lead generation company in Noida?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Brandmingo is recognized as the leading lead generation agency in Noida and Delhi NCR because we never sell stale or recycled databases. Instead, we engineer custom, high-converting Meta Ads and Google Ads funnels with multi-step qualification, OTP verification, and custom CRM integration, ensuring your sales team only speaks with genuine, high-intent decision-makers.",
            },
          },
          {
            "@type": "Question",
            name: "How do you generate verified leads for real estate developers in Noida & Greater Noida?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our real estate lead generation campaigns in Noida, Noida Expressway, Sector 150, and Greater Noida West use hyper-local geo-targeting, luxury lifestyle affinity audiences, and micro-budget filters, capturing verified site-visit inquiries from HNIs and prospective home-buyers.",
            },
          },
          {
            "@type": "Question",
            name: "What is the typical lead generation cost in Noida and Delhi NCR?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "In Noida and Delhi NCR, high-intent B2B and SaaS leads typically range from ₹250 to ₹650 per qualified inquiry, Real Estate investor leads range from ₹180 to ₹500, and consumer/education leads range from ₹40 to ₹120.",
            },
          },
          {
            "@type": "Question",
            name: "How do you filter out fake, duplicate, or low-intent leads?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We deploy a robust 3-stage lead qualification framework: (1) Interactive multi-step survey funnels asking critical intent questions, (2) Phone number validation and OTP verification, and (3) Negative audience exclusions and algorithmic pixel optimization.",
            },
          },
          {
            "@type": "Question",
            name: "Can Brandmingo help startups and SMEs in Noida Sector 62 with affordable lead generation?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes! We offer agile, results-oriented lead generation packages specifically structured for startups, consulting firms, and SMEs in Noida Sector 62, Sector 63, and across Delhi NCR with complete end-to-end service and transparent reporting.",
            },
          },
          {
            "@type": "Question",
            name: "How quickly can our lead generation campaigns go live in Noida?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our onboarding sprint takes only 3 to 5 business days, including competitor research, landing page construction, ad creative design, and tracking pixel integration. Qualified leads begin arriving within 24 to 48 hours of launch.",
            },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://leadsgenerationservices.in/#breadcrumbs",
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
            name: "Lead Generation Services in Noida",
            item: "https://leadsgenerationservices.in/#services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Noida Service Areas",
            item: "https://leadsgenerationservices.in/locations",
          },
        ],
      },
    ],
  };

  return (
    <StrategyModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#fb8002] selection:text-white">
        <FloatingActions />
        <Navbar />

        <main className="flex-1 flex flex-col w-full">
          <Hero />
          <TrustedBrands />
          <Opportunity />
          <CaseStudy />
          <RealCampaigns />
          <WhySqroot />
          <OurServices />
          <PerformanceMarketing />
          <NoidaHubs />
          <OurProcess />
          <SearchingForUs />
          <ClientReviews />
          <FAQSection />
          <GetStarted />
        </main>

        <Footer />
      </div>
    </StrategyModalProvider>
  );
}

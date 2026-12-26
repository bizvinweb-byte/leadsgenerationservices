import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Lead Generation Services in Noida | 3x Verified B2B & Real Estate Leads - Brandmingo",
    template: "%s",
  },
  description:
    "Get OTP-verified, high-intent B2B, SaaS & real estate leads in Noida with Meta & Google Ads funnels by Brandmingo. 120+ brands scaled at 3.8x avg ROAS. Book your free strategy call!",
  keywords: [
    "lead generation services in Noida",
    "leads generation services in Noida",
    "lead generation services",
    "lead generation company in Noida",
    "best lead generation company in Noida for real estate",
    "B2B lead generation companies in Noida Sector 62",
    "digital marketing lead generation Noida",
    "real estate lead generation Noida",
    "performance marketing agency Noida",
    "lead generation services Noida Sector 63",
    "lead generation services Noida Expressway",
    "lead generation services Greater Noida",
    "lead generation services in Delhi NCR",
    "B2B lead generation services India",
    "lead generation agency India",
    "Facebook ads lead generation India",
    "Google ads lead generation services",
    "affordable lead generation services",
    "qualified leads for business",
    "lead generation cost in India",
    "best lead generation service in noida",
    "brandmingo noida",
    "brandmingo lead generation",
  ],
  authors: [{ name: "Brandmingo Media Private Limited", url: "https://brandmingo.com" }],
  creator: "Brandmingo",
  publisher: "Brandmingo",
  metadataBase: new URL("https://leadsgenerationservices.in"),
  alternates: {
    canonical: "https://leadsgenerationservices.in",
    languages: {
      "en-IN": "https://leadsgenerationservices.in",
    },
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  icons: {
    icon: [{ url: "/favicon.png", sizes: "any", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: [{ url: "/favicon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://leadsgenerationservices.in",
    siteName: "Lead Generation Services in Noida | Brandmingo",
    title: "Lead Generation Services in Noida | 3x Verified B2B & Real Estate Leads - Brandmingo",
    description:
      "Get OTP-verified, high-intent B2B, SaaS & real estate leads in Noida with Meta & Google Ads funnels by Brandmingo. 120+ brands scaled at 3.8x avg ROAS.",
    images: [
      {
        url: "/images/logo/blacktransprint.png",
        width: 1200,
        height: 630,
        alt: "Brandmingo - Lead Generation Services in Noida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead Generation Services in Noida | 3x Verified Leads - Brandmingo",
    description:
      "Get OTP-verified, high-intent B2B & real estate leads in Noida with Meta & Google Ads funnels by Brandmingo. Book your free strategy call!",
    images: ["/images/logo/blacktransprint.png"],
  },
  category: "Business & Marketing",
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Noida",
    "geo.position": "28.6280;77.3649",
    ICBM: "28.6280, 77.3649",
  },
};

export default function RootLayout({ children }) {
  // Global Organization + WebSite schema only (prevents duplicate FAQPage/BreadcrumbList on subpages!)
  const globalJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://brandmingo.com/#organization",
        name: "Brandmingo",
        legalName: "Brandmingo Media Private Limited",
        url: "https://brandmingo.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "8th Floor, ITHUM TOWER, B-806, Block A, Sector 62",
          addressLocality: "Noida",
          addressRegion: "Uttar Pradesh",
          postalCode: "201309",
          addressCountry: "IN",
        },
        logo: {
          "@type": "ImageObject",
          url: "https://leadsgenerationservices.in/images/logo/blacktransprint.png",
        },
        sameAs: [
          "https://www.linkedin.com/company/brandmingo",
          "https://instagram.com/brandmingo",
          "https://www.facebook.com/brandmingo",
          "https://x.com/brandmingo",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9990613140",
          contactType: "sales",
          areaServed: ["IN", "US", "AE", "GB"],
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://leadsgenerationservices.in/#website",
        url: "https://leadsgenerationservices.in",
        name: "Lead Generation Services in Noida | Brandmingo",
        publisher: {
          "@id": "https://brandmingo.com/#organization",
        },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html lang="en-IN" className={`${poppins.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-white text-slate-900 antialiased selection:bg-[#fb8002] selection:text-white">
        {children}
      </body>
    </html>
  );
}

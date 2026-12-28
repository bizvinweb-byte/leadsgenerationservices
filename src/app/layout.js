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
    default: "Lead Generation Services in Noida | Brandmingo (Sector 62)",
    template: "%s",
  },
  description:
    "Top-rated leads generation services in Noida Sector 62 & near you by Brandmingo (brandmingo.com). Get OTP-verified B2B & real estate leads. Book a free call!",
  keywords: [
    "lead generation services in Noida",
    "leads generation services in Noida",
    "leads generation services",
    "lead generation services",
    "leads generation services near by me",
    "lead generation services near me",
    "lead generation agency near me",
    "leads generation services in noida sector 62",
    "lead generation services in noida sector 62",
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
    "lead generation services in Gurgaon",
    "lead generation services in Delhi",
    "lead generation services in Ghaziabad",
    "lead generation services in Faridabad",
    "B2B lead generation services India",
    "lead generation agency India",
    "Facebook ads lead generation India",
    "Google ads lead generation services",
    "affordable lead generation services",
    "qualified leads for business",
    "lead generation cost in India",
    "best lead generation service in noida",
    "brandmingo",
    "brandmingo.com",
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
    siteName: "Brandmingo - Lead Generation Services in Noida",
    title: "Lead Generation Services in Noida | Brandmingo (Sector 62)",
    description:
      "Verified B2B, SaaS & real estate lead generation services in Noida Sector 62 & across India by Brandmingo (brandmingo.com). 120+ brands scaled at 3.8x avg ROAS.",
    images: [
      {
        url: "/images/logo/blacktransprint.png",
        width: 1200,
        height: 630,
        alt: "Brandmingo - Lead Generation Services in Noida Sector 62",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lead Generation Services in Noida | Brandmingo (Sector 62)",
    description:
      "OTP-verified B2B, SaaS & real estate leads in Noida Sector 62 & near you by Brandmingo. Book a free strategy call!",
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
  // Global Organization + WebSite schema linked directly to brandmingo.com
  const globalJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://brandmingo.com/#organization",
        name: "Brandmingo",
        alternateName: ["Brandmingo Media", "Brandmingo Lead Generation Services"],
        legalName: "Brandmingo Media Private Limited",
        url: "https://brandmingo.com",
        mainEntityOfPage: "https://leadsgenerationservices.in",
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
        logo: {
          "@type": "ImageObject",
          url: "https://leadsgenerationservices.in/images/logo/blacktransprint.png",
        },
        sameAs: [
          "https://brandmingo.com/",
          "https://leadsgenerationservices.in/",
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
        name: "Brandmingo - Lead Generation Services in Noida & India",
        alternateName: "Leads Generation Services by Brandmingo",
        publisher: {
          "@id": "https://brandmingo.com/#organization",
        },
        about: {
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

"use client";

import { CheckCircle2 } from "lucide-react";

export default function OurServices() {
  const services = [
    {
      id: "01",
      title: "B2B Lead Generation Services in Noida",
      description:
        "As the premier B2B lead generation company in Noida Sector 62 & 63, we target founders, CXOs, and corporate decision-makers. We build precision LinkedIn, Google Ads, and account-based marketing (ABM) funnels tailored for complex sales cycles.",
      checklistHeading: "Our Noida B2B Lead Gen Solutions Include:",
      items: [
        "Executive & Decision-Maker Audience Targeting",
        "Multi-Step Qualifying Funnels with OTP Validation",
        "Direct CRM, Slack & WhatsApp Instant Lead Sync",
        "Account-Based Marketing (ABM) for Sector 62/63 Tech Firms",
        "Lowest Cost-Per-Qualified-Lead (CPQL) Bidding",
        "Zero-Spam & Verified Business Email Extraction",
        "Automated Lead Scoring & Sales Calendar Booking",
        "Dedicated Growth Strategist & Pipeline Optimization",
      ],
    },
    {
      id: "02",
      title: "Real Estate Lead Generation in Noida",
      description:
        "Dominating real estate client acquisition along Noida Expressway, Sector 150, and Greater Noida West. We capture verified site-visit inquiries from HNIs and genuine home investors ready to close property deals.",
      checklistHeading: "Our Real Estate Lead Gen Systems Include:",
      items: [
        "Hyper-Local Geofencing (Noida Expressway, Sector 150 & 132)",
        "HNI & Luxury Property Buyer Affinity Targeting",
        "Site-Visit Booking Funnels with Micro-Budget Filters",
        "Commercial Office & Retail Space Investor Inquiries",
        "Automated WhatsApp & SMS Reminder Sequences",
        "Real-Time Sales Team Notification & Call Routing",
        "Ad Creative Testing for 2BHK/3BHK/Luxury Villas",
        "Negative Audience Exclusions to Eliminate Window Shoppers",
      ],
    },
    {
      id: "03",
      title: "Paid Media Lead Gen Funnels (Meta & Google)",
      description:
        "Our high-velocity lead generation services in Noida engineer high-converting Meta Ads (Facebook & Instagram) and Google Search campaigns that turn clicks into verified, sales-ready leads at scalable unit economics.",
      checklistHeading: "Full-Funnel Ad Campaign Management:",
      items: [
        "High-Converting Landing Page Design & CRO Optimization",
        "Google Search & Intent-Driven Keyword Funnels",
        "Meta Advantage+ Audience & Retargeting Pipelines",
        "Conversion API (CAPI) & Server-Side Pixel Tracking",
        "Scroll-Stopping Ad Creatives, UGC Videos & Ad Copy",
        "Live ROAS & Real-Time Cost Per Lead (CPL) Dashboards",
        "Weekly Creative Refresh & Dynamic A/B Testing",
        "End-to-End Onboarding Sprint in Just 3–5 Business Days",
      ],
    },
  ];

  return (
    <section
      id="services"
      aria-label="Lead Generation Services in Noida We Offer"
      className="site-section relative w-full bg-white overflow-hidden"
    >
      {/* Background Soft Ambient Light for Depth */}
      <div className="absolute top-1/4 -right-24 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-gradient-to-bl from-[#fb8002]/8 via-[#fa5500]/4 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-24 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-gradient-to-tr from-[#fb8002]/8 via-[#fa5500]/4 to-transparent blur-3xl pointer-events-none" />

      <div className="site-container relative z-10">
        {/* ===================================================================
            HEADER: Tag Badge, Headline & Editorial Subtitle
            =================================================================== */}
        <div className="max-w-3xl mx-auto text-center space-y-2.5 mb-8 sm:mb-10 lg:mb-12">
          {/* Tag Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff5ec] border border-[#ffeedd] text-xs font-bold text-[#fb8002] tracking-wider uppercase shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#fb8002] animate-pulse" />
            <span>OUR CORE SERVICES</span>
          </div>

          {/* Heading matching Reference UI */}
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0b0f19] tracking-tight leading-tight">
            <span className="text-[#fb8002]">Lead Generation Services in Noida</span> We Offer
          </h2>

          <p className="text-slate-500 text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed">
            As Noida&apos;s leading performance marketing and lead generation agency, we build multi-channel acquisition funnels tailored to your exact industry &mdash; delivering verified buyers, not empty clicks.
          </p>
        </div>

        {/* ===================================================================
            SERVICE CARDS (01, 02, 03 - Compact Split Layout with Soft Hairline Divider)
            =================================================================== */}
        <div className="space-y-4 sm:space-y-5 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.id}
              className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.03)] hover:shadow-lg hover:border-[#fb8002]/35 transition-all duration-300 p-5 sm:p-7 lg:p-8 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Column: Number Badge, Title, Description */}
                <div className="lg:col-span-5 space-y-2.5 text-left">
                  {/* Number Badge */}
                  <div className="inline-flex items-center justify-center w-11 h-9.5 rounded-xl bg-[#fff5ec] border border-[#ffeedd] text-[#fb8002] font-black text-base tracking-wide shadow-2xs">
                    {service.id}
                  </div>

                  <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#0b0f19] tracking-tight pt-0.5 leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Right Column: Checklist Header & Items with Soft Light Grey Hairline Divider */}
                <div className="lg:col-span-7 lg:border-l lg:border-slate-200/60 lg:pl-8 xl:pl-10 space-y-3 text-left">
                  <h4 className="text-xs sm:text-sm font-bold text-[#0b0f19] tracking-tight">
                    {service.checklistHeading}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-2.5">
                    {service.items.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#fb8002] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-[13px] font-medium text-slate-800 leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { StrategyModalProvider } from "@/context/StrategyModalContext";
import { ArrowLeft, MapPin, Home } from "lucide-react";

export const metadata = {
  title: "Page Not Found | Brandmingo Lead Generation Noida",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <StrategyModalProvider>
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-32 pb-20 px-4">
          <div className="max-w-xl text-center space-y-5">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#fff5ec] border border-[#ffeedd] text-xs font-bold text-[#fb8002]">
              404 &bull; Page Not Found
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0b0f19] tracking-tight">
              We couldn&apos;t find that page
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Explore our lead generation services in Noida or browse all sectors we serve across Delhi NCR.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#fb8002] hover:bg-[#fa5500] text-white font-bold text-sm transition-all"
              >
                <Home className="w-4 h-4" />
                <span>Go to Homepage</span>
              </Link>
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-300 hover:border-[#fb8002] text-slate-800 hover:text-[#fb8002] font-bold text-sm transition-all"
              >
                <MapPin className="w-4 h-4" />
                <span>All Noida Areas</span>
              </Link>
              <Link
                href="/locations/noida"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-50 border border-orange-200 text-[#fb8002] font-bold text-sm transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Noida Hub</span>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </StrategyModalProvider>
  );
}

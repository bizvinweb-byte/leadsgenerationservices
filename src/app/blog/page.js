import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FloatingActions } from "@/components/ui";
import { StrategyModalProvider } from "@/context/StrategyModalContext";
import { BLOG_POSTS } from "@/data/blog";
import { BookOpen, ArrowRight, Clock } from "lucide-react";

export const metadata = {
  title: "Lead Generation Guides & Noida Marketing Blog | Brandmingo",
  description:
    "Practical guides on lead generation cost in Noida, real estate buyer funnels, Google vs Meta Ads for B2B, and stopping fake/junk leads.",
  alternates: {
    canonical: "https://leadsgenerationservices.in/blog",
  },
  openGraph: {
    title: "Lead Generation Guides & Noida Marketing Blog | Brandmingo",
    description:
      "Actionable playbooks for Noida & Delhi NCR businesses scaling with verified paid-media lead generation.",
    url: "https://leadsgenerationservices.in/blog",
    type: "website",
    locale: "en_IN",
  },
};

export default function BlogHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://leadsgenerationservices.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://leadsgenerationservices.in/blog" },
        ],
      },
      {
        "@type": "Blog",
        name: "Brandmingo Lead Generation Guides",
        url: "https://leadsgenerationservices.in/blog",
        blogPost: BLOG_POSTS.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: `https://leadsgenerationservices.in/blog/${p.slug}`,
          datePublished: p.publishedAt,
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
          <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-12 border-b border-slate-100">
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
            <div className="site-container relative z-10 max-w-3xl space-y-4">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-500 font-medium">
                <ol className="flex items-center gap-1.5">
                  <li><Link href="/" className="hover:text-[#fb8002]">Home</Link></li>
                  <li>/</li>
                  <li className="text-[#fb8002] font-semibold">Guides &amp; Blog</li>
                </ol>
              </nav>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff5ec] border border-[#ffeedd] text-xs font-bold text-[#fb8002] uppercase">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Noida Lead Generation Playbooks</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0b0f19] tracking-tight leading-tight">
                Lead Generation <span className="text-[#fb8002]">Guides &amp; Benchmarks</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Real pricing benchmarks, ad funnel blueprints, and lead-quality frameworks from Brandmingo Media Private Limited (Noida Sector 62).
              </p>
            </div>
          </section>

          <section className="site-section bg-slate-50/60">
            <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl">
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group rounded-2xl bg-white border border-slate-200/80 hover:border-[#fb8002] p-6 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#fb8002] bg-[#fff5ec] border border-[#ffeedd] px-2.5 py-1 rounded-full">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#0b0f19] group-hover:text-[#fb8002] transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#fb8002]">
                    <span>Read Full Guide</span>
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

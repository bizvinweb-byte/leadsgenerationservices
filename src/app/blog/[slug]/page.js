import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FloatingActions } from "@/components/ui";
import { StrategyModalProvider } from "@/context/StrategyModalContext";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { CheckCircle2, Clock, ArrowRight, HelpCircle, MapPin } from "lucide-react";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found | Brandmingo" };

  const canonical = `https://leadsgenerationservices.in/blog/${post.slug}`;
  return {
    title: post.metaTitle,
    description: post.description,
    alternates: { canonical },
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      url: canonical,
      type: "article",
      publishedTime: post.publishedAt,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://leadsgenerationservices.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://leadsgenerationservices.in/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: `https://leadsgenerationservices.in/blog/${post.slug}` },
        ],
      },
      {
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        author: {
          "@type": "Organization",
          name: "Brandmingo Media Private Limited",
          url: "https://brandmingo.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Brandmingo Media Private Limited",
          url: "https://brandmingo.com",
        },
        mainEntityOfPage: `https://leadsgenerationservices.in/blog/${post.slug}`,
      },
      ...(post.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: post.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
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
          <article className="pt-28 sm:pt-32 lg:pt-36 pb-16">
            <div className="site-container max-w-3xl space-y-6">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-500 font-medium">
                <ol className="flex items-center gap-1.5 flex-wrap">
                  <li><Link href="/" className="hover:text-[#fb8002]">Home</Link></li>
                  <li>/</li>
                  <li><Link href="/blog" className="hover:text-[#fb8002]">Blog</Link></li>
                  <li>/</li>
                  <li className="text-[#fb8002] font-semibold truncate max-w-full">{post.category}</li>
                </ol>
              </nav>

              <header className="space-y-3 border-b border-slate-100 pb-6">
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-bold text-[#fb8002] bg-[#fff5ec] border border-[#ffeedd] px-2.5 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                  <span className="text-slate-400">Updated {post.publishedAt}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0b0f19] tracking-tight leading-tight">
                  {post.title}
                </h1>
                <p className="text-base text-slate-600 leading-relaxed">{post.excerpt}</p>
                <p className="text-xs text-slate-500">
                  By <strong className="text-slate-800">Brandmingo Media Private Limited</strong> &bull; ITHUM Tower, Sector 62, Noida
                </p>
              </header>

              <div className="space-y-8">
                {post.sections.map((sec, i) => (
                  <section key={i} className="space-y-3">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0b0f19]">{sec.heading}</h2>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{sec.body}</p>
                    {sec.bullets && (
                      <ul className="space-y-2 pt-1">
                        {sec.bullets.map((b, bi) => (
                          <li key={bi} className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200/70 text-xs sm:text-sm text-slate-800 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-[#fb8002] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {post.faqs?.length > 0 && (
                <section className="pt-6 border-t border-slate-100 space-y-4">
                  <h2 className="text-xl font-bold text-[#0b0f19] flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#fb8002]" /> Frequently Asked Questions
                  </h2>
                  {post.faqs.map((f, i) => (
                    <div key={i} className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 space-y-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-[#0b0f19]">{f.q}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{f.a}</p>
                    </div>
                  ))}
                </section>
              )}

              {/* Internal Conversion CTA */}
              <div className="rounded-2xl bg-gradient-to-r from-[#fb8002] via-[#fa5500] to-[#f03c00] p-6 sm:p-8 text-white space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold">
                  Want Verified, High-Intent Leads in Noida?
                </h2>
                <p className="text-xs sm:text-sm text-white/90">
                  Book a free strategy call with Brandmingo Media Private Limited (ITHUM Tower, Sector 62, Noida) and get a custom funnel roadmap for your business.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/services/${post.targetServiceSlug}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#fb8002] font-bold text-xs sm:text-sm hover:scale-105 transition-transform"
                  >
                    <span>Explore Related Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/locations/${post.targetLocationSlug}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/15 border border-white/40 text-white font-bold text-xs sm:text-sm hover:bg-white/25 transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>View Local Noida Coverage</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </main>
        <Footer />
      </div>
    </StrategyModalProvider>
  );
}

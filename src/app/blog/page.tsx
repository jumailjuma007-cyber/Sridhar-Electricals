import type { Metadata } from "next";
import Link from "next/link";
import { BLOGS } from "@/data/blogs";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides and tips on CCTV installation, electrical wiring, solar power systems, RO water purifiers, and plumbing works from Sridhar Electrical Professional Work Shop.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main>
      <section className="border-t border-[var(--border)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl lg:text-5xl">
              Guides &amp; Tips
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Practical advice on CCTV cameras, electrical systems, solar power,
              RO water purifiers, and plumbing — from the team at Sridhar
              Electrical Professional Work Shop.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BLOGS.map((post) => (
              <article
                key={post.slug}
                className="glass-panel rounded-3xl overflow-hidden border border-[var(--border)] transition-shadow hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <Link href={`/blog/${post.slug}`}>
                    <img
                      src={post.coverImage}
                      alt={post.coverAlt}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                </div>
                <div className="p-6">
                  <span className="inline-block rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
                    {post.category}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-3 block font-display text-xl font-bold text-[var(--fg-strong)] transition hover:text-[#3A7550] dark:hover:text-[#B7D7A8]"
                  >
                    {post.title}
                  </Link>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)] line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-xs text-[var(--muted)]">
                    <span>{post.publishedAt}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BLOGS } from "@/data/blogs";
import { SERVICES } from "@/data/services";

export async function generateStaticParams() {
  return BLOGS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOGS.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Blog Post Not Found" };
  }

  const service = SERVICES.find((s) => s.id === post.serviceId);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.publishedAt,
      authors: ["Sridhar Electrical Professional Work Shop"],
      tags: [
        post.category,
        service?.category ?? "",
        "electrical",
        "cctv",
        "solar",
        "ro",
        "plumbing",
      ],
      images: [
        {
          url: post.coverImage,
          width: 1184,
          height: 880,
          alt: post.coverAlt,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOGS.find((p) => p.slug === slug);
  const service = SERVICES.find((s) => s.id === post?.serviceId);

  if (!post) {
    notFound();
  }

  return (
    <main>
      <article className="border-t border-[var(--border)] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Back to blog link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] mb-6 transition hover:text-[var(--fg-strong)]"
          >
            ← All guides
          </Link>

          {/* Cover image */}
          <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden border border-[var(--border)] mb-8">
            <img
              src={post.coverImage}
              alt={post.coverAlt}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Category + title */}
          <span className="inline-block rounded-full bg-[var(--bg-soft)] px-3 py-1 text-xs font-semibold text-[var(--forest)] dark:text-[#B7D7A8]">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <div className="mt-3 flex items-center gap-4 text-xs text-[var(--muted)]">
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span>{post.readTime}</span>
          </div>

          {/* Excerpt */}
          <p className="mt-6 text-lg leading-relaxed text-[var(--fg)] italic">
            {post.excerpt}
          </p>

          {/* Body sections */}
          <div className="mt-12 space-y-10 text-[var(--fg)] leading-relaxed">
            {post.sections.map((section, idx) => (
              <section key={idx} className="prose prose-lg max-w-none">
                <h2
                  id={section.heading.toLowerCase().replace(/\s+/g, "-")}
                  className="mt-8 first:mt-0 font-display text-2xl font-bold text-[var(--fg-strong)]"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="mt-4 first:mt-0">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 list-disc pl-6 space-y-1.5 text-sm">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Related service link */}
          {service && (
            <div className="mt-16 rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-[var(--fg-strong)]">
                Related service
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Interested in {service.title}? Learn more about what we offer.
              </p>
              <Link
                href={`/services/${service.id}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--forest)] transition hover:text-[#3A7550] dark:text-[#B7D7A8] dark:hover:text-[#B7D7A8]"
              >
                View service details
                <span className="h-4 w-4">→</span>
              </Link>
            </div>
          )}

          <div className="mt-16 border-t border-[var(--border)] pt-8 flex items-center justify-between text-xs text-[var(--muted)]">
            <span>Written by Sridhar Electrical Professional Work Shop</span>
            <Link
              href="/contact"
              className="rounded-xl border border-[var(--border)] px-3 py-1.5 text-[var(--fg)] transition hover:bg-[var(--bg-soft)]"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}

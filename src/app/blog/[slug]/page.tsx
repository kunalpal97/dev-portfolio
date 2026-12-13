import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { blogs, getBlogBySlug } from "@/data/blogs";

export function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "Post Not Found — Kunal Pal" };
  }
  return {
    title: `${post.title} — Kunal Pal`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen px-6 pt-32 pb-24">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm text-(--muted) transition-colors hover:text-(--foreground)"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All posts
        </Link>

        <header className="mb-10 border-b border-(--border) pb-8">
          <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-(--muted-subtle)">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} aria-hidden="true" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} aria-hidden="true" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mb-4 text-3xl font-bold tracking-tight text-(--foreground) sm:text-4xl">
            {post.title}
          </h1>

          <p className="mb-6 text-base leading-relaxed text-(--muted) sm:text-lg">
            {post.excerpt}
          </p>

          <ul aria-label="Article tags" className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-(--border) bg-(--surface-subtle) px-2.5 py-1 text-xs text-(--muted)"
              >
                {tag}
              </li>
            ))}
          </ul>
        </header>

        <div className="space-y-6">
          {post.content.map((block, index) => {
            if (block.type === "heading") {
              return (
                <h2
                  key={index}
                  className="pt-4 text-xl font-semibold tracking-tight text-(--foreground) sm:text-2xl"
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === "paragraph") {
              return (
                <p
                  key={index}
                  className="text-base leading-relaxed text-(--muted)"
                >
                  {block.text}
                </p>
              );
            }

            if (block.type === "list") {
              return (
                <ul key={index} className="space-y-2.5 pl-1">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base leading-relaxed text-(--muted)"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }

            return (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-(--border) bg-[#0d0d0d] text-[#ededed]"
              >
                {block.filename && (
                  <div className="border-b border-white/10 bg-white/3 px-4 py-2 font-mono text-xs text-white/60">
                    {block.filename}
                  </div>
                )}
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
                  <code>{block.code}</code>
                </pre>
              </div>
            );
          })}
        </div>
      </article>
    </main>
  );
}

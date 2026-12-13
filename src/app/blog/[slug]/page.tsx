import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogs, getBlogBySlug } from "@/data/blogs";
import { CodeBlock, ReadingProgress } from "@/components/BlogReadingExtras";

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
    return { title: "Post Not Found" };
  }
  return {
    title: post.title,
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
    <>
      <ReadingProgress />
      <main className="min-h-screen px-6 pt-32 pb-24">
        <article className="mx-auto max-w-2xl">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm text-(--muted) transition-colors hover:text-(--foreground)"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All posts
          </Link>

          <header className="mb-10 border-b border-(--border) pb-8">
            <div className="mb-3 flex items-center gap-2 text-xs text-(--muted-subtle)">
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="mb-4 text-3xl font-bold tracking-tight text-(--foreground) sm:text-4xl">
              {post.title}
            </h1>

            <p className="mb-5 text-base leading-relaxed text-(--muted) sm:text-lg">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap gap-3">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs text-(--muted-subtle)">
                  #{tag}
                </span>
              ))}
            </div>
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
                    className="text-base leading-[1.8] text-(--muted)"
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
                        className="flex items-start gap-3 text-base leading-[1.8] text-(--muted)"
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
                <CodeBlock
                  key={index}
                  filename={block.filename}
                  code={block.code}
                />
              );
            })}
          </div>

          <footer className="mt-14 flex items-center justify-between border-t border-(--border) pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-(--muted) transition-colors hover:text-(--foreground)"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to all posts
            </Link>
            <span className="text-xs text-(--muted-subtle)">Kunal Pal</span>
          </footer>
        </article>
      </main>
    </>
  );
}

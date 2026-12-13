import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical notes and articles on Docker, DevOps, full-stack development, and frontend engineering.",
};

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen px-6 pt-32 pb-24">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-(--muted) transition-colors hover:text-(--foreground)"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </Link>

        <p className="mb-2 text-sm font-medium text-(--accent)">Blog</p>
        <h1 className="mb-3 text-3xl font-bold text-(--foreground) sm:text-4xl">
          Notes &amp; Writing
        </h1>
        <p className="mb-10 max-w-xl text-sm leading-relaxed text-(--muted) sm:text-base">
          Writing about things I build, tools I use, and lessons learned across
          frontend, backend, and DevOps.
        </p>

        <div className="divide-y divide-(--border) border-y border-(--border)">
          {blogs.map((post) => (
            <article key={post.slug} className="group py-6">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="mb-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h2 className="text-xl font-semibold tracking-tight text-(--foreground) transition-colors group-hover:text-(--accent)">
                    {post.title}
                  </h2>
                  <div className="flex shrink-0 items-center gap-2 text-xs text-(--muted-subtle)">
                    <span>{post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <p className="mb-3 text-sm leading-relaxed text-(--muted) sm:text-base">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-3">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-(--muted-subtle)"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-(--accent) opacity-80 transition-opacity group-hover:opacity-100">
                    Read article
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

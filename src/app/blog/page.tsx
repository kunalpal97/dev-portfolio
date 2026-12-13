import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { blogs } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blog — Kunal Pal",
  description:
    "Technical notes and articles on Docker, DevOps, full-stack development, and frontend engineering.",
};

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen px-6 pt-32 pb-24">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-(--muted) transition-colors hover:text-(--foreground)"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </Link>

        <p className="mb-2 text-sm font-medium text-(--accent)">Blog</p>
        <h1 className="mb-4 text-3xl font-bold text-(--foreground) sm:text-4xl">
          Notes &amp; Writing
        </h1>
        <p className="mb-12 max-w-xl text-sm leading-relaxed text-(--muted) sm:text-base">
          Writing about things I build, tools I use, and lessons learned across
          frontend, backend, and DevOps.
        </p>

        <div className="space-y-6">
          {blogs.map((post) => (
            <article
              key={post.slug}
              className="group rounded-2xl border border-(--border) bg-(--surface) p-6 transition-colors hover:border-(--accent)/40 sm:p-8"
            >
              <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-(--muted-subtle)">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} aria-hidden="true" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="mb-3 text-2xl font-semibold tracking-tight text-(--foreground) transition-colors group-hover:text-(--accent)">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mb-5 text-sm leading-relaxed text-(--muted) sm:text-base">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <ul
                  aria-label={`${post.title} tags`}
                  className="flex flex-wrap gap-2"
                >
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-(--border) bg-(--surface-subtle) px-2.5 py-1 text-xs text-(--muted)"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-(--accent) transition-opacity hover:opacity-80"
                >
                  Read article
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

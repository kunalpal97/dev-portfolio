import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";

export default function Blog() {
  const latestPosts = blogs.slice(0, 4);

  return (
    <section id="blog" aria-labelledby="blog-heading" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-(--accent)">Blog</p>
            <h2
              id="blog-heading"
              className="mb-2 text-3xl font-bold text-(--foreground) sm:text-4xl"
            >
              Notes &amp; Writing
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-(--muted) sm:text-base">
              Thoughts on software engineering, DevOps, and building on the web.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1 self-start text-sm font-medium text-(--accent) transition-opacity hover:opacity-80"
          >
            All posts
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-(--border) border-y border-(--border)">
          {latestPosts.map((post) => (
            <article key={post.slug} className="group py-6">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="mb-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-lg font-semibold tracking-tight text-(--foreground) transition-colors group-hover:text-(--accent)">
                    {post.title}
                  </h3>
                  <div className="flex shrink-0 items-center gap-2 text-xs text-(--muted-subtle)">
                    <span>{post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <p className="mb-3 max-w-2xl text-sm leading-relaxed text-(--muted)">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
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
                    Read
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

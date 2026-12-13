import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { blogs } from "@/data/blogs";

export default function Blog() {
  const latestPosts = blogs.slice(0, 3);

  return (
    <section id="blog" aria-labelledby="blog-heading" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-(--accent)">Blog</p>
            <h2
              id="blog-heading"
              className="mb-3 text-3xl font-bold text-(--foreground) sm:text-4xl"
            >
              Notes &amp; Writing
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-(--muted) sm:text-base">
              Thoughts on software engineering, frontend craft, DevOps, and the
              tools I use to ship.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-(--accent) transition-opacity hover:opacity-80"
          >
            View all posts
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {latestPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col rounded-2xl border border-(--border) bg-(--surface) p-6 transition-colors hover:border-(--accent)/40 sm:p-7"
            >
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

              <h3 className="mb-3 text-xl font-semibold tracking-tight text-(--foreground) transition-colors group-hover:text-(--accent)">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-(--muted)">
                {post.excerpt}
              </p>

              <ul
                aria-label={`${post.title} tags`}
                className="mb-6 flex flex-wrap gap-2"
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

              <div className="mt-auto">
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
    </section>
  );
}

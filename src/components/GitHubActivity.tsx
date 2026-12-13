"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const emptySubscribe = () => () => {};

export default function GitHubActivity() {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const palette = mounted && resolvedTheme === "light" ? "github" : "tokyonight";

  return (
    <section
      aria-labelledby="github-heading"
      className="mt-14 overflow-hidden rounded-2xl border border-(--border) bg-(--surface-elevated)"
    >
      <div className="flex flex-col gap-5 border-b border-(--border) p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--accent)/25 bg-(--accent)/10 text-(--accent)">
            <FaGithub size={20} aria-hidden="true" />
          </div>
          <div>
            <h3 id="github-heading" className="text-lg font-semibold tracking-tight">
              Building on GitHub
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-(--muted)">
              A snapshot of my coding activity and contributions.
            </p>
          </div>
        </div>
        <a
          href="https://github.com/kunalpal97"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-(--border-strong) px-4 py-2.5 text-sm text-(--foreground)/85 transition-colors hover:border-(--accent)/50 hover:text-(--accent)"
          aria-label="View kunalpal97 on GitHub (opens in a new tab)"
        >
          View GitHub <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="p-5 sm:p-6">
        {status === "error" ? (
          <p
            role="status"
            className="rounded-xl border border-(--border) bg-(--surface-subtle) p-6 text-sm leading-relaxed text-(--muted)"
          >
            The contribution graph is temporarily unavailable. You can still explore my work using the GitHub link above.
          </p>
        ) : (
          <>
            {status === "loading" && (
              <p role="status" className="mb-3 text-xs text-(--muted-subtle)">
                Loading contributions…
              </p>
            )}
            <div
              tabIndex={0}
              role="region"
              aria-label="GitHub contribution graph; scroll horizontally to see the full graph"
              aria-busy={status === "loading"}
              className="overflow-x-auto rounded-lg pb-2 [scrollbar-width:thin]"
            >
              <Image
                src={`https://contribkit.app/user/kunalpal97.svg?palette=${palette}&background=transparent&shape=rounded`}
                alt="GitHub contribution calendar for kunalpal97"
                width={1000}
                height={200}
                unoptimized
                className="h-auto w-full min-w-150"
                onLoad={() => setStatus("loaded")}
                onError={() => setStatus("error")}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-(--muted-subtle)">
              @kunalpal97 <span aria-hidden="true">·</span> GitHub contributions
              <span className="sm:hidden"> · Swipe to explore the calendar</span>
            </p>
          </>
        )}
      </div>
    </section>
  );
}

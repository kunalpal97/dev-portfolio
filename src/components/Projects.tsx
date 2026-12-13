"use client";

import { useState, type ElementType } from "react";
import Image from "next/image";
import { ArrowUpRight, Code2, Database, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFramer,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiSocketdotio,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiZod,
} from "react-icons/si";
import { projects, type Project } from "@/data/projects";

const techIcons: Record<string, { icon: ElementType; color: string }> = {
  React: { icon: SiReact, color: "#61DAFB" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  Python: { icon: SiPython, color: "#3776AB" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  "Socket.io": { icon: SiSocketdotio, color: "currentColor" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  Express: { icon: SiExpress, color: "currentColor" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  "Next.js": { icon: SiNextdotjs, color: "currentColor" },
  "Framer Motion": { icon: SiFramer, color: "currentColor" },
  SQLite: { icon: SiSqlite, color: "#0EA5E9" },
  Zod: { icon: SiZod, color: "#3E67B1" },
  "Vector DB": { icon: Database, color: "var(--accent)" },
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-(--border) bg-(--surface) p-4 transition-colors hover:border-(--accent)/40">
      <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-xl border border-(--border) bg-(--surface-elevated)">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) calc(100vw - 64px), 460px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-1.5 text-(--muted-subtle)">
            <Code2 size={28} aria-hidden="true" />
            <span className="text-[11px] font-medium">Preview coming soon</span>
          </div>
        )}
      </div>

      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <h3 className="text-base font-semibold tracking-tight text-(--foreground)">
          {project.title}
        </h3>
        <span className="shrink-0 text-xs text-(--muted-subtle)">
          {project.year}
        </span>
      </div>

      <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-(--muted)">
        {project.description}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-(--border) pt-3.5">
        <ul
          aria-label={`${project.title} technologies`}
          className="flex flex-wrap items-center gap-2.5"
        >
          {project.tech.map((name) => {
            const entry = techIcons[name];
            const Icon = entry?.icon;
            return (
              <li
                key={name}
                title={name}
                className="flex items-center text-(--muted)"
              >
                {Icon ? (
                  <Icon
                    size={16}
                    style={{ color: entry.color }}
                    aria-label={name}
                  />
                ) : (
                  <span className="text-[11px] font-medium">{name}</span>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live demo (opens in a new tab)`}
              title="Live Demo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-(--border) text-(--muted) transition-colors hover:border-(--accent)/50 hover:text-(--accent)"
            >
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code (opens in a new tab)`}
              title="Source Code"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-(--border) text-(--muted) transition-colors hover:border-(--accent)/50 hover:text-(--foreground)"
            >
              <FaGithub size={14} aria-hidden="true" />
            </a>
          )}
          {!project.live && !project.github && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-(--muted-subtle)">
              Soon
              <ArrowUpRight size={12} aria-hidden="true" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const initialCount = 4;
  const visibleProjects = showAll ? projects : projects.slice(0, initialCount);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-sm font-medium text-(--accent)">Projects</p>
        <h2
          id="projects-heading"
          className="mb-3 text-3xl font-bold text-(--foreground) sm:text-4xl"
        >
          Things I&apos;ve Built
        </h2>
        <p className="mb-10 max-w-xl text-sm leading-relaxed text-(--muted) sm:text-base">
          A concise look at the applications I&apos;ve built and shipped.
        </p>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {projects.length > initialCount && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-full border border-(--border-strong) bg-(--surface) px-5 py-2 text-xs font-medium text-(--foreground) transition-colors hover:border-(--accent)/50 hover:text-(--accent)"
            >
              {showAll
                ? "Show fewer projects"
                : `Show all projects (${projects.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

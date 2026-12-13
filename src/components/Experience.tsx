
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const experiences = [
  {
    company: "Sigmoid Analytics",
    role: "DataOps Engineer Intern",
    duration: "Feb 2026 – Nov 2026",
    location: "Bengaluru, India (On-site)",
    current: false,
    points: [
      "Developed Python-based Flask and FastAPI services to automate AWS S3 operations, including bucket creation, file uploads, and secure file sharing across buckets using Boto3.",
      "Containerized backend services using Docker and deployed them on Kubernetes, gaining hands-on experience with container orchestration, deployments, and application management.",
      "Provisioned and managed AWS infrastructure across development, QA, and production environments using Terraform, following infrastructure-as-code practices.",
      "Configured KIND-based local Kubernetes clusters to simulate multi-environment deployments and validate application configurations during development and testing.",
      "Designed and implemented CI/CD workflows using GitHub Actions to automate application build, testing, and deployment processes.",
      "Worked with Databricks and Snowflake environments to monitor data pipelines across staging and production, investigate execution issues, and support reliable data operations.",
      "Developed Bash and Python automation scripts to streamline Linux-based infrastructure tasks, reduce repetitive manual operations, and improve operational efficiency.",
    ],
    technologies: [
      "Python",
      "Flask",
      "FastAPI",
      "AWS",
      "AWS S3",
      "Boto3",
      "Docker",
      "Kubernetes",
      "Terraform",
      "KIND",
      "GitHub Actions",
      "Databricks",
      "Snowflake",
      "Bash",
      "Linux",
    ],
  },
  {
    company: "Intellectsia AI Services",
    role: "Software Engineer",
    duration: "Sept 2025 – Jan 2026",
    location: "Mumbai, India",
    current: false,
    points: [
      "Worked on backend development, building and maintaining RESTful APIs, server-side middleware, and routing to support application functionality.",
      "Implemented authentication and authorization workflows, including user registration, login, session management, and secure access control.",
      "Worked on OAuth-based authentication and Role-Based Access Control (RBAC) to manage user permissions and restrict access to application resources.",
      "Integrated MySQL for persistent data storage and worked on database queries, schema changes, and migrations to support backend operations.",
      "Structured backend modules and API workflows to improve code organization, maintainability, and communication between frontend and backend services.",
    ],
    technologies: [
      "JavaScript",
      "Node.js",
      "REST APIs",
      "Authentication",
      "OAuth",
      "RBAC",
      "MySQL",
    ],
  },
  {
    company: "Protega.ai (OIL Green Solutions)",
    role: "Software Development Engineer Intern",
    duration: "Apr 2025 – Aug 2025",
    location: "Mumbai, India (On-site)",
    current: false,
    points: [
      "Contributed to building and launching Protega.ai, a full-stack post-purchase insurance and protection platform integrated with Shopify, enabling merchants to offer protection services to customers.",
      "Developed and integrated a custom Shopify application using Remix, React, and Liquid extensions, connecting Shopify storefront experiences with backend services.",
      "Led a four-member development team, coordinating frontend and backend tasks, managing multiple repositories, reviewing pull requests, and maintaining code quality.",
      "Developed backend REST APIs and implemented JWT-based authentication, user management, and password-reset workflows to support secure application access.",
      "Implemented MongoDB-based session storage and integrated backend application services to support Shopify app functionality and data management.",
      "Deployed and maintained application services on Hetzner infrastructure using PM2 for process management, monitoring, and application availability.",
      "Configured GitHub Actions CI/CD pipelines to automate testing, linting, and deployment workflows, improving release consistency and reducing manual deployment effort.",
      "Improved application UI and user experience, contributing to a reported 2× increase in user engagement.",
      "Collaborated on client demonstrations, production releases, and Shopify App Store preparation and setup.",
    ],
    technologies: [
      "JavaScript",
      "React",
      "Remix",
      "Shopify",
      "Liquid",
      "Node.js",
      "MongoDB",
      "JWT",
      "REST APIs",
      "Hetzner",
      "PM2",
      "GitHub Actions",
    ],
  },
];

const INITIAL_POINTS_COUNT = 2;
const INITIAL_TECH_COUNT = 5;

export default function Experience() {
  const reduceMotion = useReducedMotion() ?? false;
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (company: string) => {
    setExpanded((prev) => ({ ...prev, [company]: !prev[company] }));
  };

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm text-(--accent) font-medium mb-2">
          Experience
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">
          Where I&apos;ve Worked
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => {
            const isExpanded = !!expanded[exp.company];
            const hasMorePoints = exp.points.length > INITIAL_POINTS_COUNT;
            const hasMoreTech = exp.technologies.length > INITIAL_TECH_COUNT;
            const canExpand = hasMorePoints || hasMoreTech;
            const visiblePoints = isExpanded
              ? exp.points
              : exp.points.slice(0, INITIAL_POINTS_COUNT);
            const visibleTech = isExpanded
              ? exp.technologies
              : exp.technologies.slice(0, INITIAL_TECH_COUNT);
            const hiddenTechCount = exp.technologies.length - INITIAL_TECH_COUNT;

            return (
              <motion.div
                key={exp.company}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="relative pl-8 border-l border-(--border)"
              >
                <div
                  className={`absolute left-0 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full ${
                    exp.current
                      ? "bg-(--accent)"
                      : "bg-(--muted-subtle)"
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-semibold text-(--foreground)">
                      {exp.role}
                    </h3>
                    {exp.current && (
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-(--accent)/10 text-(--accent) border border-(--accent)/25">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-(--muted) sm:text-right">
                    <p>{exp.duration}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>

                <p className="text-(--accent) text-sm font-medium mb-3">
                  {exp.company}
                </p>

                <ul className="space-y-2">
                  {visiblePoints.map((point) => (
                    <li
                      key={point}
                      className="text-(--muted) text-sm sm:text-base leading-relaxed pl-4 relative"
                    >
                      <span className="absolute left-0 top-2 w-1 h-1 rounded-full bg-(--muted-subtle)" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <h4 className="text-xs font-medium uppercase tracking-wider text-(--muted) mb-2">
                    Technologies
                  </h4>
                  <ul
                    aria-label={`${exp.company} technologies`}
                    className="flex flex-wrap gap-2"
                  >
                    {visibleTech.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-(--border) bg-(--surface-subtle) px-2.5 py-1 text-xs text-(--muted)"
                      >
                        {technology}
                      </li>
                    ))}
                    {!isExpanded && hiddenTechCount > 0 && (
                      <li className="rounded-full border border-(--border) bg-(--surface-subtle) px-2.5 py-1 text-xs text-(--muted-subtle)">
                        +{hiddenTechCount} more
                      </li>
                    )}
                  </ul>
                </div>

                {canExpand && (
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpand(exp.company)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-(--accent) transition-opacity hover:opacity-80"
                  >
                    {isExpanded ? (
                      <>
                        Show less
                        <ChevronUp size={14} aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        See more ({exp.points.length - INITIAL_POINTS_COUNT} more highlights)
                        <ChevronDown size={14} aria-hidden="true" />
                      </>
                    )}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

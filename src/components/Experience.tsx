"use client";

import { motion, useReducedMotion } from "framer-motion";

const experiences = [
  {
    company: "Sigmoid Analytics",
    role: "DataOps Engineer",
    duration: "Feb 2026 – Present",
    location: "Bengaluru, India (On-site)",
    current: true,
    points: [
      "Built Flask and FastAPI services to create S3 buckets and upload or share files across buckets with Boto3; containerized and orchestrated them with Docker and Kubernetes.",
      "Provisioned AWS infrastructure across development, QA, and production with Terraform, and set up KIND clusters for local testing.",
      "Created GitHub Actions CI/CD pipelines and supported data-pipeline monitoring across staging and production with Databricks and Snowflake.",
      "Automated Linux infrastructure tasks with Bash and Python.",
    ],
    technologies: [
      "Python",
      "Flask",
      "FastAPI",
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
    role: "Full Stack Developer",
    duration: "Sept 2025 – Jan 2026",
    location: "Mumbai, India",
    current: false,
    points: [
      "Developed backend REST APIs, middleware, and routing for an AI-powered recruitment platform.",
      "Implemented login, signup, session management, and role-based access control (RBAC).",
      "Integrated MySQL and handled database migrations and query optimization.",
    ],
    technologies: ["REST APIs", "Authentication", "RBAC", "MySQL"],
  },
  {
    company: "Protega.ai (OIL Green Solutions)",
    role: "SDE Intern",
    duration: "Apr 2025 – Aug 2025",
    location: "Mumbai, India (On-site)",
    current: false,
    points: [
      "Built and launched a full-stack insurance platform integrated with Shopify; the site is live at protega.ai.",
      "Led a four-person team across frontend, backend, and Shopify repositories; maintained code standards and reviewed pull requests.",
      "Implemented JWT authentication, password reset, and REST APIs; deployed a custom Shopify app on Hetzner and configured PM2.",
      "Set up GitHub Actions for automated testing, linting, and zero-downtime deployments. UI improvements contributed to a 2× increase in user engagement.",
      "Supported client demos and Shopify App Store setup.",
    ],
    technologies: [
      "Shopify",
      "JWT",
      "REST APIs",
      "Hetzner",
      "PM2",
      "GitHub Actions",
    ],
  },
];

export default function Experience() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm text-(--accent) font-medium mb-2">Experience</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">
          Where I&apos;ve Worked
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.1,
              }}
              className="relative pl-8 border-l border-white/10"
            >
              <div
                className={`absolute left-0 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full ${exp.current ? "bg-(--accent)" : "bg-white/30"}`}
              />

              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-lg font-semibold text-white">
                    {exp.role}
                  </h3>
                  {exp.current && (
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-(--accent)/10 text-(--accent) border border-(--accent)/20">
                      Current
                    </span>
                  )}
                </div>
                <div className="text-sm text-white/70 sm:text-right">
                  <p>{exp.duration}</p>
                  <p>{exp.location}</p>
                </div>
              </div>

              <p className="text-(--accent) text-sm font-medium mb-3">
                {exp.company}
              </p>

              <ul className="space-y-2">
                {exp.points.map((point) => (
                  <li
                    key={point}
                    className="text-white/75 text-sm sm:text-base leading-relaxed pl-4 relative"
                  >
                    <span className="absolute left-0 top-2 w-1 h-1 rounded-full bg-white/30" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <h4 className="text-xs font-medium uppercase tracking-wider text-white/60 mb-2">
                  Technologies
                </h4>
                <ul
                  aria-label={`${exp.company} technologies`}
                  className="flex flex-wrap gap-2"
                >
                  {exp.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-white/10 bg-white/3 px-2.5 py-1 text-xs text-white/75"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

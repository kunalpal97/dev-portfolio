import type { ElementType } from "react";
import {
  SiCplusplus, SiPython, SiJavascript, SiTypescript, SiMysql,
  SiReact, SiNextdotjs, SiTailwindcss, SiHtml5,
  SiNodedotjs, SiFlask, SiFastapi, SiPostgresql, SiMongodb,
  SiDocker, SiKubernetes, SiTerraform, SiLinux,
  SiGithubactions, SiDatabricks, SiApachehadoop,
  SiGit, SiGithub, SiFigma,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { FaCss3, FaAws } from "react-icons/fa";

const categories = [
  {
    title: "Languages",
    items: [
      { name: "C++", icon: SiCplusplus, color: "#00599C" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "SQL", icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3, color: "#1572B6" },
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Flask", icon: SiFlask, color: "currentColor" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    title: "DevOps & Cloud",
    items: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
      { name: "Terraform", icon: SiTerraform, color: "#844FBA" },
      { name: "AWS", icon: FaAws, color: "#FF9900" },
      { name: "Azure", icon: VscAzure, color: "#0078D4" },
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
      { name: "Databricks", icon: SiDatabricks, color: "#FF3621" },
      { name: "Hadoop", icon: SiApachehadoop, color: "#66CCFF" },
    ],
  },
  {
    title: "Tools & Others",
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "currentColor" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
    ],
  },
];

function TechCard({
  name,
  icon: Icon,
  color,
}: {
  name: string;
  icon: ElementType;
  color: string;
}) {
  return (
    <li className="flex min-w-32 shrink-0 items-center gap-3 rounded-xl border border-(--border) bg-(--surface-subtle) px-4 py-3 transition-colors hover:border-(--accent)/40 hover:bg-(--surface-elevated) sm:min-w-36">
      <Icon size={19} style={{ color }} aria-hidden="true" />
      <span className="whitespace-nowrap text-sm text-(--foreground)/85">{name}</span>
    </li>
  );
}

export default function TechStack() {
  return (
    <section id="skills" className="py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm text-(--accent) font-medium mb-2">Tech Stack</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Technologies I Work With</h2>
        <p className="text-(--muted) text-sm sm:text-base mb-12 max-w-2xl">
          A snapshot of the languages, frameworks, and tools I use to build and ship software end-to-end.
        </p>

        <div className="space-y-8">
          {categories.map((category, catIndex) => (
            <div key={category.title}>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-(--accent)" />
                <h3 className="text-sm text-(--muted) font-medium uppercase tracking-wider">
                  {category.title}
                </h3>
              </div>

              <div
                role="group"
                className="marquee-row relative w-full overflow-hidden mask-fade"
                aria-label={`${category.title} technologies`}
              >
                <div
                  className={`marquee-track flex w-max ${
                    catIndex % 2 === 0 ? "animate-marquee-left" : "animate-marquee-right"
                  }`}
                  style={{ animationDuration: `${Math.max(60, category.items.length * 18)}s` }}
                >
                  <div className="flex w-max shrink-0">
                    <ul className="flex w-max shrink-0 gap-3 pr-3">
                      {category.items.map((tech) => (
                        <TechCard key={tech.name} name={tech.name} icon={tech.icon} color={tech.color} />
                      ))}
                    </ul>
                    <ul className="marquee-duplicate flex w-max shrink-0 gap-3 pr-3" aria-hidden="true">
                      {[...category.items, ...category.items].map((tech, i) => (
                        <TechCard key={`${tech.name}-${i}`} name={tech.name} icon={tech.icon} color={tech.color} />
                      ))}
                    </ul>
                  </div>
                  <div className="flex w-max shrink-0" aria-hidden="true">
                    <ul className="marquee-duplicate flex w-max shrink-0 gap-3 pr-3">
                      {[...category.items, ...category.items, ...category.items].map((tech, i) => (
                        <TechCard key={`${tech.name}-${i}`} name={tech.name} icon={tech.icon} color={tech.color} />
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
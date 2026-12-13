"use client";

import { useState, useEffect } from "react";
import { Mail, ArrowDown } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

const roles = [
  { text: "Software Engineer", colorClass: "text-cyan-600 dark:text-cyan-400", bgClass: "bg-cyan-600 dark:bg-cyan-400" },
  { text: "Full-Stack Developer", colorClass: "text-violet-600 dark:text-violet-400", bgClass: "bg-violet-600 dark:bg-violet-400" },
  { text: "DevOps Engineer", colorClass: "text-emerald-600 dark:text-emerald-400", bgClass: "bg-emerald-600 dark:bg-emerald-400" },
];

const socialLinks = [
  {
    href: "https://github.com/kunalpal97",
    label: "GitHub",
    icon: FaGithub,
    hoverColor: "hover:text-(--foreground)",
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/kunal-pal-bb0220235/",
    label: "LinkedIn",
    icon: FaLinkedin,
    hoverColor: "hover:text-[#0A66C2]",
    external: true,
  },
  {
    href: "https://leetcode.com/u/Kunal_7179/",
    label: "LeetCode",
    icon: SiLeetcode,
    hoverColor: "hover:text-[#FFA116]",
    external: true,
  },
  {
    href: "https://x.com/Kunalpal7981",
    label: "X (Twitter)",
    icon: FaXTwitter,
    hoverColor: "hover:text-(--foreground)",
    external: true,
  },
  {
    href: "mailto:kunalpal460@gmail.com",
    label: "Email",
    icon: Mail,
    hoverColor: "hover:text-(--accent)",
    external: false,
  },
];

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex].text;

    if (!isDeleting && charIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 80);
      return () => clearTimeout(timeout);
    }

    if (!isDeleting && charIndex === currentRole.length) {
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && charIndex > 0) {
      const timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, 40);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && charIndex === 0) {
      const timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 40);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-(--border) bg-(--surface-subtle) mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
          <span className="text-xs text-(--muted)">
            Available for opportunities
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-4">
          Kunal Pal
        </h1>

        <h2
          className={`text-2xl sm:text-4xl font-semibold mb-6 h-10 sm:h-12 transition-colors duration-500 ${roles[roleIndex].colorClass}`}
        >
          {displayText}
          <span
            className={`inline-block w-0.75 h-6 sm:h-8 ml-1 animate-pulse align-middle transition-colors duration-500 ${roles[roleIndex].bgClass}`}
          />
        </h2>

        <p className="text-(--muted) text-base sm:text-lg max-w-xl mx-auto mb-10">
          I build reliable, scalable systems — from backend services to cloud
          infrastructure. Currently focused on DevOps and cloud-native
          development.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href="#contact"
            className="w-full sm:w-auto px-6 py-3 bg-(--accent) rounded-full text-(--accent-foreground) font-medium hover:opacity-90 transition-opacity"
          >
            Contact Me
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-full border border-(--border-strong) text-(--foreground) font-medium hover:bg-(--surface-subtle) transition-colors"
          >
            View Resume
          </a>
        </div>

        <div className="flex items-center justify-center gap-5">
          {socialLinks.map(
            ({ href, label, icon: Icon, hoverColor, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={label}
                className={`text-(--muted) transition-all duration-200 hover:-translate-y-1 ${hoverColor}`}
              >
                <Icon size={20} />
              </a>
            ),
          )}
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-(--muted-subtle) hover:text-(--foreground) transition-colors animate-bounce"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
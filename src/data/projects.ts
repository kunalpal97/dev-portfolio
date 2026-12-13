// Add another entry here when a project is ready to share.
export type Project = {
  // Keep this unique, even when two projects have the same title.
  id: string;
  title: string;
  year: string;
  description: string;
  tech: string[];
  image?: string;
  live?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    id: "orderflow",
    title: "OrderFlow",
    year: "2026",
    description:
      "Full-stack commerce order console with atomic checkout, live inventory tracking, and a server-enforced fulfilment state machine.",
    tech: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "Docker"],
    image: "/projects/orderflow.png",
    live: "https://orderflow-two-ecru.vercel.app/",
    github: "https://github.com/kunalpal97/OrderFlow",
  },
  {
    id: "textify",
    title: "Textify",
    year: "2025",
    description:
      "Real-time WebSocket chat application with instant messaging and persistent conversation history.",
    tech: ["React", "Socket.io", "Node.js", "Express", "MongoDB"],
    image: "/projects/textify.png",
    live: "https://textify-azure.vercel.app",
    github: "https://github.com/kunalpal97/Textify",
  },
  {
    id: "developer-portfolio",
    title: "Developer Portfolio",
    year: "2026",
    description:
      "Personal portfolio and technical blog with system-aware Light/Dark theming and Docker support.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/projects/portfolio.png",
    github: "https://github.com/kunalpal97/new_portfolio",
  },
  {
    id: "brevy-url-shortener",
    title: "Brevy — URL Shortener",
    year: "2026",
    description:
      "Trackable URL shortener with 6-character links, HTTP 302 click analytics, and QR code generation.",
    tech: ["React", "Node.js", "Express", "SQLite", "Zod", "Framer Motion"],
  },
  {
    id: "rag-assistant",
    title: "RAG Knowledge Assistant",
    year: "2026",
    description:
      "Retrieval-Augmented Generation app for querying custom documents with grounded, context-aware answers.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "Vector DB"],
  },
];

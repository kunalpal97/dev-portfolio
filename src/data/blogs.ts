export type BlogBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; filename?: string; code: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: BlogBlock[];
};

// Add a new post at the top of this array whenever you're ready to publish.
export const blogs: BlogPost[] = [
  {
    slug: "why-do-we-need-docker",
    title: "Why Do We Need Docker?",
    excerpt:
      "How containers solve the classic 'it works on my machine' problem, speed up deployments, and keep development and production environments identical.",
    date: "Dec 2026",
    readTime: "4 min read",
    tags: ["Docker", "DevOps", "Containers"],
    content: [
      {
        type: "heading",
        text: "The 'It Works on My Machine' Problem",
      },
      {
        type: "paragraph",
        text: "Every developer has run into this: an app runs perfectly on your laptop, then breaks the moment a teammate pulls it or it gets deployed to a server. Different Node or Python versions, missing system libraries, OS differences, or conflicting environment variables silently break builds.",
      },
      {
        type: "paragraph",
        text: "Docker solves this by packaging your application together with its exact runtime, dependencies, and system libraries into a single portable unit called a container.",
      },
      {
        type: "heading",
        text: "Containers vs. Virtual Machines",
      },
      {
        type: "paragraph",
        text: "Before containers, teams relied on Virtual Machines (VMs). A VM bundles an entire guest operating system on top of a hypervisor, which consumes gigabytes of RAM and takes minutes to boot. Docker containers share the host OS kernel while isolating processes and filesystems, so they start in seconds and use a fraction of the resources.",
      },
      {
        type: "list",
        items: [
          "Consistent environments: the exact same image runs in local dev, CI/CD, staging, and production.",
          "Fast startup & lightweight: megabytes instead of gigabytes, booting in milliseconds to seconds.",
          "Clean isolation: run Python 3.9, Python 3.12, Postgres, and Redis side-by-side without version conflicts.",
          "Reproducible builds: your Dockerfile acts as living documentation for how the app is built and run.",
        ],
      },
      {
        type: "heading",
        text: "What a Simple Dockerfile Looks Like",
      },
      {
        type: "paragraph",
        text: "With a few lines in a Dockerfile, anyone on your team—or any cloud server—can build and run the exact same app with a single command:",
      },
      {
        type: "code",
        filename: "Dockerfile",
        code: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]`,
      },
      {
        type: "heading",
        text: "Why It Matters in Real Projects",
      },
      {
        type: "paragraph",
        text: "Whether you are shipping a Next.js portfolio, a FastAPI microservice, or orchestrating workloads on Kubernetes, Docker gives you predictable deployments. You build the image once, test it in CI, and ship the exact same artifact to production.",
      },
    ],
  },
  // {
  //   slug: "your-post-url-slug", // e.g. "kubernetes-basics" -> /blog/kubernetes-basics
  //   title: "Your Post Title",
  //   excerpt: "A short 1–2 sentence summary shown on the home page and blog list.",
  //   date: "Dec 2026",
  //   readTime: "5 min read",
  //   tags: ["Kubernetes", "DevOps"],
  //   content: [
  //     { type: "heading", text: "Section Heading" },
  //     { type: "paragraph", text: "Your paragraph text..." },
  //     {
  //       type: "list",
  //       items: ["First bullet point", "Second bullet point"],
  //     },
  //     {
  //       type: "code",
  //       filename: "deployment.yaml", // optional
  //       code: `apiVersion: apps/v1\nkind: Deployment`,
  //     },
  //   ],
  // },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogs.find((post) => post.slug === slug);
}

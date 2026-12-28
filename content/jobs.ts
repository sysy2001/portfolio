export type JobArt = "browser" | "controller" | "phone";
export type JobTint = "glass" | "pink" | "mint";

export interface Job {
  slug: string;
  company: string;
  title: string;
  years: string;
  tags: string[];
  note?: string;
  summary?: string;
  did?: string[];
  brands?: { name: string; did: string[] }[];
  result?: string;
  screenshots?: { src: string; alt: string }[];
  art: JobArt;
  tint: JobTint;
  published: boolean;
}

export const earlierRoles = [
  {
    company: "Smooth Technology",
    title: "Creative Technology Assistant",
    detail: "Helped prototype a new interactive project",
    years: "2025",
  },
  {
    company: "zant",
    title: "Software Engineer Intern",
    detail: "Responsive UI in Next.js and Tailwind",
    years: "2024",
  },
  {
    company: "NYU ITP",
    title: "Coding Lab Mentor, Graduate Assistant",
    detail: "Creative Computing, Code!",
    years: "2023–25",
  },
  {
    company: "Tufts University",
    title: "Teaching Assistant",
    detail: "Programming Languages",
    years: "2022–23",
  },
] as const;

export const jobs: Job[] = [
  {
    slug: "pacagen",
    company: "Pacagen",
    note: "(lkdh innovations)",
    title: "Web Developer + Partnership Manager",
    years: "2026 to now",
    tags: ["websites", "tools", "landing pages", "statics", "videos"],
    summary:
      "Launched two new brand websites, built internal tools like an A/B testing platform, and managed influencer partnerships.",
    brands: [
      {
        name: "RE:YOU",
        did: [
          "site from 0 to launch and landing pages",
          "A/B testing tool",
          "influencer partnerships",
        ],
      },
      {
        name: "Wildtype",
        did: ["site from 0 to launch"],
      },
      {
        name: "Pacagen",
        did: ["influencer dashboard and partnerships", "landing pages"],
      },
    ],
    screenshots: [
      {
        src: "/media/work/reyou-product.jpg",
        alt: "RE:YOU Dual-Path Hair Revival Serum",
      },
      {
        src: "/media/work/pacagen-products.jpg",
        alt: "Pacagen allergen sprays and related products",
      },
    ],
    art: "browser",
    tint: "glass",
    published: false,
  },
  {
    slug: "meandmine",
    company: "MEandMine",
    title: "Product Designer",
    years: "2025",
    tags: ["game design", "prototypes", "playtests"],
    summary:
      "Designed a learning-focused game for K–12, built interactive prototypes, and ran playtests.",
    did: [
      "Learning-focused game design for K–12",
      "Interactive prototypes",
      "User playtesting",
      "QA",
    ],
    screenshots: [
      {
        src: "/media/work/meandmine.jpg",
        alt: "Two tablets showing a card game and a dashboard",
      },
    ],
    art: "controller",
    tint: "pink",
    published: false,
  },
];

export type ProjectKind = "web" | "games" | "physical";

export interface Project {
  slug: string;
  title: string;
  date: string;
  year: number;
  kinds: ProjectKind[];
  tags: string[];
  line: string;
  role?: string;
  collaborators?: string[];
  honours?: string[];
  link?: { label: string; href: string };
  cover: { src: string; alt: string; width: number; height: number; position?: string };
  playPosition?: string;
  homeLayout?: "tall" | "wide" | "stack";
}

export const projects: Project[] = [
  {
    slug: "readme",
    title: "README",
    date: "Feb 2025, ongoing",
    year: 2025,
    kinds: ["web"],
    tags: ["web", "react", "typescript", "journaling", "nostalgia"],
    line: "My memories, filed on a desktop you can click around.",
    cover: {
      src: "/media/projects/readme.jpg",
      alt: "A pale blue desktop with hand-drawn icons and an open README window",
      width: 1920,
      height: 1147,
    },
    playPosition: "left",
    homeLayout: "wide",
  },
  {
    slug: "flow",
    title: "Flow",
    date: "May 2025",
    year: 2025,
    kinds: ["physical"],
    tags: ["led mapping", "madmapper", "weather api"],
    line: "A string of lights that moves with wind and sound.",
    link: {
      label: "Documentation",
      href: "https://www.notion.so/sangyu-chen/Final-Project-Documentation-Sangyu-1e98a61f6bb7805b8514ca5b9762fea0",
    },
    cover: {
      src: "/media/projects/flow.jpg",
      alt: "A hanging strand of glowing LED tubes in blue, orange and pink",
      width: 1279,
      height: 1611,
    },
    playPosition: "center",
  },
  {
    slug: "clouck",
    title: "Clouck",
    date: "Oct to Dec 2024",
    year: 2024,
    kinds: ["physical"],
    tags: ["clock design", "Arduino iot 33", "LED"],
    line: "A cloud that turns once a minute.",
    honours: ["Exhibited at HSNY, Dec 2024 to Jan 2025"],
    cover: {
      src: "/media/projects/clouck.jpg",
      alt: "A fluffy white cloud on a stand with strings of rain beads",
      width: 1920,
      height: 2218,
    },
    playPosition: "center 25%",
    homeLayout: "tall",
  },
  {
    slug: "rice",
    title: "RICE!!",
    date: "Mar to May 2024",
    year: 2024,
    kinds: ["games", "physical"],
    tags: ["unity", "c#", "teensy", "arcade", "alt ctrl"],
    line: "Sneak your veggies to the dog.",
    role: "Game/Unity development, C# programming",
    collaborators: ["Isabel Wu", "Steve Sun", "Max Sun"],
    honours: ["Accepted for MAGFest 2025 and alt.ctrl.GDC 2025"],
    link: { label: "Play on itch.io", href: "https://sangyu-chen.itch.io/rice" },
    cover: {
      src: "/media/projects/rice.jpg",
      alt: "White RICE arcade cabinet with a red and black bowl and chopsticks as the controller",
      width: 1280,
      height: 1707,
    },
    playPosition: "center 20%",
    homeLayout: "tall",
  },
  {
    slug: "sketch-booth",
    title: "Sketch Booth",
    date: "Mar to May 2024",
    year: 2024,
    kinds: ["web"],
    tags: ["javascript", "node.js", "socket.io", "database"],
    line: "A chatroom where your face becomes a wiggly drawing.",
    role: "Web development, backend development",
    collaborators: ["Shun Huang", "Iris Wu"],
    link: { label: "GitHub", href: "https://github.com/sysy2001/sketch-booth" },
    cover: {
      src: "/media/projects/sketch-booth.png",
      alt: "Sketch Booth app with a webcam panel and a grid of colorful line-drawn faces",
      width: 899,
      height: 512,
      position: "top",
    },
    playPosition: "right",
    homeLayout: "wide",
  },
  {
    slug: "dream",
    title: "Dream as they are DREAMS",
    date: "Apr to May 2024",
    year: 2024,
    kinds: ["web"],
    tags: ["web", "tracery.js", "bindery.js", "generative text"],
    line: "A dream journal that writes itself.",
    link: { label: "Play on itch.io", href: "https://sangyu-chen.itch.io/dreamjournal" },
    cover: {
      src: "/media/projects/dream.png",
      alt: "An open book spread with a generated dream written on the right page",
      width: 1452,
      height: 1040,
    },
    playPosition: "center",
  },
  {
    slug: "unlock",
    title: "Unlock",
    date: "Feb to Mar 2024",
    year: 2024,
    kinds: ["games"],
    tags: ["unity", "c#", "teensy", "2d art"],
    line: "Rookie detective, stubborn locker.",
    link: { label: "Play on itch.io", href: "https://sangyu-chen.itch.io/unlock" },
    cover: {
      src: "/media/projects/unlock.png",
      alt: "Pixel art bedroom with a brown dog, a desk and a locked purple chest",
      width: 950,
      height: 600,
    },
    playPosition: "30% center",
    homeLayout: "stack",
  },
  {
    slug: "pancake",
    title: "Make your own Pancake",
    date: "Feb 2024",
    year: 2024,
    kinds: ["web"],
    tags: ["javascript", "2d art"],
    line: "Matcha syrup, strawberry, duck on a stick.",
    cover: {
      src: "/media/projects/pancake.png",
      alt: "A stack of pancakes with matcha syrup, a strawberry and a duck on a stick",
      width: 1298,
      height: 1135,
    },
    playPosition: "center",
  },
  {
    slug: "solo-pong",
    title: "Solo Pong",
    date: "Oct to Dec 2023",
    year: 2023,
    kinds: ["physical"],
    tags: ["installation", "arduino iot 33"],
    line: "Table tennis that plays itself.",
    role: "Circuit design, interaction design, Arduino programming",
    collaborators: ["Pien Shyu"],
    cover: {
      src: "/media/projects/solo-pong.png",
      alt: "Two wooden paddles, a ball and their circuit boards on a blue table",
      width: 1500,
      height: 1125,
    },
    playPosition: "60% center",
    homeLayout: "stack",
  },
  {
    slug: "olivias-room",
    title: "Olivia’s Room",
    date: "Nov to Dec 2023",
    year: 2023,
    kinds: ["web"],
    tags: ["web", "three.js"],
    line: "A room where the shadows tell on you.",
    role: "3D graphics developer, interaction programmer",
    collaborators: ["Sonny Yan"],
    cover: {
      src: "/media/projects/olivias-room.png",
      alt: "A grey bedroom with a cat, a bed, and two large eye shapes casting shadows on the wall",
      width: 1920,
      height: 1388,
    },
    playPosition: "center",
  },
  {
    slug: "seeing-sound",
    title: "Seeing Sound",
    date: "Oct to Nov 2023",
    year: 2023,
    kinds: ["web"],
    tags: ["audio visualization", "javascript"],
    line: "Drop in a song, watch it draw.",
    link: { label: "Open the site", href: "https://sysy2001.github.io/AudioVisual/" },
    cover: {
      src: "/media/projects/seeing-sound.png",
      alt: "A black screen with a white scribble drawing surrounded by small colored dots",
      width: 1821,
      height: 1360,
    },
    playPosition: "center",
  },
];

export const homeProjects = projects.filter((project) => project.homeLayout);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectNeighbors(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return null;
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return {
    previous: { project: previous, index: (index - 1 + projects.length) % projects.length },
    next: { project: next, index: (index + 1) % projects.length },
  };
}

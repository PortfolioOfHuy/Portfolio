export const site = {
  name: "Le Huy",
  role: "Fullstack Developer",
  location: "Ho Chi Minh City, Vietnam",
  email: "lehuuhuy.forwork@gmail.com",
  github: "https://github.com/PortfolioOfHuy",
  avatar: "/avatar.jpg",
  bio: "I build reliable web products end to end — from database schemas and APIs to polished interfaces. I care about clear architecture, thoughtful UX, and code that teams can maintain.",
  headline: "Shipping fullstack products with clarity and craft.",
} as const;

export type Project = {
  title: string;
  description: string;
  tags: string[];
  url: string;
  year: string;
};

export const featuredProjects: Project[] = [
  {
    title: "King Limousine",
    description:
      "A premium limousine platform showcasing a luxury fleet, online booking, and reservation management — complete with integrated payments and a customer dashboard for the operations team.",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    url: "https://kinglimousine.vn",
    year: "2026",
  },
  {
    title: "Louis 13",
    description:
      "An online storefront bringing authentic Vietnamese banh mi to the Netherlands — with a streamlined product catalog, checkout flow, and Stripe-powered payments.",
    tags: ["Next.js", "PostgreSQL", "Stripe"],
    url: "https://louis13.nl",
    year: "2025",
  },
  {
    title: "Kalma Homes",
    description:
      "A portfolio and lead-generation site for an interior design studio in Malaysia — featuring project showcases, appointment booking, and client management tools.",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    url: "https://kalma-homes.com/",
    year: "2026",
  },
  {
    title: "Xe máy Quốc Sự",
    description:
      "Showroom for motorcycle in Vietnam",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    url: "https://xemayquocsu.com/",
    year: "2025",
  },
  {
    title: "Tuệ An Bag",
    description:
      "Online store for bags in Vietnam",
    tags: ["Next.js", "React", "TypeScript"],
    url: "http://tueanbag.vn/",
    year: "2025",
  },
];

export const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "AWS",
  "Git",
  "Python",
  "C#",
  "PHP",
  "Java",
] as const;

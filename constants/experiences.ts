export type Experience = {
  id: number;
  role: string;
  period: string;
  description: string;
  company: string;
  logo: string;
};

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Frontend Developer",
    period: "2025 – Present",
    description:
      "Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.",
    company: "Airbnb",
    logo: "/airbnb.svg",
  },
  {
    id: 2,
    role: "Frontend Developer",
    period: "2025 – Present",
    description:
      "Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.",
    company: "Dribbble",
    logo: "/dribbble.svg",
  },
  {
    id: 3,
    role: "Frontend Developer",
    period: "2025 – Present",
    description:
      "Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.",
    company: "Zoom",
    logo: "/zoom.svg",
  },
];
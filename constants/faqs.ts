export type FAQ = {
  id: number;
  question: string;
  answer: string;
};

export const faqs: FAQ[] = [
  {
    id: 1,
    question: "Do you work on freelance or remote projects?",
    answer: "Yes! I’m fully open to freelance and remote opportunities worldwide.",
  },
  {
    id: 2,
    question: "What technologies do you work with?",
    answer: "I mainly work with HTML, CSS, JavaScript, and frameworks like React, Next.js, and Vue. I also have experience using Tailwind CSS, TypeScript, and working with APIs.",
  },
  {
    id: 3,
    question: "Can you convert Figma or Sketch designs into code?",
    answer: "Absolutely! Pixel-perfect conversion from Figma/Sketch to clean, responsive code is one of my core strengths.",
  },
  {
    id: 4,
    question: "Do you collaborate with backend developers or teams?",
    answer: "Yes, I regularly work alongside backend teams and designers to deliver full-stack ready frontend solutions.",
  },
  {
    id: 5,
    question: "Are you available full-time right now?",
    answer: "Yes! I’m actively looking for new opportunities and available to start immediately.",
  },
];
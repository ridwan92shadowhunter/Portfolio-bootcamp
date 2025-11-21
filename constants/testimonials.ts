export type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: 5 | 4;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Pablo Stanley",
    role: "Product Manager",
    company: "Finovate",
    content:
      "Working with Edwin has been a fantastic experience. His attention to detail and commitment to quality are evident in every project. He consistently delivers results that exceed expectations, making him a valuable asset to any team.",
    rating: 5,
    avatar: "/avatar-1.png",
  },
  {
    id: 2,
    name: "Pablo Stanley",
    role: "Product Manager",
    company: "Finovate",
    content:
      "Edwin's expertise in frontend development is remarkable. He brings creativity and innovation to the table, ensuring that every project is not only functional but also visually appealing.",
    rating: 5,
    avatar: "/avatar-2.png",
  },
  {
    id: 3,
    name: "Pablo Stanley",
    role: "Product Manager",
    company: "Finovate",
    content:
      "Edwin's work ethic and dedication are truly inspiring. He approaches challenges with a positive attitude and consistently finds effective solutions.",
    rating: 5,
    avatar: "/avatar-3.png",
  },
  {
    id: 4,
    name: "Pablo Stanley",
    role: "Product Manager",
    company: "Finovate",
    content:
      "Edwin has a unique ability to transform complex ideas into user-friendly designs. His contributions have significantly enhanced our projects.",
    rating: 5,
    avatar: "/avatar-4.png",
  },
];
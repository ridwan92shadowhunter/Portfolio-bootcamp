import Navbar from "./home/partials/navbar";
import Hero from "./home/partials/hero";
import Marquee from "@/components/ui/marquee";
import AboutSection from "./home/partials/about-section";
import ToolsSection from "./home/partials/tools-section";
import ComparisonSection from "./home/partials/comparison-section";
import ProjectsSection from "./home/partials/projects-section";
import ExperienceSection from "./home/partials/experience-section";
import TestimonialsSection from "./home/partials/testimonials-section";
import FAQSection from "./home/partials/faq-section";
import ContactSection from "./home/partials/contact-section";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Marquee />
      <AboutSection />
      <ToolsSection />
      <ComparisonSection />
      <ProjectsSection />
      <ExperienceSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </div>
  );
};

export default Home;

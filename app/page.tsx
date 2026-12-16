import Image from "next/image";
import { PortfolioHero } from "./pages/portfolioHero";
import ActionLink from "./components/ActionLink";
import ExperienceSection from "./pages/experienceSection";
import Header from "./components/Header";
import ContactSection from "./pages/contactSection";
import EducationSection from "./pages/educationSection";
import Experience from "./pages/experienceSection";
import About from "./pages/aboutSection";
import Skills from "./pages/skillsSection";
import Footer from "./components/Footer";
import Projects from "./pages/projectsSection";

const projects = [
  {
    number: "01",
    title: "Predicting London House Prices",
    category: "MACHINE LEARNING · DATA SCIENCE",
    description:
      "Predicting monthly house prices across London's 33 boroughs, investigating market activity, CPI and Bank Rate, and comparing Ridge Regression, Random Forest and seasonal naive forecasting.",
    tags: ["Python", "Pandas", "Scikit-learn", "Regression"],
    github: "https://gitlab.com/YOUR_USERNAME/YOUR_REPOSITORY",
  },
  {
    number: "02",
    title: "Your Next Data Project",
    category: "DATA ANALYTICS",
    description:
      "Add your next project here, including the problem, analytical approach, key findings and outcome.",
    tags: ["Python", "SQL", "Visualisation"],
    github: "",
  },
];

export default function Home() {
  return (
    <main>
      <Header />
      <PortfolioHero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <EducationSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

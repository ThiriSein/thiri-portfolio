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

      <section id="projects" className="section light">
        <div className="container">
          <div className="section-label">03 / SELECTED WORK</div>
          <h2 className="section-heading">
            Featured <span>projects.</span>
          </h2>
          <p className="section-intro">
            A selection of my work in machine learning and data analysis.
          </p>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-visual">
                  <span>PROJECT / {project.number}</span>
                  <div className="visual-decoration">↗</div>
                </div>
                <div className="project-body">
                  <div className="project-category">{project.category}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      View Repository ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Experience />

      <EducationSection />

      <ContactSection />

      <footer className="footer">
        <div className="container footer-inner">
          <strong>
            THIRI SEIN<span>.</span>
          </strong>
          <p>Designed and built by Thiri Sein </p>
          <a href="#home">Back to Top ↑</a>
        </div>
      </footer>
    </main>
  );
}

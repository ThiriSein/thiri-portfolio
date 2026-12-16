import "../styles/Projects.css";
interface ProjectItem {
  number: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
}

const projects: ProjectItem[] = [
  {
    number: "01",
    category: "Machine Learning / MSc Dissertation",
    title: "London House-Price Forecasting",
    description:
      "Developed a machine learning model to forecast house prices across 33 London boroughs using historical housing and economic data. Engineered lagged and seasonal features and compared Ridge Regression and Random Forest against a seasonal naïve baseline. Achieved a mean absolute error of £8,131, reducing prediction error by 42% compared with the baseline in the 2018 evaluation.",
    tags: [
      "Python",
      "Pandas",
      "Machine Learning",
      "Ridge Regression",
      "Random Forest",
      "Time Series Forecasting",
      "Feature Engineering",
    ],
    github: "https://github.com/ThiriSein/london-housing-market-forecasting-ml",
  },
  {
    number: "02",
    category: "Big Data / Environmental Analytics",
    title: "Environmental Monitoring & Risk Analysis",
    description:
      "Analysed approximately 254,000 sensor records from three poultry-farm monitoring stations to investigate environmental conditions. Identified patterns in air quality, humidity and noise across locations, translating findings into risk summaries and practical recommendations while accounting for data limitations.",
    tags: [
      "Big Data",
      "Data Analysis",
      "Environmental Monitoring",
      "Sensor Data",
      "Risk Analysis",
      "Exploratory Data Analysis",
    ],
    github: "",
  },
  {
    number: "03",
    category: "Web Development / Personal Project",
    title: "Personal Portfolio Website",
    description:
      "Designed and developed a personal portfolio website to showcase my professional experience, technical skills and projects in software development, data science and machine learning. Built with Next.js and TypeScript using reusable components, responsive layouts and a clean, modern interface.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "UI/UX",
    ],
    github: "https://github.com/ThiriSein/thiri-portfolio",
  },
  {
    number: "04",
    category: "Mobile Development / E-Commerce",
    title: "E-Commerce Mobile Application",
    description:
      "Developed a mobile shopping application using React Native and Firebase. Built dedicated customer and administrator interfaces, integrating drawer, stack and tab navigation to provide an intuitive shopping experience.",
    tags: [
      "React Native",
      "JavaScript",
      "Firebase",
      "Mobile Development",
      "React Navigation",
      "E-Commerce",
    ],
    github: "https://github.com/ThiriSein/E-commerce-App",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section light">
      <div className="container">
        <div className="section-label">03 / SELECTED WORK</div>

        <h2 className="section-heading">
          Featured <span>Projects.</span>
        </h2>

        <p className="section-intro">
          A selection of my academic and personal projects across machine
          learning, data analytics and modern web development.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-header">
                <span className="project-number">{project.number}.</span>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-arrow"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <span aria-hidden="true">{"\u2197\uFE0E"}</span>
                  </a>
                )}
              </div>

              <div className="project-category">{project.category}</div>

              <h3 className="project-title">{project.title}</h3>

              <p className="project-description">{project.description}</p>

              <div className="project-footer">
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
  );
}

import "../styles/Experience.css";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Technical Lead",
    company: "UWE Computer Science Society AI Hackathon",
    period: "Nov 2026",
    location: "Bristol, United Kingdom",
    responsibilities: [
      "Provided technical guidance to students during a 24-hour AI hackathon focused on a Bristol housing data challenge.",
      "Supported participants with technology selection, data analysis and project submission priorities.",
      "Provided emotional support and encouragement to participants, helping them manage stress, maintain confidence and stay motivated under tight deadlines.",
      "Helped the team identify a backup solution when a critical code file became unavailable close to the submission deadline.",
      "Fostered a positive and inclusive team environment through active listening, empathy and collaborative problem-solving.",
    ],
    technologies: [
      "Artificial Intelligence",
      "Data Analysis",
      "Technical Leadership",
      "Problem Solving",
      "Team Collaboration",
    ],
  },
  {
    role: "Junior Developer",
    company: "Metateam Myanmar",
    period: "Sep 2022 – Sep 2024",
    location: "Yangon, Myanmar",
    responsibilities: [
      "Developed and maintained responsive web applications using React and Next.js for hospital, task and employee management systems.",
      "Built internal tools using React, TypeScript and MongoDB, and worked on applications backed by MySQL.",
      "Collaborated with cross-functional teams to identify requirements and prioritise features.",
      "Conducted code reviews and provided constructive feedback to improve code quality and maintainability.",
      "Developed and executed unit tests and performed system testing to ensure software reliability.",
      "Investigated and resolved software defects across web and mobile applications.",
      "Contributed to React Native mobile applications and supported iOS deployment to the Apple App Store.",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "React Native",
      "MySQL",
      "MongoDB",
      "Unit Testing",
      "System Testing",
      "iOS Deployment",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Signal Base Myanmar",
    period: "Jun 2020 – Jul 2020",
    location: "Yangon, Myanmar",
    responsibilities: [
      "Created flowcharts to visualise and document software processes and application logic.",
      "Applied PHP fundamentals to complete introductory software development tasks.",
      "Used logical reasoning to analyse problems, identify patterns and develop solutions.",
      "Evaluated different approaches and potential outcomes to improve technical decision-making.",
    ],
    technologies: [
      "PHP",
      "Flowcharts",
      "Programming Fundamentals",
      "Logical Reasoning",
      "Problem Solving",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section pale">
      <div className="container">
        <div className="section-label">04 / My Experience</div>

        <h2 className="section-heading">
          Professional <span>Experience.</span>
        </h2>

        <p className="section-intro">
          My professional journey spans web and mobile application development,
          software testing and technical leadership, with two years of industry
          experience building real-world software solutions.
        </p>

        <div className="experience-timeline">
          {experiences.map((experience) => (
            <article
              className="experience-item"
              key={`${experience.role}-${experience.period}`}
            >
              <div className="experience-dot" />

              <div className="experience-card">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-role">{experience.role}</h3>

                    <p className="experience-company">{experience.company}</p>

                    <p className="experience-location">{experience.location}</p>
                  </div>

                  <span className="experience-period">{experience.period}</span>
                </div>

                <ul className="experience-responsibilities">
                  {experience.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="experience-technologies">
                  {experience.technologies.map((technology) => (
                    <span key={technology} className="experience-tag">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

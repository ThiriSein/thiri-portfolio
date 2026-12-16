const skills = [
  {
    category: "Programming Languages",
    items: ["Python", "SQL", "JavaScript", "TypeScript", "PHP", "Kotlin"],
  },
  {
    category: "Web & Mobile Development",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Laravel",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    category: "Databases & Backend Services",
    items: ["MySQL", "SQLite", "MongoDB", "Firebase"],
  },
  {
    category: "Data Analysis & Visualisation",
    items: [
      "Excel",
      "PowerBI",
      "pandas",
      "NumPy",
      "Exploratory Data Analysis",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    category: "Machine Learning & Forecasting",
    items: [
      "scikit-learn",
      "Feature Engineering",
      "Ridge Regression",
      "Random Forest",
      "Time-Series Validation",
      "Model Evaluation",
    ],
  },
  {
    category: "Version Control & Deployment",
    items: ["Git", "GitHub", "GitLab", "Docker", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section pale">
      <div className="container">
        <div className="section-label">02 / MY TOOLKIT</div>
        <h2 className="section-heading">
          Technical <span>skills.</span>
        </h2>
        <p className="section-intro">
          Technologies and methods I use to build web and mobile apps, analyse
          data, and develop predictive models.
        </p>
        <div className="skills-grid">
          {skills.map((group) => (
            <div className="skill-card" key={group.category}>
              <h3>{group.category}</h3>
              <div className="tags">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

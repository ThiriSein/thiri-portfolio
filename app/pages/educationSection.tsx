const education = [
  {
    qualification: "MSc Data Science",
    institution: "University of West of England, Bristol (UWE)",
    year: "2026",
  },
  {
    qualification: "BSc Computer Science",
    institution: "University of Computer Studies, Yangon (UCSY)",
    year: "2024",
  },
  {
    qualification: "Diploma in Business Management and Entrepreneurship",
    institution: "Strategy First International College",
    year: "2022",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="section light">
      <div className="container">
        <div className="section-label">05 / My Education</div>

        <h2 className="section-heading">
          Education and <span>Certificates.</span>
        </h2>

        <div className="education-list">
          {education.map(({ qualification, institution, year }) => (
            <article className="education-row" key={qualification}>
              <div className="education-details">
                <h3>{qualification}</h3>
                <p>{institution}</p>
              </div>

              <p className="education-year">{year} </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

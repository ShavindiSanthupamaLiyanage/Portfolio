// src/pages/Resume.tsx
import { motion } from "framer-motion";
import "../style/resume.css";

const Resume = () => {
  const experiences = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      company: "TechFlow Solutions",
      period: "2022 - Present",
      description: "Led development of responsive web applications using React and TypeScript. Improved application performance by 40% and mentored junior developers.",
      achievements: [
        "Architected and built a complex dashboard serving 10K+ users",
        "Implemented automated testing reducing bugs by 60%",
        "Led team of 4 developers on major product redesign"
      ]
    },
    {
      id: 2,
      title: "Full-Stack Developer",
      company: "Digital Innovations Inc",
      period: "2021 - 2022",
      description: "Developed end-to-end web solutions using MERN stack. Collaborated with design teams to create pixel-perfect user interfaces.",
      achievements: [
        "Built REST APIs handling 1M+ requests daily",
        "Reduced page load times by 50% through optimization",
        "Integrated payment systems and third-party APIs"
      ]
    },
    {
      id: 3,
      title: "Junior Web Developer",
      company: "StartupHub",
      period: "2020 - 2021",
      description: "Contributed to various client projects, focusing on frontend development and user experience improvements.",
      achievements: [
        "Converted 15+ designs to responsive web pages",
        "Improved website accessibility scores to 95+",
        "Collaborated on 8 successful product launches"
      ]
    }
  ];

  const education = [
    {
      id: 1,
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Technology",
      period: "2016 - 2020",
      details: "Graduated Magna Cum Laude with focus on Software Engineering and Human-Computer Interaction"
    },
    {
      id: 2,
      degree: "Full-Stack Web Development Bootcamp",
      institution: "CodeAcademy Pro",
      period: "2019",
      details: "Intensive 6-month program covering modern web development technologies and best practices"
    }
  ];

  return (
    <div className="resume-page">
      <div className="resume-container">
        {/* Header */}
        <motion.section 
          className="resume-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="resume-header__title">Resume</h1>
          <p className="resume-header__subtitle">
            A comprehensive overview of my professional journey and achievements
          </p>
          <motion.button 
            className="resume-header__download-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download PDF
          </motion.button>
        </motion.section>

        {/* Experience Section */}
        <motion.section 
          className="resume-experience"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="resume-section__title">Professional Experience</h2>
          <div className="resume-timeline">
            {experiences.map((exp, index) => (
              <motion.div 
                key={exp.id}
                className="resume-timeline__item"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="resume-timeline__marker"></div>
                <div className="resume-timeline__content">
                  <div className="resume-experience__header">
                    <h3 className="resume-experience__title">{exp.title}</h3>
                    <div className="resume-experience__company">{exp.company}</div>
                    <div className="resume-experience__period">{exp.period}</div>
                  </div>
                  <p className="resume-experience__description">{exp.description}</p>
                  <ul className="resume-experience__achievements">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="resume-experience__achievement">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education Section */}
        <motion.section 
          className="resume-education"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="resume-section__title">Education</h2>
          <div className="resume-education__grid">
            {education.map((edu, index) => (
              <motion.div 
                key={edu.id}
                className="resume-education__card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <h3 className="resume-education__degree">{edu.degree}</h3>
                <div className="resume-education__institution">{edu.institution}</div>
                <div className="resume-education__period">{edu.period}</div>
                <p className="resume-education__details">{edu.details}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Skills Highlight */}
        <motion.section 
          className="resume-skills-highlight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="resume-skills-highlight__content">
            <h2 className="resume-skills-highlight__title">Core Competencies</h2>
            <div className="resume-skills-highlight__tags">
              {["React", "TypeScript", "Node.js", "Python", "AWS", "Docker", "GraphQL", "MongoDB"].map((skill, index) => (
                <motion.span 
                  key={skill}
                  className="resume-skills-highlight__tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Resume;
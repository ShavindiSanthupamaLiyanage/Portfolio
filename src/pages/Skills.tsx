// src/pages/Skills.tsx
import { motion } from "framer-motion";
import { useState } from "react";
import "../style/Skills.css"; // Assuming you have a CSS file for styles

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const skillCategories = [
    {
      id: "frontend",
      title: "Frontend Development",
      icon: "🎨",
      skills: [
        { name: "React", level: 95, experience: "4 years" },
        { name: "TypeScript", level: 90, experience: "3 years" },
        { name: "JavaScript (ES6+)", level: 95, experience: "4 years" },
        { name: "HTML5 & CSS3", level: 98, experience: "5 years" },
        { name: "Tailwind CSS", level: 85, experience: "2 years" },
        { name: "Framer Motion", level: 80, experience: "2 years" }
      ]
    },
    {
      id: "backend",
      title: "Backend Development",
      icon: "⚙️",
      skills: [
        { name: "Node.js", level: 88, experience: "3 years" },
        { name: "Express.js", level: 85, experience: "3 years" },
        { name: "Python", level: 80, experience: "2 years" },
        { name: "PostgreSQL", level: 85, experience: "3 years" },
        { name: "MongoDB", level: 82, experience: "2 years" },
        { name: "REST APIs", level: 90, experience: "3 years" }
      ]
    },
    {
      id: "tools",
      title: "Tools & Technologies",
      icon: "🛠️",
      skills: [
        { name: "Git & GitHub", level: 92, experience: "4 years" },
        { name: "Docker", level: 75, experience: "2 years" },
        { name: "AWS", level: 70, experience: "1 year" },
        { name: "Webpack", level: 80, experience: "2 years" },
        { name: "Jest & Testing", level: 85, experience: "2 years" },
        { name: "Figma", level: 88, experience: "3 years" }
      ]
    }
  ];

  const softSkills = [
    { name: "Problem Solving", description: "Analytical thinking and creative solution design" },
    { name: "Team Collaboration", description: "Effective communication and agile methodologies" },
    { name: "Project Management", description: "Planning, execution, and delivery of complex projects" },
    { name: "Continuous Learning", description: "Staying updated with latest technologies and best practices" },
    { name: "Leadership", description: "Mentoring junior developers and leading technical initiatives" },
    { name: "Communication", description: "Clear technical documentation and client presentations" }
  ];

  const allSkills = skillCategories.flatMap(category => 
    category.skills.map(skill => ({ ...skill, category: category.id }))
  );

  const filteredSkills = activeCategory === "all" 
    ? allSkills 
    : allSkills.filter(skill => skill.category === activeCategory);

  return (
    <div className="skills-page">
      <div className="skills-container">
        {/* Header */}
        <motion.section 
          className="skills-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="skills-header__title">Skills & Expertise</h1>
          <p className="skills-header__subtitle">
            A comprehensive overview of my technical skills and professional competencies
          </p>
        </motion.section>

        {/* Category Filter */}
        <motion.section 
          className="skills-filters"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="skills-filters__container">
            <motion.button
              className={`skills-filter__btn ${activeCategory === "all" ? "skills-filter__btn--active" : ""}`}
              onClick={() => setActiveCategory("all")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              All Skills
            </motion.button>
            {skillCategories.map((category) => (
              <motion.button
                key={category.id}
                className={`skills-filter__btn ${activeCategory === category.id ? "skills-filter__btn--active" : ""}`}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="skills-filter__icon">{category.icon}</span>
                {category.title}
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Skills Grid */}
        <motion.section 
          className="skills-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="skills-grid__container">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={`${skill.name}-${skill.category}`}
                className="skills-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="skills-card__header">
                  <h3 className="skills-card__name">{skill.name}</h3>
                  <span className="skills-card__experience">{skill.experience}</span>
                </div>
                <div className="skills-card__progress-container">
                  <div className="skills-card__progress-bar">
                    <motion.div 
                      className="skills-card__progress-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    />
                  </div>
                  <span className="skills-card__level">{skill.level}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Soft Skills */}
        <motion.section 
          className="soft-skills"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="soft-skills__title">Professional Skills</h2>
          <div className="soft-skills__grid">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="soft-skills__card"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="soft-skills__name">{skill.name}</h3>
                <p className="soft-skills__description">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Skills Summary */}
        <motion.section 
          className="skills-summary"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="skills-summary__content">
            <h2 className="skills-summary__title">Continuous Growth</h2>
            <p className="skills-summary__description">
              I believe in lifelong learning and constantly expanding my skill set. Currently exploring 
              advanced React patterns, cloud architecture, and machine learning integrations to stay 
              at the forefront of technology.
            </p>
            <div className="skills-summary__stats">
              <div className="skills-summary__stat">
                <div className="skills-summary__stat-number">18+</div>
                <div className="skills-summary__stat-label">Technologies</div>
              </div>
              <div className="skills-summary__stat">
                <div className="skills-summary__stat-number">4+</div>
                <div className="skills-summary__stat-label">Years Experience</div>
              </div>
              <div className="skills-summary__stat">
                <div className="skills-summary__stat-number">50+</div>
                <div className="skills-summary__stat-label">Projects Completed</div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Skills;
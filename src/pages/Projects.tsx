// src/pages/Projects.tsx
import { motion } from "framer-motion";
import { useState } from "react";
import "../style/projects.css";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "fullstack",
      description: "A modern e-commerce platform with real-time inventory management, payment processing, and admin dashboard.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      category: "frontend",
      description: "Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "TypeScript", "Firebase", "Framer Motion"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      id: 3,
      title: "Weather Dashboard",
      category: "frontend",
      description: "Interactive weather dashboard with location-based forecasts, historical data visualization, and severe weather alerts.",
      image: "/api/placeholder/400/250",
      technologies: ["Vue.js", "Chart.js", "OpenWeather API"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 4,
      title: "REST API Service",
      category: "backend",
      description: "Scalable REST API with authentication, rate limiting, and comprehensive documentation for a social media platform.",
      image: "/api/placeholder/400/250",
      technologies: ["Node.js", "Express", "PostgreSQL", "JWT"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 5,
      title: "Portfolio Website",
      category: "frontend",
      description: "Responsive portfolio website with smooth animations, dark mode support, and optimized performance.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Framer Motion", "CSS3"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      id: 6,
      title: "Chat Application",
      category: "fullstack",
      description: "Real-time chat application with private messaging, group chats, file sharing, and emoji reactions.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Socket.io", "Express", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    }
  ];

  const filters = [
    { key: "all", label: "All Projects" },
    { key: "frontend", label: "Frontend" },
    { key: "backend", label: "Backend" },
    { key: "fullstack", label: "Full Stack" }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="projects-page">
      <div className="projects-container">
        {/* Header */}
        <motion.section 
          className="projects-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="projects-header__title">My Projects</h1>
          <p className="projects-header__subtitle">
            A showcase of my work spanning web applications, APIs, and innovative solutions
          </p>
        </motion.section>

        {/* Filter Tabs */}
        <motion.section 
          className="projects-filters"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="projects-filters__container">
            {filters.map((filter) => (
              <motion.button
                key={filter.key}
                className={`projects-filter__btn ${
                  activeFilter === filter.key ? "projects-filter__btn--active" : ""
                }`}
                onClick={() => setActiveFilter(filter.key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Projects Grid */}
        <motion.section 
          className="projects-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="projects-grid__container">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className={`projects-card ${project.featured ? "projects-card--featured" : ""}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <div className="projects-card__image-wrapper">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="projects-card__image"
                  />
                  <div className="projects-card__overlay">
                    <div className="projects-card__links">
                      <a href={project.liveUrl} className="projects-card__link">
                        Live Demo
                      </a>
                      <a href={project.githubUrl} className="projects-card__link">
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="projects-card__content">
                  <div className="projects-card__header">
                    <h3 className="projects-card__title">{project.title}</h3>
                    {project.featured && (
                      <span className="projects-card__featured-badge">Featured</span>
                    )}
                  </div>
                  
                  <p className="projects-card__description">{project.description}</p>
                  
                  <div className="projects-card__technologies">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="projects-card__tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Projects;
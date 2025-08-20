import { motion } from "framer-motion";
import "../style/about.css";

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        {/* Hero Section */}
        <motion.section 
          className="about-hero"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-hero__content">
            <motion.div 
              className="about-hero__image-wrapper"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img 
                src="/api/placeholder/300/300" 
                alt="Profile" 
                className="about-hero__image"
              />
              <div className="about-hero__image-glow"></div>
            </motion.div>
            
            <div className="about-hero__text">
              <motion.h1 
                className="about-hero__title"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Hello, I'm <span className="about-hero__name">Alex Johnson</span>
              </motion.h1>
              
              <motion.p 
                className="about-hero__subtitle"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Full-Stack Developer & UI/UX Enthusiast
              </motion.p>
              
              <motion.p 
                className="about-hero__description"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Passionate about creating beautiful, functional web experiences that solve real-world problems. 
                I combine technical expertise with creative design to build applications that users love.
              </motion.p>
            </div>
          </div>
        </motion.section>

        {/* Story Section */}
        <motion.section 
          className="about-story"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="about-story__title">My Story</h2>
          <div className="about-story__content">
            <p className="about-story__paragraph">
              My journey into web development began during my computer science studies, where I discovered 
              the perfect blend of logical problem-solving and creative expression. What started as curiosity 
              about how websites work evolved into a passion for crafting digital experiences.
            </p>
            <p className="about-story__paragraph">
              Over the past 4 years, I've had the privilege of working with startups and established companies, 
              helping them bring their digital visions to life. From responsive web applications to complex 
              data visualization tools, I thrive on turning ideas into reality.
            </p>
            <p className="about-story__paragraph">
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
              or sharing knowledge through technical writing. I believe in continuous learning and staying 
              ahead of the curve in this ever-evolving field.
            </p>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section 
          className="about-values"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="about-values__title">What I Believe In</h2>
          <div className="about-values__grid">
            <motion.div 
              className="about-values__card"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="about-values__icon">🎨</div>
              <h3 className="about-values__card-title">Design-First Approach</h3>
              <p className="about-values__card-description">
                Every line of code should serve a purpose and contribute to an exceptional user experience.
              </p>
            </motion.div>
            
            <motion.div 
              className="about-values__card"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="about-values__icon">⚡</div>
              <h3 className="about-values__card-title">Performance Matters</h3>
              <p className="about-values__card-description">
                Fast, efficient applications that respect users' time and device resources.
              </p>
            </motion.div>
            
            <motion.div 
              className="about-values__card"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="about-values__icon">🤝</div>
              <h3 className="about-values__card-title">Collaboration</h3>
              <p className="about-values__card-description">
                The best solutions emerge from diverse perspectives and open communication.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section 
          className="about-stats"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="about-stats__grid">
            <div className="about-stats__item">
              <div className="about-stats__number">50+</div>
              <div className="about-stats__label">Projects Completed</div>
            </div>
            <div className="about-stats__item">
              <div className="about-stats__number">4+</div>
              <div className="about-stats__label">Years Experience</div>
            </div>
            <div className="about-stats__item">
              <div className="about-stats__number">25+</div>
              <div className="about-stats__label">Happy Clients</div>
            </div>
            <div className="about-stats__item">
              <div className="about-stats__number">15+</div>
              <div className="about-stats__label">Technologies</div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;
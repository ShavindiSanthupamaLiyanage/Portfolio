// src/pages/Contact.tsx
import { motion } from "framer-motion";
import { useState } from "react";
import "../style/contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 3 seconds
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "alex.johnson@example.com",
      link: "mailto:alex.johnson@example.com"
    },
    {
      icon: "📱",
      title: "Phone",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: "📍",
      title: "Location",
      value: "San Francisco, CA",
      link: "#"
    },
    {
      icon: "💼",
      title: "LinkedIn",
      value: "linkedin.com/in/alexjohnson",
      link: "https://linkedin.com/in/alexjohnson"
    }
  ];

  return (
    <div className="contact-page">
      <div className="contact-container">
        {/* Header */}
        <motion.section 
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="contact-header__title">Get In Touch</h1>
          <p className="contact-header__subtitle">
            Let's discuss your project or just say hello. I'm always open to new opportunities 
            and interesting conversations.
          </p>
        </motion.section>

        <div className="contact-content">
          {/* Contact Form */}
          <motion.section 
            className="contact-form-section"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="contact-form__container">
              <h2 className="contact-form__title">Send me a message</h2>
              
              {submitStatus === 'success' && (
                <motion.div 
                  className="contact-form__success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  ✨ Thank you! Your message has been sent successfully.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="name" className="contact-form__label">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="contact-form__input"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div className="contact-form__field">
                    <label htmlFor="email" className="contact-form__label">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="contact-form__input"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="contact-form__field">
                  <label htmlFor="subject" className="contact-form__label">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="contact-form__input"
                    placeholder="What's this about?"
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="message" className="contact-form__label">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="contact-form__textarea"
                    placeholder="Tell me about your project or just say hello..."
                  />
                </div>

                <motion.button
                  type="submit"
                  className="contact-form__submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isSubmitting ? (
                    <>
                      <span className="contact-form__spinner"></span>
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </motion.button>
              </form>
            </div>
          </motion.section>

          {/* Contact Info */}
          <motion.section 
            className="contact-info-section"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="contact-info__title">Contact Information</h2>
            <p className="contact-info__description">
              Feel free to reach out through any of these channels. I typically respond 
              within 24 hours.
            </p>

            <div className="contact-info__list">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.title}
                  href={info.link}
                  className="contact-info__item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 5, scale: 1.02 }}
                >
                  <div className="contact-info__icon">{info.icon}</div>
                  <div className="contact-info__content">
                    <div className="contact-info__label">{info.title}</div>
                    <div className="contact-info__value">{info.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="contact-social">
              <h3 className="contact-social__title">Follow me</h3>
              <div className="contact-social__links">
                {[
                  { name: 'GitHub', icon: '🐙', url: '#' },
                  { name: 'Twitter', icon: '🐦', url: '#' },
                  { name: 'LinkedIn', icon: '💼', url: '#' },
                  { name: 'Instagram', icon: '📸', url: '#' }
                ].map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    className="contact-social__link"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <span className="contact-social__icon">{social.icon}</span>
                    <span className="contact-social__name">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default Contact;
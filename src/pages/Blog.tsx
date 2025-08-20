// src/pages/Blog.tsx
import { motion } from "framer-motion";
import { useState } from "react";
import "../style/blog.css";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const blogPosts = [
    {
      id: 1,
      title: "Building Scalable React Applications with TypeScript",
      excerpt: "Learn how to structure large React applications using TypeScript, best practices for component architecture, and advanced patterns for maintainable code.",
      category: "React",
      date: "2024-01-15",
      readTime: "8 min read",
      image: "/api/placeholder/400/250",
      featured: true,
      tags: ["React", "TypeScript", "Architecture"]
    },
    {
      id: 2,
      title: "Mastering CSS Grid and Flexbox in 2024",
      excerpt: "A comprehensive guide to modern CSS layout techniques, including practical examples and real-world use cases for Grid and Flexbox.",
      category: "CSS",
      date: "2024-01-08",
      readTime: "6 min read",
      image: "/api/placeholder/400/250",
      featured: true,
      tags: ["CSS", "Layout", "Frontend"]
    },
    {
      id: 3,
      title: "API Design Best Practices for Modern Web Applications",
      excerpt: "Explore RESTful API design principles, authentication strategies, and how to build APIs that scale with your application needs.",
      category: "Backend",
      date: "2024-01-01",
      readTime: "10 min read",
      image: "/api/placeholder/400/250",
      featured: false,
      tags: ["API", "Backend", "REST"]
    },
    {
      id: 4,
      title: "Advanced JavaScript Patterns and Techniques",
      excerpt: "Dive deep into JavaScript's advanced features, including closures, prototypes, async/await patterns, and functional programming concepts.",
      category: "JavaScript",
      date: "2023-12-20",
      readTime: "12 min read",
      image: "/api/placeholder/400/250",
      featured: false,
      tags: ["JavaScript", "Patterns", "Advanced"]
    },
    {
      id: 5,
      title: "Optimizing Web Performance: A Complete Guide",
      excerpt: "Learn essential techniques for improving website performance, from image optimization to code splitting and caching strategies.",
      category: "Performance",
      date: "2023-12-10",
      readTime: "15 min read",
      image: "/api/placeholder/400/250",
      featured: true,
      tags: ["Performance", "Optimization", "Web"]
    },
    {
      id: 6,
      title: "Getting Started with Docker for Web Developers",
      excerpt: "A beginner-friendly introduction to containerization with Docker, including practical examples for web development workflows.",
      category: "DevOps",
      date: "2023-12-01",
      readTime: "7 min read",
      image: "/api/placeholder/400/250",
      featured: false,
      tags: ["Docker", "DevOps", "Containers"]
    }
  ];

  const categories = ["all", "React", "JavaScript", "CSS", "Backend", "Performance", "DevOps"];

  const filteredPosts = activeCategory === "all" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const featuredPosts = blogPosts.filter(post => post.featured);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="blog-page">
      <div className="blog-container">
        {/* Header */}
        <motion.section 
          className="blog-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="blog-header__title">Blog</h1>
          <p className="blog-header__subtitle">
            Thoughts, tutorials, and insights about web development, technology trends, 
            and everything in between.
          </p>
        </motion.section>

        {/* Featured Posts */}
        <motion.section 
          className="blog-featured"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="blog-featured__title">Featured Articles</h2>
          <div className="blog-featured__grid">
            {featuredPosts.slice(0, 3).map((post, index) => (
              <motion.article
                key={post.id}
                className="blog-featured__card"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="blog-featured__image-wrapper">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="blog-featured__image"
                  />
                  <div className="blog-featured__overlay">
                    <span className="blog-featured__category">{post.category}</span>
                  </div>
                </div>
                
                <div className="blog-featured__content">
                  <div className="blog-featured__meta">
                    <span className="blog-featured__date">{formatDate(post.date)}</span>
                    <span className="blog-featured__read-time">{post.readTime}</span>
                  </div>
                  
                  <h3 className="blog-featured__title-text">{post.title}</h3>
                  <p className="blog-featured__excerpt">{post.excerpt}</p>
                  
                  <div className="blog-featured__tags">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="blog-featured__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* Category Filter */}
        <motion.section 
          className="blog-filters"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="blog-filters__container">
            {categories.map((category) => (
              <motion.button
                key={category}
                className={`blog-filter__btn ${
                  activeCategory === category ? "blog-filter__btn--active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* All Posts */}
        <motion.section 
          className="blog-posts"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="blog-posts__grid">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                className="blog-post__card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="blog-post__image-wrapper">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="blog-post__image"
                  />
                  <div className="blog-post__overlay">
                    <span className="blog-post__category">{post.category}</span>
                    {post.featured && (
                      <span className="blog-post__featured-badge">Featured</span>
                    )}
                  </div>
                </div>
                
                <div className="blog-post__content">
                  <div className="blog-post__meta">
                    <span className="blog-post__date">{formatDate(post.date)}</span>
                    <span className="blog-post__read-time">{post.readTime}</span>
                  </div>
                  
                  <h3 className="blog-post__title">{post.title}</h3>
                  <p className="blog-post__excerpt">{post.excerpt}</p>
                  
                  <div className="blog-post__footer">
                    <div className="blog-post__tags">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="blog-post__tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <motion.button 
                      className="blog-post__read-more"
                      whileHover={{ x: 5 }}
                    >
                      Read More →
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* Newsletter Signup */}
        <motion.section 
          className="blog-newsletter"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="blog-newsletter__content">
            <h2 className="blog-newsletter__title">Stay Updated</h2>
            <p className="blog-newsletter__description">
              Subscribe to get notified when I publish new articles about web development, 
              technology trends, and coding best practices.
            </p>
            <form className="blog-newsletter__form">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="blog-newsletter__input"
              />
              <motion.button 
                type="submit"
                className="blog-newsletter__button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Blog;
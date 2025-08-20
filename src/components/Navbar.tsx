// src/components/Navbar.tsx
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import '../style/navbar.css'

const navItems = [
  { path: "/", label: "About" },
  { path: "/resume", label: "Resume" },
  { path: "/projects", label: "Projects" },
  { path: "/skills", label: "Skills" },
  { path: "/contact", label: "Contact" },
  { path: "/blog", label: "Blog" },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="primary-navigation">
      <div className="navigation-container">
        <ul className="navigation-menu">
          {navItems.map((item) => (
            <li key={item.path} className="navigation-item">
              <Link
                to={item.path}
                className={`navigation-link ${
                  location.pathname === item.path
                    ? "navigation-link--active"
                    : ""
                }`}
              >
                <span className="navigation-link__text">{item.label}</span>
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="navigation-link__indicator"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
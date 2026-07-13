import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import "./Navbar.css";
import logo from "../../assets/images/hs-logo.png";
import resumePDF from "../../assets/resume.pdf";

const navLinks = [
  { name: "About", path: "#about" },
  { name: "Skills", path: "#skills" },
  { name: "Projects", path: "#projects" },
  { name: "Experience", path: "#experience" },
  { name: "Achievements", path: "#achievements" },
  { name: "Contact", path: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, x: "100%" },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", damping: 20, stiffness: 100 },
    },
    exit: {
      opacity: 0,
      x: "100%",
      transition: { type: "spring", damping: 25, stiffness: 120 },
    },
  };

  return (
    <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Link to="/" className="nav-logo" onClick={closeMobileMenu}>
            <img src={logo} alt="HS Logo" className="logo-image" />

            <span className="logo-text">
              Harshith <span className="logo-accent">Sai</span>
            </span>
          </Link>
        </motion.div>

        <motion.nav
          className="desktop-nav"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="nav-links">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.path}
                className="nav-item"
                variants={itemVariants}
              >
                {link.name}
              </motion.a>
            ))}
          </div>
          <motion.a
            href={resumePDF}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Resume
          </motion.a>
        </motion.nav>

        <motion.button
          className="mobile-toggle"
          onClick={toggleMobileMenu}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          aria-label="Toggle Navigation"
        >
          {isMobileMenuOpen ? <HiX /> : <HiMenuAlt3 />}
        </motion.button>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              className="mobile-nav"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.path}
                  className="nav-item"
                  onClick={closeMobileMenu}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, ease: "easeOut" }}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href={resumePDF}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                onClick={closeMobileMenu}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1, ease: "easeOut" }}
              >
                Resume
              </motion.a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;

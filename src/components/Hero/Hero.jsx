import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaReact, FaNodeJs, FaBrain, FaDatabase } from "react-icons/fa";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import "./Hero.css";
import profileImage from "../../assets/images/profile.png";
import resumePDF from "../../assets/resume.pdf";

const Hero = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const roles = [
    "Full Stack Developer",
    "Machine Learning Enthusiast",
    "Product Builder",
    "Electrical Engineer",
  ];

  useEffect(() => {
    let ticker = setTimeout(() => {
      handleTyping();
    }, typingSpeed);
    return () => clearTimeout(ticker);
  }, [text, isDeleting]);

  const handleTyping = () => {
    const i = loopNum % roles.length;
    const fullText = roles[i];

    setText(
      isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1),
    );

    setTypingSpeed(isDeleting ? 40 : 100);

    if (!isDeleting && text === fullText) {
      setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(400);
    }
  };

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const xPos = e.clientX / innerWidth - 0.5;
    const yPos = e.clientY / innerHeight - 0.5;

    mouseX.set(xPos);
    mouseY.set(yPos);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section className="hero-section" id="home" onMouseMove={handleMouseMove}>
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="hero-greeting" variants={itemVariants}>
            Initializing Workspace...
          </motion.span>

          <motion.h1 className="hero-title" variants={itemVariants}>
            Building <span className="text-gradient">Intelligent</span>
            <br />
            Digital Experiences.
          </motion.h1>

          <motion.h2 className="hero-subtitle" variants={itemVariants}>
            I am a <span className="text-gradient-accent">{text}</span>
            <span className="typing-cursor"></span>
          </motion.h2>

          <motion.p className="hero-description" variants={itemVariants}>
            Bridging the gap between robust Full Stack architecture and
            innovative Machine Learning solutions. Transforming complex
            engineering problems into elegant, user-centric SaaS products.
          </motion.p>

          <motion.div className="hero-actions" variants={itemVariants}>
            <a href="#projects" className="btn btn-primary">
              View Projects <FiArrowRight />
            </a>
            <a
              href={resumePDF}
              target="_blank"
              download="24EEB0B32_Harshith_Sai_Krishna_Maddela.pdf"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Resume <FiDownload />
            </a>
          </motion.div>
        </motion.div>

        <div className="hero-visual">
          <motion.div
            className="hero-image-wrapper"
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            <div className="hero-image-container">
              <img
                src={profileImage}
                alt="Harshith"
                className="hero-profile-image"
              />
            </div>

            <motion.div
              className="floating-icon icon-react"
              style={{ translateZ: 50 }}
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <FaReact />
            </motion.div>

            <motion.div
              className="floating-icon icon-ml"
              style={{ translateZ: 70 }}
              animate={{ y: [10, -10, 10] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <FaBrain />
            </motion.div>

            <motion.div
              className="floating-icon icon-node"
              style={{ translateZ: 60 }}
              animate={{ y: [-15, 15, -15] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            >
              <FaNodeJs />
            </motion.div>

            <motion.div
              className="floating-icon icon-database"
              style={{ translateZ: 80 }}
              animate={{ y: [15, -15, 15] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5,
              }}
            >
              <FaDatabase />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        Scroll
      </motion.a>
    </section>
  );
};

export default Hero;

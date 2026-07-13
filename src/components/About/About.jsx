import React, { useEffect, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";
import "./About.css";

const AnimatedCounter = ({ from = 0, to, duration = 2, suffix = "+" }) => {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value) + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [inView, from, to, duration, suffix]);

  return (
    <span ref={nodeRef}>
      {from}
      {suffix}
    </span>
  );
};

const timelineData = [
  {
    date: "2025 - Present",
    title: "Project Development & Open Source Journey",
    text: "Building real-world full-stack and Machine Learning projects using React, Node.js, Express, PostgreSQL, Python and modern web technologies. Developed applications including Flight Risk Predictor, Skill Assessment Agent, Finance Dashboard and IoT-based solutions while continuously strengthening software engineering skills.",
  },
  {
    date: "2024 - Present",
    title: "Learning Full Stack Development & Computer Science",
    text: "Dedicated to mastering Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Machine Learning, Artificial Intelligence and modern web development through hands-on projects and continuous learning.",
  },
  {
    date: "2024 - 2028",
    title: "B.Tech in Electrical & Electronics Engineering | NIT Warangal",
    text: "Pursuing a Bachelor's degree in Electrical and Electronics Engineering at the National Institute of Technology Warangal while actively exploring software development, AI and emerging technologies through academic and personal projects.",
  },
  {
    date: "2022 - 2024",
    title: "JEE Preparation | Narayana Junior College, Narsimhakonda Campus",
    text: "Completed intensive JEE preparation, securing 99.3 percentile in JEE Main 2024 along with 98% in the Intermediate Board Examinations, building a strong foundation in Mathematics, Physics and analytical problem-solving.",
  },
  {
    date: "2023 - 2024",
    title: "Secondary Education | Sri Chaitanya Techno School",
    text: "Successfully completed Class 10 with 96% in the Board Examinations, demonstrating consistent academic excellence and developing a strong interest in science, mathematics and technology.",
  },
];

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 80, damping: 20 },
    },
  };

  const rightSideVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 20, delay: 0.4 },
    },
  };

  return (
    <section className="section about-section" id="about">
      <div className="about-glow"></div>

      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          My <span className="text-gradient">Journey</span>
        </motion.h2>

        <div className="about-wrapper">
          <motion.div
            className="timeline-container"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {timelineData.map((item, index) => (
              <motion.div
                className="timeline-item"
                variants={itemVariants}
                key={index}
              >
                <div className="timeline-node"></div>
                <div className="timeline-content glass-panel">
                  <span className="timeline-date">{item.date}</span>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-text">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="stats-container"
            variants={rightSideVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <p className="about-intro-text">
              I’m Harshith, an Electrical and Electronics Engineering student at
              <strong> NIT Warangal </strong> with a passion for building
              impactful software and intelligent systems.
              <br />
              <br />I enjoy transforming ideas into complete products—from
              designing elegant React interfaces to developing scalable backend
              services and Machine Learning solutions. My interests span
              <strong> Full Stack Development</strong>,
              <strong> Artificial Intelligence</strong>,
              <strong> Machine Learning</strong> and
              <strong> IoT systems</strong>.
              <br />
              <br />
              Whether it's developing production-ready web applications,
              experimenting with intelligent algorithms or integrating hardware
              with software, I love solving real-world problems through
              technology while constantly learning and pushing my limits.
            </p>

            <div className="stats-grid">
              <div className="stat-card glass-panel">
                <span className="stat-number text-gradient">
                  <AnimatedCounter to={15} />
                </span>
                <span className="stat-label">Projects Built</span>
              </div>
              <div className="stat-card glass-panel">
                <span className="stat-number text-gradient-accent">
                  <AnimatedCounter to={100} />
                </span>
                <span className="stat-label">Problems Solved</span>
              </div>
              <div className="stat-card glass-panel">
                <span className="stat-number text-gradient">
                  <AnimatedCounter to={21} />
                </span>
                <span className="stat-label">Technologies</span>
              </div>
              <div className="stat-card glass-panel">
                <span className="stat-number text-gradient-accent">
                  <AnimatedCounter to={3} />
                </span>
                <span className="stat-label">Hackathons</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

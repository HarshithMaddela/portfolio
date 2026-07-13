import React from "react";
import { motion } from "framer-motion";
import "./Experience.css";

const experienceData = [
  {
    role: "Full Stack Developer & Machine Learning Enthusiast",
    company: "Personal Projects",
    date: "2025 - Present",
    description:
      "Building end-to-end web applications and machine learning solutions using React, Node.js, Express, PostgreSQL, Python and Scikit-learn. Developed projects including Finexa, Flight Risk Predictor, Skill Assessment Agent and Hospital Management System while continuously improving software engineering skills.",
  },
  {
    role: "Executive Member",
    company: "Ek Bharat Shreshtha Bharat Club, NIT Warangal",
    date: "2024 - Present",
    description:
      "Contributing to the planning and execution of cultural and technical events while collaborating with multidisciplinary teams. Developed leadership, communication and event management skills through active participation in club initiatives.",
  },
  {
    role: "B.Tech Student",
    company: "National Institute of Technology Warangal",
    date: "2024 - 2028",
    description:
      "Pursuing a Bachelor's degree in Electrical and Electronics Engineering while expanding expertise in Full Stack Development, Machine Learning, Artificial Intelligence, Data Structures & Algorithms and Database Systems through coursework and hands-on projects.",
  },
];

const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Professional <span className="text-gradient">Experience</span>
        </motion.h2>

        <motion.div
          className="experience-wrapper"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {experienceData.map((item, index) => (
            <motion.div
              className="experience-item"
              variants={itemVariants}
              key={index}
            >
              <div className="experience-dot"></div>
              <div className="experience-card glass-panel">
                <div className="experience-header">
                  <h3 className="experience-role">{item.role}</h3>
                  <div className="experience-meta">
                    <span className="experience-company">{item.company}</span>
                    <span>•</span>
                    <span>{item.date}</span>
                  </div>
                </div>
                <p className="experience-description">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

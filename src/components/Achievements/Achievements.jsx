import React from "react";
import { motion } from "framer-motion";
import { FiAward, FiUsers, FiStar } from "react-icons/fi";
import "./Achievements.css";
import { FaTrophy } from "react-icons/fa";
const achievementsData = [
  {
    title: "Machine Learning Specialization",
    org: "Coursera • DeepLearning.AI & Stanford Online",
    desc: "Completed Machine Learning Specialization covering supervised learning, neural networks, recommendation systems, clustering, regression and model evaluation.",
    icon: <FiAward />,
  },
  {
    title: "Complete Web Development Bootcamp",
    org: "Udemy",
    desc: "Completed a comprehensive full-stack web development course covering React, Node.js, Express.js, databases, REST APIs and deployment.",
    icon: <FiAward />,
  },
  {
    title: "JEE Main 2024",
    org: "National Testing Agency",
    desc: "Secured 99.3 percentile in JEE Main 2024, earning admission to NIT Warangal.",
    icon: <FiAward />,
  },
  {
    title: "Academic Excellence",
    org: "Intermediate Board",
    desc: "Achieved 98% in the Intermediate Board Examinations with a strong foundation in Mathematics and Science.",
    icon: <FiStar />,
  },

  {
    title: "Smart India Hackathon",
    org: "AGRO SMART Project",
    desc: "Designed and developed an IoT-based smart irrigation system integrating ESP32, sensors and automation for sustainable agriculture.",
    icon: <FaTrophy />,
  },
];

const Achievements = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section className="section achievements-section" id="achievements">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Key <span className="text-gradient">Achievements</span>
        </motion.h2>

        <motion.div
          className="achievements-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {achievementsData.map((item, index) => (
            <motion.div
              className="achievement-card glass-panel"
              variants={cardVariants}
              key={index}
            >
              <div className="achievement-icon">{item.icon}</div>
              <h3 className="achievement-title">{item.title}</h3>
              <span className="achievement-org">{item.org}</span>
              <p className="achievement-desc">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;

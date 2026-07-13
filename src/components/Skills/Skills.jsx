import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaPython, FaGithub, FaBrain } from "react-icons/fa";
import {
  SiPostgresql,
  SiCplusplus,
  SiArduino,
  SiExpress,
  SiVercel,
  SiDavinciresolve,
  SiTensorflow,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
} from "react-icons/si";
import { FiLayout, FiServer, FiCpu, FiTool, FiDatabase } from "react-icons/fi";
import { FaCss3Alt } from "react-icons/fa";
import "./Skills.css";

const skillsData = [
  {
    category: "Frontend Development",
    icon: <FiLayout />,
    skills: [
      { name: "React.js", icon: <FaReact /> },
      { name: "JavaScript (ES6+)", icon: <SiJavascript /> },
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "Framer Motion", icon: <FiLayout /> },
      { name: "Responsive Web Design", icon: <FiLayout /> },
      { name: "Vite", icon: <FiLayout /> },
    ],
  },
  {
    category: "Backend Development",
    icon: <FiServer />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "REST APIs", icon: <FiTool /> },
      { name: "Middleware", icon: <FiServer /> },
      { name: "Flask", icon: <FaPython /> },
    ],
  },
  {
    category: "Programming Languages",
    icon: <FiCpu />,
    skills: [
      { name: "C++", icon: <SiCplusplus /> },
      { name: "Python", icon: <FaPython /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "SQL", icon: <FiDatabase /> },
    ],
  },
  {
    category: "Machine Learning & AI",
    icon: <FaBrain />,
    skills: [
      { name: "Scikit-learn", icon: <FaBrain /> },
      { name: "NumPy", icon: <FiDatabase /> },
      { name: "Regression", icon: <FaBrain /> },
      { name: "Classification", icon: <FaBrain /> },
      { name: "Clustering", icon: <FaBrain /> },
      { name: "Recommendation Systems", icon: <FaBrain /> },
      { name: "Collaborative Filtering", icon: <FaBrain /> },
      { name: "Neural Networks", icon: <FaBrain /> },
      { name: "NLP", icon: <FaBrain /> },
    ],
  },
  {
    category: "Databases",
    icon: <FiDatabase />,
    skills: [
      { name: "MySQl", icon: <FiDatabase /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "SQL", icon: <FiDatabase /> },
      { name: "Database Design", icon: <FiDatabase /> },
      { name: "ER Modeling", icon: <FiDatabase /> },
    ],
  },
  {
    category: "Hardware & IoT",
    icon: <FiCpu />,
    skills: [
      { name: "ESP32", icon: <FiCpu /> },
      { name: "Arduino Uno", icon: <SiArduino /> },
      { name: "Arduino IDE", icon: <SiArduino /> },
      { name: "Sensor Integration", icon: <FiCpu /> },
      { name: "Embedded Systems", icon: <FiCpu /> },
      { name: "Blynk IoT", icon: <FiCpu /> },
    ],
  },
  {
    category: "Developer Tools",
    icon: <FiTool />,
    skills: [
      { name: "Git", icon: <FaGithub /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "VS Code", icon: <FiTool /> },
      { name: "Postman", icon: <FiTool /> },
      { name: "npm", icon: <FiTool /> },
      { name: "Vercel", icon: <SiVercel /> },
      { name: "Render", icon: <FiTool /> },
    ],
  },
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section className="section skills-section" id="skills">
      <div className="skills-glow"></div>

      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Technical <span className="text-gradient">Skills</span>
        </motion.h2>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillsData.map((category, index) => (
            <motion.div
              key={index}
              className="skill-category-card glass-panel"
              variants={cardVariants}
            >
              <div className="skill-category-header">
                <div className="skill-category-icon">{category.icon}</div>
                <h3 className="skill-category-title">{category.category}</h3>
              </div>

              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <span className="skill-item-icon">{skill.icon}</span>
                    {skill.name}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

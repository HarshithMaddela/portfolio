import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { FiLayers, FiTarget, FiCode, FiX, FiActivity } from "react-icons/fi";
import "./Projects.css";
import finexaImg from "../../assets/projects/finexa.png";
import flightRiskImg from "../../assets/projects/flight-risk.png";
import skillAgentImg from "../../assets/projects/skill-agent.png";
import hospitalImg from "../../assets/projects/hospital-db.png";

const projectsData = [
  {
    id: "finexa",
    title: "Finexa",
    subtitle: "AI-Powered Personal Finance Platform",
    description:
      "A modern full-stack personal finance application that helps users manage income, expenses, budgeting, analytics and AI-powered financial assistance through an intuitive dashboard.",
    image: finexaImg,
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Chart.js",
      "REST APIs",
    ],
    github: "https://github.com/HarshithMaddela/finexa-dashboard",
    live: "https://finexa-v2.vercel.app/",
    architecture:
      "Built using a React frontend communicating with a Node.js and Express backend through REST APIs. Financial data is securely stored in PostgreSQL while interactive dashboards provide real-time analytics and insights.",
    features: [
      "Income and expense management",
      "Interactive financial analytics dashboard",
      "Budget planning and tracking",
      "AI-powered financial assistant",
      "Responsive modern interface",
      "Secure authentication system",
    ],
    challenges:
      "Designing a responsive dashboard capable of handling dynamic financial data while maintaining a smooth user experience and scalable backend architecture.",
    learnings:
      "Strengthened my full-stack development skills by building secure REST APIs, integrating PostgreSQL databases, creating interactive dashboards and implementing modern frontend architecture.",
  },
  {
    id: "flight-risk",
    title: "Flight Risk Predictor",
    subtitle: "GPS Spoofing Detection using Machine Learning",
    description:
      "A machine learning application that analyzes GPS telemetry data to detect suspicious navigation behavior and identify possible GPS spoofing attacks in real time.",
    image: flightRiskImg,
    techStack: ["Python", "Scikit-learn", "Flask", "Pandas", "NumPy", "React"],
    github: "https://github.com/HarshithMaddela/Flight-Risk-Predictor",
    live: "https://flight-risk-predictor.onrender.com/",
    architecture:
      "Built an end-to-end machine learning pipeline including dataset generation, preprocessing, feature engineering, model training, evaluation and deployment through a Flask REST API connected to a React frontend.",
    features: [
      "Synthetic GPS dataset generation",
      "Feature engineering pipeline",
      "Random Forest classification",
      "Real-time prediction dashboard",
      "REST API integration",
      "Model evaluation metrics",
    ],
    challenges:
      "Generating realistic GPS spoofing datasets, selecting meaningful features and optimizing classification performance while keeping the system lightweight and suitable for real-time inference.",
    learnings:
      "Developed strong practical knowledge of classical machine learning, feature engineering, model evaluation, API deployment and integrating ML models into production-ready web applications.",
  },

  {
    id: "skill-assessment",
    title: "Skill Assessment Agent",
    subtitle: "AI Resume Analysis & Skill Evaluation System",
    description:
      "A full-stack application that analyzes resumes against job descriptions, extracts technical skills and generates semantic compatibility scores using Natural Language Processing.",
    image: skillAgentImg,
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "Python",
      "Flask",
      "Sentence Transformers",
    ],
    github: "https://github.com/HarshithMaddela/skill-agent-frontend",

    live: "https://skill-agent-frontend.vercel.app/",
    architecture:
      "Designed with a React frontend and a Node.js gateway connected to a Python Flask microservice. The application extracts text from PDF resumes, performs semantic similarity analysis and generates comprehensive evaluation reports.",
    features: [
      "Resume PDF parsing",
      "Semantic skill extraction",
      "Resume vs Job Description matching",
      "Compatibility score generation",
      "Detailed skill analysis reports",
      "REST API integration",
    ],
    challenges:
      "Processing resumes with different layouts while accurately extracting technical skills and performing reliable semantic similarity comparisons.",
    learnings:
      "Gained practical experience in NLP, PDF processing, semantic search, backend microservices and integrating machine learning into full-stack web applications.",
  },

  {
    id: "hospital-db",
    title: "Hospital Management System",
    subtitle: "Relational Database Management System",
    description:
      "A comprehensive Hospital Management System designed using a fully normalized relational database to efficiently manage patients, doctors, appointments, billing, prescriptions and medical records.",
    image: hospitalImg,
    techStack: [
      "PostgreSQL",
      "SQL",
      "ER Modeling",
      "Database Design",
      "Normalization",
    ],
    github: "https://github.com/HarshithMaddela/Hospital_DBMS",
    live: "#",
    architecture:
      "Designed a fully normalized relational database following Third Normal Form (3NF) with well-defined entity relationships, constraints and optimized SQL queries to efficiently manage hospital operations and maintain data integrity.",
    features: [
      "Normalized relational schema (3NF)",
      "ER diagram with interconnected entities",
      "Patient and doctor management",
      "Appointment scheduling",
      "Prescription & medical record management",
      "Advanced SQL queries, joins & constraints",
    ],
    challenges:
      "Designing an efficient relational schema that minimizes redundancy while supporting complex queries, maintaining referential integrity and ensuring scalable healthcare data management.",
    learnings:
      "Strengthened my understanding of database normalization, ER modeling, SQL optimization, relational database design and enterprise-level database architecture through a complete DBMS implementation.",
  },
];

const Projects = () => {
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const navbar = document.querySelector(".navbar");

    if (selectedId) {
      document.body.style.overflow = "hidden";

      if (navbar) {
        navbar.classList.add("navbar-hidden");
      }
    } else {
      document.body.style.overflow = "";

      if (navbar) {
        navbar.classList.remove("navbar-hidden");
      }
    }

    return () => {
      document.body.style.overflow = "";

      if (navbar) {
        navbar.classList.remove("navbar-hidden");
      }
    };
  }, [selectedId]);

  const selectedProject = projectsData.find((p) => p.id === selectedId);

  const handleModalContentClick = (e) => {
    e.stopPropagation();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Featured <span className="text-gradient">Projects</span>
        </motion.h2>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`card-${project.id}`}
              className="project-card glass-panel"
              variants={cardVariants}
              onClick={() => setSelectedId(project.id)}
            >
              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
                <div className="project-image-overlay"></div>
              </div>

              <div className="project-info">
                <motion.h3
                  layoutId={`title-${project.id}`}
                  className="project-title"
                >
                  {project.title}
                </motion.h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech-stack">
                  {project.techStack.slice(0, 3).map((tech, i) => (
                    <span key={i} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="tech-tag">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline project-link-btn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaGithub /> Code
                  </a>
                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary project-link-btn"
                    >
                      <FaExternalLinkAlt /> Live App
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              layoutId={`card-${selectedProject.id}`}
              className="modal-container"
              onClick={handleModalContentClick}
            >
              <button
                className="modal-close-btn"
                onClick={() => setSelectedId(null)}
              >
                <FiX />
              </button>

              <div className="modal-hero">
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>

              <div className="modal-content">
                <div className="modal-header">
                  <div>
                    <motion.h2
                      layoutId={`title-${selectedProject.id}`}
                      className="modal-title"
                    >
                      {selectedProject.title}
                    </motion.h2>
                    <span className="modal-subtitle">
                      {selectedProject.subtitle}
                    </span>
                  </div>
                  <div className="modal-actions">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                    >
                      <FaGithub /> Source Code
                    </a>
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <FaExternalLinkAlt /> View Live
                    </a>
                  </div>
                </div>

                <div className="modal-section">
                  <h3 className="modal-section-title">
                    <FiCode /> Tech Stack
                  </h3>
                  <div className="modal-tech-grid">
                    {selectedProject.techStack.map((tech, i) => (
                      <span key={i} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <h3 className="modal-section-title">
                    <FiLayers /> Architecture
                  </h3>
                  <p className="modal-text">{selectedProject.architecture}</p>
                </div>

                <div className="modal-section">
                  <h3 className="modal-section-title">
                    <FiActivity /> Key Features
                  </h3>
                  <ul className="modal-list">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="modal-section">
                  <h3 className="modal-section-title">
                    <FiTarget /> Challenges & Learnings
                  </h3>
                  <p className="modal-text">
                    <strong>Challenge:</strong> {selectedProject.challenges}
                  </p>
                  <p className="modal-text" style={{ marginTop: "1rem" }}>
                    <strong>Outcome:</strong> {selectedProject.learnings}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;

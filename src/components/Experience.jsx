import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Experience.css';

const Experience = () => {
    const experiences = [
        {
            role: "Frontend Intern",
            company: "Revoseven Technologies",
            duration: "FEB 2025 - MAY 2025",
            description: [
                "Developed a responsive Netflix Clone using React and Redux Toolkit",
                "Integrated external Movie API for dynamic content rendering",
                "Implemented reusable components and optimized performance using lazy loading"
            ],
            skills: ["HTML", "CSS", "JavaScript", "React JS", "Node JS", "Tailwind CSS", "Redux"]
        }
    ];

    return (
        <section id="experience" className="experience">
            <div className="experience-container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    Experience
                </motion.h2>
                <div className="experience-timeline">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className="experience-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <div className="experience-header">
                                <div>
                                    <h3>{exp.role}</h3>
                                    <h4>{exp.company}</h4>
                                </div>
                                <span className="experience-duration">{exp.duration}</span>
                            </div>
                            <ul className="experience-description">
                                {exp.description.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                            <div className="experience-skills">
                                <strong>Skills:</strong>
                                <div className="skills-tags">
                                    {exp.skills.map((skill, i) => (
                                        <span key={i} className="skill-tag">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;

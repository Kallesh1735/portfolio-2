import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Education.css';

const Education = () => {
    const education = [
        {
            degree: "Bachelor of Engineering in Computer Science",
            institution: "Venkateshwara College of Engineering",
            year: "2025",
            description: "Completed Computer Science Engineering degree with focus on web development and software engineering."
        },
        {
            degree: "12th Grade (Pre-University)",
            institution: "PU College",
            year: "2021",
            description: "Completed Pre-University education with focus on Science stream."
        },
        {
            degree: "10th Grade (SSLC)",
            institution: "High School",
            year: "2019",
            description: "Completed secondary education with strong academic performance."
        }
    ];

    return (
        <section id="education" className="education">
            <div className="education-container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    Education
                </motion.h2>
                <div className="education-timeline">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            className="education-card"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <div className="education-year">{edu.year}</div>
                            <div className="education-content">
                                <h3>{edu.degree}</h3>
                                <h4>{edu.institution}</h4>
                                <p>{edu.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;

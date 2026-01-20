import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "SeminarHall",
            description: "A comprehensive seminar hall booking system designed to streamline the reservation process for educational institutions.",
            tech: ["React", "Node.js", "MongoDB"],
            codeLink: "https://github.com/Kallesh1735/SeminarHall.git",
            liveLink: "#"
        },
        {
            title: "Task-Manager",
            description: "A modern glassmorphism-style Task Manager built with React and Framer Motion — featuring smooth animations and detailed task analytics.",
            tech: ["React", "Framer Motion", "Context API"],
            codeLink: "https://github.com/Kallesh1735/Task-Manager.git",
            liveLink: "#"
        },
        {
            title: "WeatherUpdate",
            description: "A real-time weather application that fetches current weather conditions by entering a city name.",
            tech: ["React", "OpenWeatherMap API", "CSS"],
            codeLink: "https://github.com/Kallesh1735/WeatherUpdate.git",
            liveLink: "#"
        },
        {
            title: "Tic-Tac-Toe",
            description: "A classic Tic-Tac-Toe game featuring interactive gameplay, score tracking, and a clean user interface.",
            tech: ["React", "CSS", "Game Logic"],
            codeLink: "https://github.com/Kallesh1735/Tic-Tac-Toe.git",
            liveLink: "#"
        },
        {
            title: "ReactNetflix",
            description: "A responsive replica of the Netflix UI, featuring movie browsing, dynamic content loading, and a modern dark aesthetic.",
            tech: ["React", "TMDB API", "CSS"],
            codeLink: "https://github.com/Kallesh1735/ReactNetflix.git",
            liveLink: "#"
        },
        {
            title: "GemniClone",
            description: "A responsive clone of the Gemini AI interface, featuring a modern chat UI and interaction patterns.",
            tech: ["React", "AI Integration", "CSS"],
            codeLink: "https://github.com/Kallesh1735/GemniClone.git",
            liveLink: "#"
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="projects-container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    My Projects
                </motion.h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="project-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tech">
                                    {project.tech.map((tech, i) => (
                                        <span key={i}>{tech}</span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    <a href={project.liveLink} className="btn-link live">View Live</a>
                                    <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="btn-link code">View Code</a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

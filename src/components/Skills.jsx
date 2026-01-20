import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaReact, FaBootstrap, FaNodeJs, FaJava, FaGitAlt, FaGithub, FaRocket } from 'react-icons/fa';
import { SiJavascript, SiRedux, SiTailwindcss, SiMui, SiExpress, SiMongodb, SiMysql, SiFirebase, SiVercel, SiNetlify } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import '../styles/Skills.css';

const Skills = () => {
    const skills = [
        {
            category: "Frontend",
            items: [
                { name: "HTML", icon: <FaHtml5 />, color: "#E34F26" },
                { name: "CSS", icon: <FaCss3Alt />, color: "#1572B6" },
                { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
                { name: "React", icon: <FaReact />, color: "#61DAFB" },
                { name: "Redux", icon: <SiRedux />, color: "#764ABC" },
                { name: "Bootstrap", icon: <FaBootstrap />, color: "#7952B3" },
                { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4" },
                { name: "Material UI", icon: <SiMui />, color: "#007FFF" }
            ]
        },
        {
            category: "Backend",
            items: [
                { name: "Node.js", icon: <FaNodeJs />, color: "#339933" },
                { name: "Express.js", icon: <SiExpress />, color: "#000000" }, // White icon on dark bg
                { name: "Java", icon: <FaJava />, color: "#007396" }
            ]
        },
        {
            category: "Database",
            items: [
                { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
                { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
                { name: "Firebase", icon: <SiFirebase />, color: "#FFCA28" }
            ]
        },
        {
            category: "Tools",
            items: [
                { name: "Git", icon: <FaGitAlt />, color: "#F05032" },
                { name: "GitHub", icon: <FaGithub />, color: "#181717" },
                { name: "VS Code", icon: <VscVscode />, color: "#007ACC" },
                { name: "Vercel", icon: <SiVercel />, color: "#000000" },
                { name: "Netlify", icon: <SiNetlify />, color: "#00C7B7" },
                { name: "Antigravity", icon: <FaRocket />, color: "#8A2BE2" }
            ]
        }
    ];

    return (
        <section id="skills" className="skills">
            <div className="skills-container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    My Skills
                </motion.h2>
                <div className="skills-grid">
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            key={skillGroup.category}
                            className="skill-category"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <h3>{skillGroup.category}</h3>
                            <div className="skill-items">
                                {skillGroup.items.map((skill) => (
                                    <motion.div
                                        key={skill.name}
                                        className="skill-badge"
                                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                                        style={{ '--skill-color': skill.color }}
                                    >
                                        <span className="skill-icon" style={{ color: skill.color }}>{skill.icon}</span>
                                        <span className="skill-name">{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;

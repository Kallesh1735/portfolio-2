import React from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="about-container">
                <motion.div
                    className="about-image"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    <img src="/profile2.png" alt="Kallesh D S" className="profile-img" />
                </motion.div>
                <motion.div
                    className="about-content"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <h2>About Me</h2>
                    <p>
                        Hi, I've completed my <strong>Computer Science Engineering</strong> degree from Venkateshwara College of Engineering.
                    </p>
                    <p>
                        Right now, I'm focusing on <strong>web development</strong> — learning HTML, CSS, JavaScript, and React. I am passionate about building responsive and user-friendly web interfaces.
                    </p>
                    <p>
                        I also did a frontend internship at <strong>Revoseven Technologies</strong>, where I got hands-on experience working with real projects and user interfaces, collaborating with senior developers to deliver high-quality code.
                    </p>
                    <div className="about-stats">
                        <div className="stat-item">
                            <h3>Internship</h3>
                            <p>Revoseven Tech</p>
                        </div>
                        <div className="stat-item">
                            <h3>Degree</h3>
                            <p>CSE</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;

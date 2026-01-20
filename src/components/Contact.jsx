import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="contact-container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    Get In Touch
                </motion.h2>
                <div className="contact-content">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h3>Let's Talk</h3>
                        <p>I'm open to new opportunities and collaborations. Feel free to reach out!</p>
                        <div className="social-links">
                            <a href="https://github.com/Kallesh1735" target="_blank" rel="noopener noreferrer" className="social-btn">
                                GitHub
                            </a>
                            <a href="mailto:kallesh@example.com" className="social-btn">
                                Email
                            </a>
                            {/* Add LinkedIn if available */}
                        </div>
                    </motion.div>
                    <motion.form
                        className="contact-form"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        viewport={{ once: true }}
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <div className="form-group">
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Your Message" rows="5" required></textarea>
                        </div>
                        <button type="submit" className="btn primary">Send Message</button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;

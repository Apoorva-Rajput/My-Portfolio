import React from 'react';

const About = () => {
  return (
    <section id="about" className="about-section">
      <h2>About Me</h2>
      <p>
        Hello! I'm [Your Name], a developer based in [Your City, e.g., Modinagar]. I have a passion for web development and love to create for web and mobile devices. My goal is to always build products that provide pixel-perfect, performant experiences.
      </p>
      <h3>My Skills</h3>
      <div className="skills-container">
        <span className="skill">JavaScript</span>
        <span className="skill">React</span>
        <span className="skill">Node.js</span>
        <span className="skill">CSS</span>
        <span className="skill">HTML</span>
        <span className="skill">MongoDB</span>
        <span className="skill">SQL</span>
        <span className="skill">Figma</span>
      </div>
    </section>
  );
};

export default About;
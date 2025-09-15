import React from 'react';
import Internship from './Internship.jsx';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const About = () => {
  return (
    <section id="about" className="about-section about-with-internship">
      <div className="about-main">
        <h2>About Me</h2>
        <p>
          <strong>Aspiring SDE</strong><br/>
          Experienced in building scalable web apps and APIs using <span style={{color:'#00bcd4'}}>Spring Boot</span>, <span style={{color:'#00bcd4'}}>Python</span>, <span style={{color:'#00bcd4'}}>MERN stack</span> for backend, and <span style={{color:'#00bcd4'}}>React.js</span>, <span style={{color:'#00bcd4'}}>JavaScript</span> for frontend. Passionate about delivering robust solutions and seamless user experiences.
        </p>
        <div className="about-links">
          <a href="mailto:rajputapoorva1103@gmail.com" className="icon-btn" title="Email"><FaEnvelope size={24} /></a>
          <a href="https://github.com/Apoorva-Rajput" target="_blank" rel="noopener noreferrer" className="icon-btn" title="GitHub"><FaGithub size={24} /></a>
          <a href="https://leetcode.com/apoorva_rajput29" target="_blank" rel="noopener noreferrer" className="icon-btn" title="LeetCode"><SiLeetcode size={24} /></a>
          <a href="https://linkedin.com/in/apoorva-rajput-573b50220/" target="_blank" rel="noopener noreferrer" className="icon-btn" title="LinkedIn"><FaLinkedin size={24} /></a>
        </div>
        <div style={{margin: '0.7rem 0'}}>
          <a href="https://drive.google.com/file/d/1tezGQeJtVN2izjy6oh8xDOWBkWZCKSs-/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cta-button" style={{padding: '8px 18px'}}>View My Resume</a>
        </div>
        <h3>My Skills</h3>
        <div className="skills-container">
          <span className="skill">Spring Boot</span>
          <span className="skill">Python</span>
          <span className="skill">MERN Stack</span>
          <span className="skill">React.js</span>
          <span className="skill">JavaScript</span>
          <span className="skill">HTML</span>
          <span className="skill">CSS</span>
          <span className="skill">Node.js</span>
          <span className="skill">Express</span>
          <span className="skill">MongoDB</span>
          <span className="skill">MySQL</span>
          <span className="skill">Docker</span>
          <span className="skill">Git</span>
          <span className="skill">Jenkins</span>
        </div>
      </div>
      <Internship />
    </section>
  );
};

export default About;

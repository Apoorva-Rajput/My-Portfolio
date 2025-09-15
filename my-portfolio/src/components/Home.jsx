import React from 'react';
// import profilePic from '../assets/profile-pic.png';
import { FaEnvelope, FaGithub, FaLinkedin, FaCode, FaUserGraduate } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="home-content">
        {/* <img src={profilePic} alt="Apoorva Rajput" className="profile-pic"/> */}
        <h1>Hi, I'm Apoorva Rajput <FaUserGraduate style={{marginLeft: '8px', color: '#00bcd4'}}/></h1>
        <p className="tagline"><strong>Full Stack Developer | SDE-1 Applicant</strong><br/>Expert in building scalable web apps and APIs using <span style={{color:'#00bcd4'}}>Spring Boot</span>, <span style={{color:'#00bcd4'}}>Python</span>, <span style={{color:'#00bcd4'}}>MERN stack</span> for backend, and <span style={{color:'#00bcd4'}}>React.js</span>, <span style={{color:'#00bcd4'}}>JavaScript</span> for frontend. I love creating robust solutions and seamless user experiences.</p>
        <a href="#projects" className="cta-button"><FaCode style={{marginRight: '8px'}}/>View My Work</a>
        <a href="https://drive.google.com/your-resume-link" target="_blank" rel="noopener noreferrer" className="cta-button" style={{marginTop: '1rem'}}>View My Resume</a>
        <div style={{marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center'}}>
          <a href="mailto:rajputapoorva1103@gmail.com" title="Email"><FaEnvelope size={24} /></a>
          <a href="https://github.com/Apoorva-Rajput" target="_blank" rel="noopener noreferrer" title="GitHub"><FaGithub size={24} /></a>
          <a href="https://leetcode.com/apoorva_rajput29" target="_blank" rel="noopener noreferrer" title="LeetCode"><SiLeetcode size={24} /></a>
          <a href="https://linkedin.com/in/apoorva-rajput-573b50220/" target="_blank" rel="noopener noreferrer" title="LinkedIn"><FaLinkedin size={24} /></a>
        </div>
        <div style={{marginTop: '1rem', fontSize: '0.9rem', color: '#aaa'}}>Contact: +91-8218727186</div>
      </div>
    </section>
  );
};

export default Home;

import React from 'react';
// Make sure to add your profile picture in the 'src/assets' folder
// import profilePic from '../assets/profile-pic.png'; 

const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="home-content">
        {/* <img src={profilePic} alt="Your Name" className="profile-pic"/> */}
        <h1>Hi, I'm [Your Name]</h1>
        <p className="tagline">I'm a [Your Role, e.g., Full Stack Developer] passionate about building beautiful and functional web applications.</p>
        <a href="#projects" className="cta-button">View My Work</a>
      </div>
    </section>
  );
};

export default Home;
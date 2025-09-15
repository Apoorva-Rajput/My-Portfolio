import React from 'react';
import msLogo from '../assets/images-logo-ms.jpeg';

const Internship = () => (
  <aside className="internship-aside">
    <h3>Internship Experience</h3>
    <div className="internship-details">
      <h2 className="ms-company">Morgan Stanley</h2>
      <h2 className="ms-company">Technology Apprentice</h2>
      {/* <img src={msLogo} alt="Morgan Stanley Logo" className="ms-logo" /> */}
      <p>July 2024 – July 2025</p>
      <p>
        Built and modernized Spring Boot applications and RESTful APIs, integrating with MS SQL and containerizing deployments with Docker. Developed a chatbot for trade-related insights in a multi-asset trading system using FastAPI and React.js, improving support turnaround and efficiency. Leveraged AI tools for natural language querying and automated CI/CD pipelines, gaining hands-on experience with backend, databases, and DevOps in a high-performance financial environment.
      </p>
    </div>
  </aside>
);

export default Internship;

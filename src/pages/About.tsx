import './About.css';

function About() {
  return (
    <div className="about">
      <div className="about-content">
        <h1>About Me</h1>
        <div className="about-section">
          <h2>Hi, I'm Benjamin Goku Wikipedia</h2>
          <p>
            I'm a software developer passionate about building modern web applications and sharing
            what I learn along the way. This blog is my space to document my development journey,
            share tutorials, and explore new technologies.
          </p>
        </div>

        <div className="about-section">
          <h2>What I Do</h2>
          <p>
            I work with a variety of technologies, with a focus on JavaScript, React, and modern web
            development practices. I'm always eager to learn and experiment with new tools and
            frameworks.
          </p>
        </div>

        <div className="about-section">
          <h2>Get in Touch</h2>
          <p>
            Feel free to connect with me on GitHub or reach out if you have questions about any of
            my posts!
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;

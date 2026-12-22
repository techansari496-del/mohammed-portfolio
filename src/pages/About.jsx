import { Link } from "react-router-dom";

function About() {
  return (
    <section className="about-page">

      <div className="about-header">
        <p className="about-label">GET TO KNOW ME</p>
        <h1>About Me<span>.</span></h1>
        <p>
          A little about who I am, what I do, and what I'm working towards.
        </p>
      </div>

      <div className="about-container">

        <div className="about-left">
          <h2>Hi, I'm Mohammed Ansari 👋</h2>

          <p>
            I'm an aspiring Frontend Developer who enjoys building
            creative, responsive, and user-friendly websites.
          </p>

          <p>
            My web development journey started with HTML and CSS.
            Since then, I've been learning JavaScript and React
            to create more interactive web applications.
          </p>

          <p>
            I believe the best way to learn programming is by
            building real projects, solving problems, and
            continuously improving my skills.
          </p>

          <Link to="/projects" className="about-button">
            Explore My Projects →
          </Link>
        </div>

        <div className="about-right">

          <div className="about-card">
            <h3>💻 Development</h3>
            <p>HTML, CSS, JavaScript, React</p>
          </div>

          <div className="about-card">
            <h3>🎯 My Goal</h3>
            <p>Become a skilled Frontend Developer</p>
          </div>

          <div className="about-card">
            <h3>🚀 My Approach</h3>
            <p>Learn, Build, Practice, Improve</p>
          </div>

        </div>
      </div>

    </section>
  );
}

export default About;
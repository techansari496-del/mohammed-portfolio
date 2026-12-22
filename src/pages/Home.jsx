import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <p className="home-greeting">HELLO, I'M</p>

        <h1>Mohammed Ansari.</h1>

        <h2>Frontend Developer</h2>

        <p className="home-description">
          I'm a passionate web development learner who enjoys
          creating modern, responsive, and user-friendly websites.
          I love turning creative ideas into real web experiences.
        </p>

        <div className="home-buttons">
          <Link to="/projects" className="home-btn-primary">
            View My Projects
          </Link>

          <Link to="/contact" className="home-btn-secondary">
            Contact Me
          </Link>

          <a
  href="/Mohammed_Ansari_Resume.pdf"
  download="Mohammed_Ansari_Resume.pdf"
  className="home-btn-primary"
>
  Download Resume ↓
</a>
        </div>
      </div>

      <div className="home-image">
        <img src="/images/profile.png" alt="Mohammed's profile" />
      </div>
    </section>
  );
}



export default Home;
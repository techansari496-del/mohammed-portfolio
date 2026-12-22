function Project() {
const projects = [
  {
    id: 1,
    title: "EVIV Football Jersey Store",
    description:
      "A football jersey shopping website built using React. It features a modern interface, product listings, and a responsive design.",
    image: "/projects/eviv.png",
    technologies: ["React", "JavaScript", "Bootstrap", "CSS"],
    github: "",
    demo: "",
  },

  {
    id: 2,
    title: "Personal Portfolio Website",
    description:
      "A modern and responsive personal portfolio website built using React. It showcases my skills, projects, resume, and contact information with a clean black-and-white design.",
    image: "/projects/portfolio.png",
    technologies: ["React", "JavaScript", "CSS", "React Router"],
    github: "",
    demo: "https://YOUR-SITE.netlify.app",
  },
];

  return (
    <section className="projects-page">
      <div className="projects-header">
        <p className="projects-label">MY WORK</p>

        <h1>
          Featured Projects<span>.</span>
        </h1>

        <p>
          A collection of projects I've built while learning
          web development.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>

            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-content">
              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-buttons">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn"
                  >
                    GitHub ↗
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn-outline"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Project;
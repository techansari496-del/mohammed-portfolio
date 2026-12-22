function Skills() {
  const skills = [
    {
      name: "HTML",
      category: "Frontend",
      icon: "🌐",
    },
    {
      name: "CSS",
      category: "Frontend",
      icon: "🎨",
    },
    {
      name: "JavaScript",
      category: "Programming",
      icon: "⚡",
    },
    {
      name: "React",
      category: "Frontend Library",
      icon: "⚛️",
    },
    {
      name: "Python",
      category: "Programming",
      icon: "🐍",
    },
    {
      name: "Bootstrap",
      category: "CSS Framework",
      icon: "🅱️",
    },
    {
      name: "GitHub",
      category: "Version Control",
      icon: "💻",
    },
    {
      name: "VS Code",
      category: "Development Tool",
      icon: "🛠️",
    },
  ];

  return (
    <section className="skills-page">
      <div className="skills-header">
        <p className="skills-label">WHAT I WORK WITH</p>

        <h1>
          My Skills<span>.</span>
        </h1>

        <p>
          Technologies and tools I'm learning and using to build
          modern web applications.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon">{skill.icon}</div>

            <h3>{skill.name}</h3>

            <p>{skill.category}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
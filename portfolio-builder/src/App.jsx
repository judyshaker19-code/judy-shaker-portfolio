
import React, { useState } from "react";
import defaultPhoto from "./assets/judy-profile.png";
import "./App.css";

function App() {
  const [name, setName] = useState("Judy Shaker");
  const [title, setTitle] = useState(
    "Business Informatics Student | Web Development Intern"
  );
  const [about, setAbout] = useState(
    "I am a third-year Business Informatics student at the German International University (GIU), passionate about business, technology and strategic thinking. I enjoy combining analytical thinking with creativity to build meaningful digital experiences and solve real-world business challenges."
  );
  const [email, setEmail] = useState("judyshaker19@gmail.com");
  const [location, setLocation] = useState("Cairo, Egypt");
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState(
    "https://www.linkedin.com/in/judy-shaker-586181302/"
  );

  const [skills, setSkills] = useState([
    "React",
    "JavaScript",
    "UI/UX Design",
    "CSS",
    "HTML",
    "SQL",
    "Shopify",
    "Digital Transformation",
  ]);

  const [newSkill, setNewSkill] = useState("");

  const [projects, setProjects] = useState([
    {
      name: "The Walking Bar",
      description:
        "An ERP implementation project using Odoo, integrating sales, inventory, purchasing and business operations.",
    },
    {
      name: "Renttique",
      description:
        "A digital rental platform designed to connect users with convenient and innovative rental solutions.",
    },
    {
      name: "Fatima Home",
      description:
        "Worked on developing and customizing an e-commerce website using Shopify, including theme customization and product presentation.",
    },
    {
      name: "Cairo360",
      description:
        "A smart city concept combining urban mobility, environmental resilience and business intelligence.",
    },
  ]);

  const [theme, setTheme] = useState("#2563eb");
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
  });

  const [saved, setSaved] = useState(false);

  function addSkill() {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  }

  function removeSkill(skill) {
    setSkills(skills.filter((item) => item !== skill));
  }

  function addProject() {
    if (newProject.name.trim()) {
      setProjects([...projects, newProject]);
      setNewProject({ name: "", description: "" });
    }
  }

  function removeProject(index) {
    setProjects(projects.filter((_, i) => i !== index));
  }

  function saveChanges() {
    const portfolioData = {
      name,
      title,
      about,
      email,
      location,
      github,
      linkedin,
      skills,
      projects,
      theme,
    };

    localStorage.setItem(
      "judyPortfolio",
      JSON.stringify(portfolioData)
    );

    setSaved(true);
  }

  function exportPortfolio() {
    window.print();
  }

  return (
    <div className="app">

      {/* TOP NAVIGATION */}

      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">P.</span>
          folio.
        </div>

        <span className="workspace-title">
          PORTFOLIO WORKSPACE
        </span>

        <div className="top-actions">
          <button className="save-button" onClick={saveChanges}>
            {saved ? "✓ Saved" : "Save Changes"}
          </button>

          <button className="export-button" onClick={exportPortfolio}>
            Export ↗
          </button>
        </div>
      </header>

      {/* MAIN INTRO */}

      <main className="main-container">

        <div className="intro">
          <span>YOUR CREATIVE SPACE</span>
          <h1>
            Build your <strong>personal brand.</strong>
          </h1>
          <p>
            Create, customize and preview your professional portfolio.
          </p>
        </div>

        {/* EDITOR AND PREVIEW */}

        <div className="builder-layout">

          {/* LEFT EDITOR */}

          <section className="editor">

            <div className="editor-heading">
              <div>
                <span>CUSTOMIZE</span>
                <h2>Portfolio Editor</h2>
              </div>
              <span className="edit-icon">✎</span>
            </div>

            {/* PERSONAL INFORMATION */}

            <div className="form-section">
              <h3><span>01</span> Personal Information</h3>

              <label>Full name</label>
              <input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSaved(false);
                }}
              />

              <label>Professional title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <label>About you</label>
              <textarea
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                rows="5"
              />

              <label>Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <label>Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />

              <label>GitHub profile URL</label>
              <input
                placeholder="https://github.com/yourusername"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
              />

              <label>LinkedIn profile URL</label>
              <input
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
              />
            </div>

            {/* SKILLS */}

            <div className="form-section">
              <h3><span>02</span> Skills & Expertise</h3>

              <div className="add-row">
                <input
                  placeholder="Add a new skill"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addSkill();
                  }}
                />
                <button onClick={addSkill}>+</button>
              </div>

              <div className="skill-tags">
                {skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                    <button onClick={() => removeSkill(skill)}>×</button>
                  </span>
                ))}
              </div>
            </div>

            {/* PROJECTS */}

            <div className="form-section">
              <div className="section-heading">
                <h3><span>03</span> Projects</h3>
                <button
                  className="small-add"
                  onClick={addProject}
                >
                  + Add
                </button>
              </div>

              <div className="new-project">
                <input
                  placeholder="Project name"
                  value={newProject.name}
                  onChange={(e) =>
                    setNewProject({
                      ...newProject,
                      name: e.target.value,
                    })
                  }
                />

                <textarea
                  placeholder="Project description"
                  value={newProject.description}
                  onChange={(e) =>
                    setNewProject({
                      ...newProject,
                      description: e.target.value,
                    })
                  }
                  rows="3"
                />

                <button onClick={addProject}>
                  Add Project
                </button>
              </div>

              {projects.map((project, index) => (
                <div className="project-input" key={index}>
                  <strong>
                    Project {String(index + 1).padStart(2, "0")} — {project.name}
                  </strong>
                  <p>{project.description}</p>
                  <button onClick={() => removeProject(index)}>
                    Remove project
                  </button>
                </div>
              ))}
            </div>

            {/* THEME */}

            <div className="form-section">
              <h3><span>04</span> Choose a Theme</h3>

              <div className="theme-options">
                {["#2563eb", "#8156e8", "#15876b", "#17243c"].map(
                  (color) => (
                    <button
                      key={color}
                      style={{ background: color }}
                      className={theme === color ? "selected" : ""}
                      onClick={() => setTheme(color)}
                      aria-label={`Choose ${color} theme`}
                    />
                  )
                )}
              </div>
            </div>

          </section>

          {/* RIGHT LIVE PREVIEW */}

          <section className="preview-wrapper">

            <div className="preview-heading">
              <span>LIVE PREVIEW</span>
              <span className="live-status">● LIVE</span>
            </div>

            <div
              className="preview"
              style={{ "--accent": theme }}
            >

              <div className="preview-top">
                <strong>PORTFOLIO.</strong>
                <span>{location}</span>
              </div>

              <div className="preview-content">

                <img
                  src={defaultPhoto}
                  alt="Judy Shaker"
                  className="preview-photo"
                />

                <span className="hello">HELLO, I'M</span>

                <h1>{name}</h1>

                <h2>{title}</h2>

                <p>{about}</p>

                <a href={`mailto:${email}`} className="contact-button">
                  Get in touch ↗
                </a>

                <div className="preview-divider" />

                <h3>Expertise</h3>

                <div className="preview-skills">
                  {skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="preview-divider" />

                <h3>Selected Projects</h3>

                <div className="preview-projects">
                  {projects.map((project, index) => (
                    <div className="preview-project" key={index}>
                      <span>
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <strong>{project.name}</strong>
                        <p>{project.description}</p>
                      </div>

                      <span className="project-arrow">↗</span>
                    </div>
                  ))}
                </div>

                <div className="preview-divider" />

                <h3>Find me online</h3>

                <div className="social-links">
                  {linkedin && (
                    <a href={linkedin} target="_blank" rel="noreferrer">
                      LinkedIn ↗
                    </a>
                  )}

                  {github && (
                    <a href={github} target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                  )}

                  <a href={`mailto:${email}`}>Email ↗</a>
                </div>

                <footer className="preview-footer">
                  Designed by {name}
                  <br />
                  {email}
                </footer>

              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default App;

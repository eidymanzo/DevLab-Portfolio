// Página de proyectos.
// Muestra proyectos académicos y personales relacionados con mi aprendizaje.

function Projects() {
  return (
    <section className="projects-page">
      <p className="eyebrow">Portfolio</p>

      <h1 className="script-title">Proyectos construidos</h1>

      <p>
        Una selección de proyectos que forman parte de mi aprendizaje como
        desarrolladora.
      </p>

      <div className="projects-grid">
        <article className="project-card">
          <h2>TechFix</h2>

          <p>
            Aplicación Full Stack para la gestión de reparaciones informáticas.
          </p>

          <p>
            <strong>Tecnologías:</strong> Angular · Spring Boot · JPA · SQL
          </p>

          <a
            href="https://github.com/eidymanzo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Ver en GitHub →
          </a>
        </article>

        <article className="project-card">
          <h2>DevLab</h2>

          <p>
            Blog personal y Developer Knowledge Hub creado con React, React
            Router, MockAPI y funcionalidades CRUD.
          </p>

          <p>
            <strong>Tecnologías:</strong> React · React Router · MockAPI · CSS
          </p>

          <a
            href="https://github.com/eidymanzo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Ver en GitHub →
          </a>
        </article>

        <article className="project-card">
          <h2>NYP Website</h2>

          <p>
            Página Web corporativa desarrollada con React, componentes
            reutilizables y diseño responsive.
          </p>

          <p>
            <strong>Tecnologías:</strong> React · Vite · CSS · Responsive Design
          </p>

          <a
            href="https://github.com/eidymanzo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Ver en GitHub →
          </a>
        </article>
      </div>
    </section>
  );
}

export default Projects;
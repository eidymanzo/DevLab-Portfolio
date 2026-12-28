import { Link } from "react-router-dom";


function Home() {
  return (
    <>
      {/* Sección principal de bienvenida */}
      <section className="hero">
        <p className="eyebrow">Developer Knowledge Hub</p>

       <h1 className="script-title">DevLab</h1>

        <h2>Mi laboratorio de aprendizaje frontend.</h2>

        <p className="hero-text">
          Documento lo que aprendo mientras construyo proyectos con React,
          JavaScript, Angular, Azure y Desarrollo Web.
        </p>

        {/* Botones principales de navegación */}
        <div className="hero-actions">
          <Link to="/blog" className="hero-button">
            Explorar Blog
          </Link>

          <Link to="/projects" className="hero-button secondary">
            Ver Proyectos
          </Link>
        </div>
      </section>

      {/* Sección breve sobre el propósito del proyecto */}
      <section className="home-summary">
        <h3>Aprender, construir y compartir.</h3>

        <p>
          DevLab combina un blog técnico, un diario de aprendizaje y un
          portfolio personal donde conecto mi experiencia en Ciencias
          Económicas con mi transición hacia la tecnología.
        </p>

        <Link to="/about" className="text-link">
          Conocer mi historia →
        </Link>
      </section>

    {/* Proyectos destacados */}
<section className="featured-projects">
  <h3>Proyectos destacados</h3>

  <div className="projects-grid">
    <article className="project-card">
      <h4>TechFix</h4>

      <p>
        Aplicación full stack para gestión de reparaciones
        informáticas desarrollada con Angular y Spring Boot.
      </p>
    </article>

    <article className="project-card">
      <h4>DevLab</h4>

      <p>
        Blog técnico construido con React, React Router,
        MockAPI y componentes reutilizables.
      </p>
    </article>

    <article className="project-card">
      <h4>NYP Website</h4>

      <p>
        Sitio web corporativo desarrollado con React y diseño
        responsive.
      </p>
    </article>
  </div>

  <Link
    to="/projects"
    className="text-link"
  >
    Ver todos los proyectos →
  </Link>
</section>

      {/* Categorías principales del blog */}


      <section className="categories-preview">
  <h3>Áreas de aprendizaje</h3>

  <div className="categories-container">
    <Link to="/blog?category=React" className="tag react">
      React
    </Link>

    <Link to="/blog?category=JavaScript" className="tag javascript">
      JavaScript
    </Link>

    <Link to="/blog?category=Git" className="tag git">
      Git
    </Link>

    <Link to="/blog?category=CSS" className="tag css">
      CSS
    </Link>

    <Link to="/blog?category=Angular" className="tag angular">
      Angular
    </Link>

    <Link to="/blog?category=Azure" className="tag azure">
      Azure
    </Link>
  </div>
</section>
    </>
  );
}

export default Home;
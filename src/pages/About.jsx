// Página Sobre mí.
// En esta página explico mi trayectoria profesional,
// mi transición desde el área de Finanzas hacia el desarrollo de software
// y el propósito de DevLab como espacio de aprendizaje.

import linkedinLogo from "../assets/screenshots/linkedin2.png";

function About() {
  return (
    <section className="about-page">
      <div className="about-card">
        {/* Enlace a mi perfil de LinkedIn */}
        <a
          href="https://www.linkedin.com/in/eidymanzo"
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin-link"
        >
          <img
            src={linkedinLogo}
            alt="LinkedIn"
            className="linkedin-icon"
          />
          <span className="linkedin-text">
    linkedin.com/in/eidymanzo
  </span>
</a>

        {/* Subtítulo de la sección */}
        <p className="eyebrow">MI TRAYECTORIA</p>

        {/* Título principal */}
        <h1 className="script-title">
          De las Finanzas al Desarrollo de Software:
          una evolución profesional impulsada por la tecnología
        </h1>

        {/* Texto de presentación */}
        <p>
          Actualmente me estoy especializando en Desarrollo de Software,
          aplicando mis conocimientos en proyectos reales mediante tecnologías
          como React, Java, Spring Boot, Angular y Azure, con un enfoque en la
          creación de aplicaciones modernas, escalables y orientadas a las
          necesidades del usuario.
        </p>

        <p>
          Antes de especializarme en el ámbito tecnológico formé una sólida
          trayectoria profesional en las áreas de Finanzas y Ciencias
          Económicas, participando en proyectos relacionados con el análisis de
          datos, la optimización de procesos y la toma de decisiones
          estratégicas.
        </p>

        <p>
          Esta experiencia me permitió potenciar una capacidad analítica, visión
          de negocio y orientación a resultados, competencias que hoy aplico al
          desarrollo de soluciones tecnológicas.
        </p>

        <p>
          Con el tiempo descubrí mi interés por el desarrollo de software y
          decidí iniciar una transición profesional hacia la tecnología.
        </p>

        <p>
          DevLab es mi espacio de aprendizaje y crecimiento profesional, donde
          comparto conocimientos, experiencias y proyectos relacionados con
          Desarrollo Web, Programación, Cloud Computing y tecnologías modernas.
        </p>

        <p>
          Mi propósito es evolucionar continuamente, aprovechando la combinación
          de mi experiencia en negocio y mis competencias tecnológicas para
          transformar desafíos complejos en soluciones digitales que aporten un
          impacto real y medible.
        </p>

        {/* Etiquetas destacadas */}
        <div className="about-highlights">
          <span>Ciencias Económicas</span>
          <span>Desarrollo Web</span>
          <span>Cloud</span>
          <span>Data & Business</span>
        </div>
      </div>
    </section>
  );
}

export default About;
// Importar Link para navegar entre páginas sin recargar la aplicación
import { Link } from "react-router-dom";
import logo from "../assets/logoDevLab-crop.png";

// Componente Header
// Se muestra en todas las páginas del sitio
function Header() {
  return (
    <header>
      {/* Logo */}
      <Link to="/" className="logo-container">
  <img
    src={logo}
    alt="DevLab Logo"
    className="logo-img"
  />

  <h1 className="logo-text">DevLab</h1>
</Link>

      {/* Navegación */}
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/about">Sobre mí</Link>
        <Link to="/projects">Proyectos</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
}

export default Header;
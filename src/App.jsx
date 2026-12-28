// Importamos los componentes de React Router necesarios
// para gestionar la navegación entre páginas
import { Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Projects from "./pages/Projects";

// Importamos el layout general de la aplicación.
// Este componente contiene el Header y el Footer.
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Blog from "./pages/Blog";
import PostDetail from "./pages/PostDetail";
import Login from "./pages/Login";
import Admin from "./pages/Admin";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/blog" element={<Blog />} />

        <Route path="/posts/:id" element={<PostDetail />} />

        <Route path="/login" element={<Login />} />

        <Route path="/admin" element={<Admin />} />

        <Route path="/about" element={<About />} />

        <Route path="/projects" element={<Projects />} />

       {/* Página no encontrada */}
        <Route path="*" element={<h2>Página no encontrada</h2>} />

      </Routes>
    </Layout>
  );
}

export default App;
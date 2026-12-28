// Importamos useSearchParams para leer parámetros de la URL.
// Esto nos permitirá saber si el usuario viene desde Home
// con una categoría seleccionada.
import { useSearchParams } from "react-router-dom";

// Importamos useState para manejar estados.
// Importamos useEffect para ejecutar código cuando se carga la página.
import { useEffect, useState } from "react";



// Importamos las categorías para crear los filtros.
import categories from "../data/categories";

// Importamos la función que obtiene los posts desde MockAPI.
import { getPosts } from "../services/postService";

// Importamos el componente reutilizable para mostrar cada post.
import PostCard from "../components/PostCard";

function Blog() {
   // Obtenemos los parámetros que vienen en la URL.
  const [searchParams] = useSearchParams();

  // Guardamos la categoría recibida desde la URL.
  const categoryFromUrl = searchParams.get("category");

  // Estado para guardar la categoría seleccionada.
  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromUrl || "Todas"
  );

useEffect(() => {
  if (categoryFromUrl) {
    setSelectedCategory(categoryFromUrl);
  }
}, [categoryFromUrl]);

  // Estado para guardar los posts que vienen desde MockAPI.
  const [posts, setPosts] = useState([]);

  // Estado para saber si los datos todavía están cargando.
  const [loading, setLoading] = useState(true);

  // Estado para guardar posibles errores al cargar la API.
  const [error, setError] = useState("");

  // useEffect se ejecuta cuando el componente Blog se carga por primera vez.
  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  // Filtramos los posts dependiendo de la categoría seleccionada.
  const filteredPosts =
    selectedCategory === "Todas"
      ? posts
      : posts.filter(
        (post) => post.category === selectedCategory
      );

  // Mensaje mientras se cargan los posts.
  if (loading) {
    return <p>Cargando posts...</p>;
  }

  // Mensaje si ocurre algún error.
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section className="blog-page">
      <p className="eyebrow">Knowledge Hub</p>

      <h1 className="script-title">Artículos y aprendizajes</h1>

      {/* Número de artículos disponibles */}
      <p className="posts-counter">
        {filteredPosts.length} artículos disponibles
      </p>

      <p>
        Explora artículos sobre React, JavaScript, Git y Desarrollo Web.
      </p>

      {/* Filtro de categorías */}
      <div className="categories-container">
        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "tag active"
                : "tag"
            }
            onClick={() =>
              setSelectedCategory(category)
            }
          >
            {category}
          </button>
        ))}
      </div>

      {/* Listado de posts */}
      <div className="posts-grid">
        {filteredPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
          />
        ))}
      </div>
    </section>
  );
}

export default Blog;
// Importamos hooks de React.
import { useEffect, useState } from "react";

// Importamos useParams para leer parámetros dinámicos de la URL.
import { Link, useParams } from "react-router-dom";

// Importamos la función que obtiene un post concreto desde MockAPI.
// Importamos funciones del servicio.
import {
  getPostById,
  getPosts,
} from "../services/postService";


function PostDetail() {
  // Obtenemos el id de la URL.
  // Ejemplo: /posts/1 → id = "1"
  const { id } = useParams();

  // Estado donde guardaremos el post recibido desde la API.
  const [post, setPost] = useState(null);

  // Estado para guardar otros artículos del blog.
  const [relatedPosts, setRelatedPosts] = useState([]);

  // Estado para saber si la información todavía está cargando.
  const [loading, setLoading] = useState(true);

  // Estado para guardar posibles errores.
  const [error, setError] = useState("");

  // useEffect se ejecuta cuando se carga esta página.
  useEffect(() => {
    async function loadPost() {
      try {
        // Obtenemos el post actual.
        const data = await getPostById(id);
        setPost(data);

        // Obtenemos todos los posts.
        const allPosts = await getPosts();

        // Filtramos artículos de la misma categoría.
        const related = allPosts
          .filter(
            (item) =>
              item.category === data.category &&
              item.id !== data.id
          )
          .slice(0, 3);

        // Guardamos máximo 3 artículos relacionados.
        setRelatedPosts(related);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadPost();
  }, [id]);

  if (loading) {
    return <p>Cargando post...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <>
      {/* Botón para volver al listado de artículos */}
      <Link
        to="/blog"
        className="back-button"
      >
        ← Volver al blog
      </Link>

      <article className="post-detail">
        {/* Imagen principal del artículo */}
        <img
          src={post.photo_url}
          alt={post.title}
          className="post-detail-image"
          style={{
            width: "500px",
            height: "220px",
            objectFit: "cover",
            display: "block",
            margin: "0 auto 24px auto",
            borderRadius: "22px",
          }}
        />

        {/* Categoría */}
        <p className="eyebrow">{post.category}</p>

        {/* Título */}
        <h1>{post.title}</h1>

        {/* Información adicional */}
        <div className="post-meta">
          <span>📅 {post.date}</span>
          <span>⏱ {post.readingTime}</span>
        </div>

        {/* Contenido completo del post */}
        <p className="post-content">{post.content}</p>

        {/* Artículos relacionados */}
        <h2>Artículos relacionados</h2>

        <div className="related-posts">
          {relatedPosts.map((relatedPost) => (
            <Link
              key={relatedPost.id}
              to={`/posts/${relatedPost.id}`}
              className="related-post"
            >
              <h3>{relatedPost.title}</h3>
              <p>{relatedPost.excerpt}</p>
            </Link>
          ))}
        </div>
      </article>
    </>
  );

}

export default PostDetail;
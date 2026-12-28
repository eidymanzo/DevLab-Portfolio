// Importamos Link para navegar al detalle del post
import { Link } from "react-router-dom";


// Componente reutilizable
// Recibe información mediante props para mostrar un artículo
function PostCard({ post }) {

  console.log("Post recibido:", post);

  return (
    <article className="post-card">

      {/* Imagen destacada del artículo */}
      <img
        src={post.photo_url}
        alt={post.title}
        className="post-image"
      />

      {/* Categoría del artículo */}
      <span className="post-category">
        {post.category}
      </span>

      {/* Título */}
      <h2>{post.title}</h2>

      {/* Resumen */}
      <p>{post.excerpt}</p>

      {/* Fecha de publicación */}
      {/* Información del artículo */}
      <div className="post-info">
        <span>📅 {post.date}</span>
        <span>⏱ {post.readingTime}</span>
      </div>

      {/* Enlace al detalle del artículo */}
      <Link
        className="read-more"
        to={`/posts/${post.id}`}
      >
        Leer más →
      </Link>

    </article>
  );
}

export default PostCard;
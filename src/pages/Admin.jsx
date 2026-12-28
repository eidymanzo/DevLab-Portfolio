// Importamos useState para gestionar el estado del formulario.
import { useEffect, useState } from "react";
// Estado para saber si estoy creando o editando un post.


// Importamos la función que crea posts en MockAPI.
import {
  createPost,
  getPosts,
  updatePost,
  deletePost,
} from "../services/postService";

function Admin() {

  // Estado inicial del formulario.
  // Cada propiedad corresponde a un campo del post.
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    date: "",
    readingTime: "",
    photo_url: "",
  });

  // Estado para mostrar mensajes al usuario.
  const [message, setMessage] = useState("");

  // Estado para guardar el post que estamos editando.
  // Si es null significa que estamos creando un nuevo post.
  const [editingId, setEditingId] = useState(null);

  // Estado para guardar los posts existentes.
  const [posts, setPosts] = useState([]);

  // Cargamos los posts al entrar en el panel.
  useEffect(() => {
    async function loadPosts() {
      const data = await getPosts();
      setPosts(data);
    }

    loadPosts();
  }, []);

  // Función que se ejecuta cada vez que el usuario escribe.
  function handleChange(event) {
    const { name, value } = event.target;

    // Actualizamos únicamente el campo modificado.
    setFormData({
      ...formData,
      [name]: value,
    });
  }


  // Función que se ejecuta al enviar el formulario.
  async function handleSubmit(event) {
    // Evita que la página se recargue al enviar el formulario.
    event.preventDefault();

    try {
      // Si editingId tiene valor, significa que estamos editando.
      if (editingId) {
        // Actualizamos el post en MockAPI.
        const updatedPost = await updatePost(
          editingId,
          formData
        );

        // Actualizamos también la lista de posts en pantalla.
        setPosts(
          posts.map((post) =>
            post.id === editingId
              ? updatedPost
              : post
          )
        );

        // Mostramos mensaje de éxito.
        setMessage("✅ Post actualizado correctamente");

        // Salimos del modo edición.
        setEditingId(null);
      } else {
        // Si no estamos editando, creamos un nuevo post.
        const newPost = await createPost(formData);

        // Añadimos el nuevo post a la lista en pantalla.
        setPosts([...posts, newPost]);

        // Mostramos mensaje de éxito.
        setMessage("✅ Post creado correctamente");
      }

      // Limpiamos el formulario después de crear o actualizar.
      setFormData({
        title: "",
        excerpt: "",
        content: "",
        category: "",
        date: "",
        readingTime: "",
        photo_url: "",
      });
    } catch (error) {
      // Mostramos mensaje si ocurre algún error.
      setMessage(`❌ ${error.message}`);
    }
  }



  // Función para eliminar un post.

  // Función para cargar un post en el formulario
  // y permitir su edición.
  function handleEdit(post) {

    // Guardamos el id del post que estamos editando.
    setEditingId(post.id);

    // Cargamos los datos del post en el formulario.
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      date: post.date,
      readingTime: post.readingTime,
      photo_url: post.photo_url,
    });

    // Mostramos mensaje informativo.
    setMessage(
      "✏️ Editando post seleccionado"
    );
    window.scrollTo({
      top: 0,
      behavior: "smooth",
});
  }

  // Función para eliminar un post.
  async function handleDelete(id) {
    // Pedimos confirmación al usuario antes de borrar.
    const confirmDelete = confirm(
      "¿Seguro que quieres eliminar este post?"
    );

    // Si el usuario cancela, detenemos la ejecución.
    if (!confirmDelete) {
      return;
    }

    try {

      // Eliminamos el post en MockAPI.
      await deletePost(id);

      // Actualizamos la lista de posts en pantalla.
      setPosts(
        posts.filter(
          (post) => post.id !== id
        )
      );

      // Mostramos mensaje de éxito.
      setMessage(
        "✅ Post eliminado correctamente"
      );

    } catch (error) {

      // Mostramos mensaje de error si algo falla.
      setMessage(
        `❌ ${error.message}`
      );
    }
  }

  return (
    <section className="admin-page">
      {/* Encabezado de la página */}
      <p className="eyebrow">Dashboard</p>

      <h1 className="script-title">
        Panel de gestión
      </h1>

      <p>
    Gestiona los artículos de DevLab mediante operaciones CRUD.
</p>

<p role="status">
    En la demostración pública, los cambios se guardan
    únicamente en tu navegador y no afectan a las
    publicaciones originales.
</p>

      {/* Formulario para crear posts */}
      <form
        className="admin-form"
        onSubmit={handleSubmit}
      >
        {/* Campo título */}
        <label>
          Título
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </label>

        {/* Campo resumen */}
        <label>
          Resumen
          <input
            type="text"
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            required
          />
        </label>

        {/* Campo contenido */}
        <label>
          Contenido
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows="6"
            required
          />
        </label>

        {/* Campo categoría */}
        <label>
          Categoría
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </label>

        {/* Campo fecha */}
        <label>
          Fecha
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </label>

        {/* Campo tiempo de lectura */}
        <label>
          Tiempo de lectura
          <input
            type="text"
            name="readingTime"
            value={formData.readingTime}
            onChange={handleChange}
            placeholder="5 min"
            required
          />
        </label>

        {/* Campo URL de imagen */}
        <label>
          URL de imagen
          <input
            type="text"
            name="photo_url"
            value={formData.photo_url}
            onChange={handleChange}
            placeholder="/azure2.jpg"
            required
          />
        </label>

        {/* Botón para enviar el formulario */}
        <button
          type="submit"
          className="hero-button"
        >
          {editingId ? "Actualizar post" : "Crear post"}
        </button>
      </form>

      {/* Mensaje de éxito o error */}
      {message && (
        <p className="form-message">
          {message}
        </p>
      )}

      {/* Lista de posts existentes */}
      <section className="admin-posts">
        <h2>Posts existentes</h2>

        {posts.map((post) => (
          <article
            key={post.id}
            className="admin-post-card"
          >
            <div>
              <h3>{post.title}</h3>
              <p>{post.category}</p>
            </div>

            <div className="admin-actions">
              {/* Botón para editar un post */}
              <button
                type="button"

                // Carga el post en el formulario.
                onClick={() => handleEdit(post)}
              >
                Editar
              </button>

              {/* Botón para eliminar un post existente */}
              <button
                type="button"

                // Al hacer clic se ejecuta la función handleDelete
                // enviando el id del post seleccionado.
                onClick={() => handleDelete(post.id)}
              >
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </section>
    </section>
  );
}

export default Admin;
// Datos simulados de los artículos del blog.
// En la Fase 2 utilizamos estos datos locales antes de conectarnos a MockAPI.

const posts = [
  {
    id: 1,
    title: "Entendiendo useState en React",
    category: "React",
    excerpt:
      "Una explicación sencilla sobre cómo usar useState para manejar datos dentro de un componente.",
    content:
      "useState es uno de los hooks más importantes de React. Nos permite crear variables de estado que cambian con la interacción del usuario.",
    date: "2026-06-04",
  },

  {
    id: 2,
    title: "React Router explicado desde cero",
    category: "React",
    excerpt:
      "Cómo crear una aplicación con varias páginas usando rutas en React.",
    content:
      "React Router permite crear navegación entre páginas sin recargar toda la aplicación.",
    date: "2026-06-04",
  },

  {
    id: 3,
    title: "Git básico para proyectos personales",
    category: "Git",
    excerpt:
      "Comandos esenciales para guardar, organizar y subir tus proyectos.",
    content:
      "Git nos ayuda a controlar versiones del código y trabajar de forma más profesional.",
    date: "2026-06-04",
  },
];

// Exportamos el array para utilizarlo en otros componentes.
export default posts;
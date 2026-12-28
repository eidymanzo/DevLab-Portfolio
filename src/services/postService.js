import initialPosts from "../data/demoPosts.json";

// La API externa solo se habilita durante el desarrollo local.
const API_URL = import.meta.env.DEV
    ? (import.meta.env.VITE_POSTS_API_URL || "")
        .trim()
        .replace(/\/+$/, "")
    : "";

const STORAGE_KEY = "devlab-demo-posts-v2";

// Leer los artículos locales.
function readLocalPosts() {
    const savedPosts = localStorage.getItem(STORAGE_KEY);

    if (savedPosts !== null) {
        const posts = JSON.parse(savedPosts);

        if (!Array.isArray(posts)) {
            throw new Error("Datos locales no válidos");
        }

        return posts;
    }

    return initialPosts.map((post) => ({
        ...post,
        id: String(post.id),
        readingTime: post.readingTime || "1 min",
        photo_url: post.photo_url || "",
    }));
}

// Guardar los artículos en el navegador.
function saveLocalPosts(posts) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(posts)
    );
}

// Peticiones HTTP para una API de pruebas configurable.
async function request(path = "", options = {}) {
    const response = await fetch(
        `${API_URL}${path}`,
        options
    );

    if (!response.ok) {
        throw new Error(
            `Error en la API: ${response.status}`
        );
    }

    const body = await response.text();

    return body ? JSON.parse(body) : null;
}

// READ: obtener todos los artículos.
export async function getPosts() {
    if (API_URL) {
        return request();
    }

    return readLocalPosts();
}

// READ: obtener un artículo por ID.
export async function getPostById(id) {
    if (API_URL) {
        return request(`/${encodeURIComponent(id)}`);
    }

    const post = readLocalPosts().find(
        (item) => String(item.id) === String(id)
    );

    if (!post) {
        throw new Error("Artículo no encontrado");
    }

    return post;
}

// CREATE: crear un artículo.
export async function createPost(postData) {
    if (API_URL) {
        return request("", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(postData),
        });
    }

    const posts = readLocalPosts();

    const newPost = {
        ...postData,
        id: crypto.randomUUID(),
    };

    saveLocalPosts([...posts, newPost]);

    return newPost;
}

// UPDATE: actualizar un artículo.
export async function updatePost(id, postData) {
    if (API_URL) {
        return request(`/${encodeURIComponent(id)}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(postData),
        });
    }

    const posts = readLocalPosts();

    const existingPost = posts.find(
        (post) => String(post.id) === String(id)
    );

    if (!existingPost) {
        throw new Error("Artículo no encontrado");
    }

    const updatedPost = {
        ...existingPost,
        ...postData,
        id: existingPost.id,
    };

    saveLocalPosts(
        posts.map((post) =>
            String(post.id) === String(id)
                ? updatedPost
                : post
        )
    );

    return updatedPost;
}

// DELETE: eliminar un artículo.
export async function deletePost(id) {
    if (API_URL) {
        return request(`/${encodeURIComponent(id)}`, {
            method: "DELETE",
        });
    }

    const posts = readLocalPosts();

    saveLocalPosts(
        posts.filter(
            (post) => String(post.id) !== String(id)
        )
    );
}
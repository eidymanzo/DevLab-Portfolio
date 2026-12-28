<p align="center">
  <img src="./src/assets/logoDevLab-crop.png" width="180" alt="DevLab logo">
</p>

<h1 align="center">DevLab</h1>

<p align="center">
  Developer Knowledge Hub & Learning Journal
</p>

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter)

## Descripción

DevLab es una aplicación web orientada a la gestión y publicación de conocimientos técnicos, proyectos y aprendizajes relacionados con el desarrollo de software, la programación y las tecnologías cloud.

El proyecto combina un blog técnico con un panel de gestión de contenidos, aplicando conceptos de arquitectura frontend, componentes reutilizables, gestión de estado, navegación dinámica e integración con servicios REST.

**English summary:** A React-based developer knowledge hub and content management application featuring reusable components, dynamic routing, CRUD operations and browser-local persistence.

## Tecnologías

| Tecnología | Versión o aplicación |
|---|---|
| React | 19.2.6 |
| Vite | 8.0.12 |
| React Router DOM | 7.16.0 |
| JavaScript | ES6+ |
| HTML5 y CSS3 | Interfaz de usuario |
| LocalStorage | Persistencia de demostración |
| REST API / MockAPI | Integración opcional en desarrollo |
| ESLint | 10.3.0 |
| Git y GitHub | Control de versiones |
| Netlify | Plataforma de despliegue |

Las versiones indicadas corresponden a las dependencias declaradas en package.json.

## Funcionalidades

- Blog técnico con 14 artículos iniciales.
- Filtrado dinámico por categorías.
- Consulta individual de artículos mediante su ID.
- Operaciones CRUD completas.
- Panel de administración de contenidos.
- Formularios controlados y validación.
- Gestión de estado con useState.
- Carga de datos mediante useEffect.
- Componentes reutilizables.
- Manejo de errores en operaciones asíncronas.
- Persistencia local mediante LocalStorage.
- Integración configurable con una API REST de pruebas.
- Diseño responsive con identidad visual propia.

## Arquitectura

```mermaid
flowchart TD
    A["React - User Interface"] --> B["Pages and Components"]
    B --> C["React Router"]
    B --> D["Services - postService.js"]
    D --> E["LocalStorage - Demo Mode"]
    D --> F["REST API - Development Mode"]
    E --> G["Initial JSON Dataset"]
```

La capa de servicios separa los componentes visuales de la lógica de acceso a los datos.

La aplicación utiliza dos modos de funcionamiento:

### Modo demostración

Permite crear, consultar, modificar y eliminar artículos dentro del navegador.

Los cambios se almacenan localmente y no afectan a las publicaciones originales ni a otros visitantes.

### Modo integración REST

Permite conectar una API de pruebas mediante una variable de entorno durante el desarrollo local.

La compilación de producción utiliza el modo demostración.

## Vista previa

### Página principal

![Home](./src/assets/screenshots/Home.png)

### Blog

![Blog](./src/assets/screenshots/Blog.png)

### Detalle del artículo

![Post Detail](./src/assets/screenshots/PostDetail.png)

### Panel de gestión

![Admin](./src/assets/screenshots/admin.png)

### Gestión de artículos

![Admin](./src/assets/screenshots/admin2.png)

Las capturas muestran distintas etapas del desarrollo del proyecto.

## Instalación y ejecución

### Instalar dependencias

```bash
npm ci
```

### Ejecutar en desarrollo

```bash
npm run dev
```

Abrir http://localhost:5173 o la dirección indicada por Vite.

### Compilar para producción

```bash
npm run build
```

### Visualizar la compilación

```bash
npm run preview
```

### Configuración opcional de una API de pruebas

Durante el desarrollo local, puede utilizarse un archivo .env.local con una URL de pruebas:

```env
VITE_POSTS_API_URL=http://localhost:3000/posts
```

La URL es un ejemplo y debe ajustarse a la API disponible.

No deben incluirse contraseñas ni claves privadas en variables VITE_, ya que pueden quedar expuestas al cliente.

## Validación funcional

| Operación | Resultado |
|---|---|
| CREATE | Verificada manualmente |
| READ | Verificada manualmente |
| UPDATE | Verificada manualmente |
| DELETE | Verificada manualmente |
| Build de producción | Correcto |

Las operaciones CRUD se comprobaron en el modo demostración local. No representan una batería de pruebas automatizadas.

## Aprendizajes técnicos

- Arquitectura frontend modular.
- Componentes, props, estado y efectos en React.
- Navegación dinámica mediante React Router.
- Programación asíncrona con async/await.
- Consumo e integración de APIs REST.
- Separación de responsabilidades.
- Persistencia de datos en el navegador.
- Gestión de formularios y errores.
- Control de versiones con Git.
- Preparación de aplicaciones para despliegue web.

## Próximas mejoras

- Backend con Spring Boot o Node.js.
- Autenticación y autorización de usuarios.
- Base de datos persistente.
- Pruebas automatizadas.
- Automatización CI/CD.

## Autora

**Eidimice Manzo**

Desarrolladora de Software | Java Backend & Full Stack | Data & AI

[GitHub](https://github.com/eidymanzo) |
[Portfolio](https://eidimice-manzo.netlify.app/)
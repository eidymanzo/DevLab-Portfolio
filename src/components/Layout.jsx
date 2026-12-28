// Importamos los componentes que estarán presentes
// // en todas las páginas de la aplicación

import Header from "./Header";
import Footer from "./Footer";


function Layout({ children }) {
  return (
    <>
      <Header /> 

        {/*Contenido principal de la página actual */}
      <main>
        {children}
      </main>

      <Footer />   {/* Pie de página global */}
    </>
  );
}

export default Layout;
// Importamos useState para controlar si el usuario está autenticado.
import { useState } from "react";

// Importamos el contexto que hemos creado previamente.
import { AuthContext } from "./authContext";

// Componente AuthProvider.
// Se encarga de compartir la información de autenticación
// con toda la aplicación utilizando Context API.
function AuthProvider({ children }) {

    // Estado para saber si el usuario ha iniciado sesión.
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Función para iniciar sesión.
    const login = () => {
        setIsAuthenticated(true);
    };

    // Función para cerrar sesión.
    const logout = () => {
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;
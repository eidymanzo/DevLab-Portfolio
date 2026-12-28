// Importamos useContext para acceder al contexto
import { useContext } from "react";

// Importamos el contexto de autenticación
import { AuthContext } from "./authContext";

// Hook personalizado.
// Facilita el acceso a los datos del contexto.
export function useAuth() {
  return useContext(AuthContext);
}
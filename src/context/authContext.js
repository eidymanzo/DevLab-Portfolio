// Importamos createContext para crear un contexto global.
import { createContext } from "react";

// Se crea el contexto de autenticación
// Permitirá compartir información entre componentes
// sin necesidad de pasar props manualmente
export const AuthContext = createContext();
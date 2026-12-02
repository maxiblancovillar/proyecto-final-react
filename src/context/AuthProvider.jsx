import { useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase/config";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  // Mientras Firebase revisa si hay una sesión guardada
  const [cargandoUsuario, setCargandoUsuario] = useState(true);

  useEffect(() => {
    // Firebase avisa cada vez que alguien inicia o cierra sesión
    const desuscribir = onAuthStateChanged(auth, (usuarioFirebase) => {
      if (usuarioFirebase) {
        setUsuario({
          uid: usuarioFirebase.uid,
          email: usuarioFirebase.email,
          nombre: usuarioFirebase.displayName,
        });
      } else {
        setUsuario(null);
      }
      setCargandoUsuario(false);
    });

    return () => desuscribir();
  }, []);

  const registrar = async (nombre, email, password) => {
    const credencial = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credencial.user, { displayName: nombre });
    // Actualizamos a mano para que el nombre aparezca enseguida
    setUsuario({ uid: credencial.user.uid, email: credencial.user.email, nombre: nombre });
  };

  const iniciarSesion = async (email, password) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const cerrarSesion = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{ usuario, cargandoUsuario, registrar, iniciarSesion, cerrarSesion }}
    >
      {children}
    </AuthContext.Provider>
  );
}

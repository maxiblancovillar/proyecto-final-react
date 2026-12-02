// Traduce los códigos de error de Firebase Authentication a mensajes en español
export function mensajeDeError(codigo) {
  switch (codigo) {
    case "auth/invalid-email":
      return "El email no es válido.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Email o contraseña incorrectos.";
    case "auth/email-already-in-use":
      return "Ya existe una cuenta con ese email.";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Probá de nuevo en unos minutos.";
    default:
      return "Ocurrió un error. Intentá de nuevo.";
  }
}

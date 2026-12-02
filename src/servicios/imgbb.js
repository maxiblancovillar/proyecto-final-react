// Sube una imagen a Imgbb y devuelve su URL
export async function subirImagen(archivo) {
  const apiKey = import.meta.env.VITE_IMGBB_API_KEY;

  const formData = new FormData();
  formData.append("image", archivo);

  const respuesta = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: "POST",
    body: formData,
  });
  const datos = await respuesta.json();

  if (!datos.success) {
    throw new Error("No se pudo subir la imagen");
  }
  return datos.data.url;
}

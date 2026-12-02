import { useState } from "react";
import { toast } from "react-toastify";
import { FormularioProducto } from "../FormularioProducto/FormularioProducto";
import { crearProducto, editarProducto } from "../../firebase/productos";
import { subirImagen } from "../../servicios/imgbb";

const formularioVacio = { nombre: "", precio: "", stock: "", descripcion: "" };

// Componente contenedor: maneja la lógica del formulario (crear y editar)
export function FormularioContainer({ productoEditando, alGuardar, alCancelar }) {
  // Si estamos editando, el formulario arranca con los datos del producto
  const [datosForm, setDatosForm] = useState(
    productoEditando
      ? {
          nombre: productoEditando.nombre,
          precio: productoEditando.precio,
          stock: productoEditando.stock,
          descripcion: productoEditando.descripcion || "",
        }
      : formularioVacio,
  );
  const [imagenArchivo, setImagenArchivo] = useState(null);
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm({ ...datosForm, [name]: value });
    // Al escribir se borra el error de ese campo
    setErrores({ ...errores, [name]: "" });
  };

  const manejarCambioImagen = (evento) => {
    setImagenArchivo(evento.target.files[0]);
    setErrores({ ...errores, imagen: "" });
  };

  const validar = () => {
    const nuevosErrores = {};

    if (datosForm.nombre.trim() === "") {
      nuevosErrores.nombre = "El nombre es obligatorio.";
    }
    if (datosForm.precio === "" || Number(datosForm.precio) <= 0) {
      nuevosErrores.precio = "El precio debe ser mayor a 0.";
    }
    if (datosForm.stock === "" || Number(datosForm.stock) < 0) {
      nuevosErrores.stock = "El stock no puede ser negativo.";
    }
    // La imagen solo es obligatoria al crear
    if (!productoEditando && !imagenArchivo) {
      nuevosErrores.imagen = "Seleccioná una imagen.";
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    const formulario = evento.target;

    if (!validar()) {
      return;
    }

    setGuardando(true);
    try {
      let imagen = productoEditando ? productoEditando.imagen : "";
      if (imagenArchivo) {
        imagen = await subirImagen(imagenArchivo);
      }

      const producto = {
        nombre: datosForm.nombre.trim(),
        precio: Number(datosForm.precio),
        stock: Number(datosForm.stock),
        descripcion: datosForm.descripcion.trim(),
        imagen: imagen,
      };

      if (productoEditando) {
        const editado = await editarProducto(productoEditando.id, producto);
        toast.success("Producto actualizado");
        alGuardar(editado);
      } else {
        const creado = await crearProducto(producto);
        toast.success("Producto creado");
        alGuardar(creado);
        // Limpiamos el formulario (reset también vacía el input de la imagen)
        setDatosForm(formularioVacio);
        setImagenArchivo(null);
        formulario.reset();
      }
    } catch {
      toast.error("No se pudo guardar el producto. Intentá de nuevo.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <FormularioProducto
      datosForm={datosForm}
      errores={errores}
      editando={Boolean(productoEditando)}
      imagenActual={productoEditando ? productoEditando.imagen : ""}
      guardando={guardando}
      manejarCambio={manejarCambio}
      manejarCambioImagen={manejarCambioImagen}
      manejarEnvio={manejarEnvio}
      alCancelar={alCancelar}
    />
  );
}

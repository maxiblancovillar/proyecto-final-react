import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "./config";

const productosRef = collection(db, "productos");

export async function obtenerProductos() {
  const respuesta = await getDocs(productosRef);
  return respuesta.docs.map((documento) => ({ id: documento.id, ...documento.data() }));
}

export async function obtenerProducto(id) {
  const documento = await getDoc(doc(db, "productos", id));
  if (!documento.exists()) {
    return null;
  }
  return { id: documento.id, ...documento.data() };
}

// Devuelve el producto creado con el id que le puso Firestore
export async function crearProducto(producto) {
  const nuevo = await addDoc(productosRef, producto);
  return { id: nuevo.id, ...producto };
}

export async function editarProducto(id, producto) {
  await updateDoc(doc(db, "productos", id), producto);
  return { id, ...producto };
}

export async function eliminarProducto(id) {
  await deleteDoc(doc(db, "productos", id));
}

// Sube a Firestore los productos del JSON viejo (se usa una sola vez)
export async function cargarProductosIniciales() {
  const respuesta = await fetch("/data/productos.json");
  const productosJson = await respuesta.json();

  const creados = [];
  for (const prod of productosJson) {
    const { nombre, precio, stock, descripcion, imagen } = prod;
    const creado = await crearProducto({ nombre, precio, stock, descripcion, imagen });
    creados.push(creado);
  }
  return creados;
}

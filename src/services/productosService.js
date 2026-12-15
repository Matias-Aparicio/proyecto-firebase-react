import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";

const productosRef = collection(db, "productos");

function normalizarProducto(raw) {
  return {
    nombre: raw.nombre.trim(),
    precio: Number(raw.precio),
    stock: Number(raw.stock),
    oferta: Boolean(raw.oferta),
    imagen: raw.imagen.trim(),
    categoria: (raw.categoria || "General").trim(),
  };
}

export async function obtenerProductos({ soloOferta = false } = {}) {
  const consulta = soloOferta
    ? query(productosRef, where("oferta", "==", true))
    : productosRef;

  const snapshot = await getDocs(consulta);
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function crearProducto(datos) {
  const docRef = await addDoc(productosRef, normalizarProducto(datos));
  return docRef.id;
}

export async function actualizarProducto(id, datos) {
  const docRef = doc(db, "productos", id);
  await updateDoc(docRef, normalizarProducto(datos));
}

export async function eliminarProducto(id) {
  const docRef = doc(db, "productos", id);
  await deleteDoc(docRef);
}
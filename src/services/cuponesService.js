import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
} from "firebase/firestore";
import { db } from "../firebase/config";

const cuponesRef = collection(db, "cupones");

export async function obtenerCupones() {
  const snapshot = await getDocs(cuponesRef);
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function crearCupon({ codigo, descuento }) {
  const docRef = await addDoc(cuponesRef, {
    codigo: codigo.trim().toUpperCase(),
    descuento: Number(descuento),
    activo: true,
  });
  return docRef.id;
}

export async function eliminarCupon(id) {
  const docRef = doc(db, "cupones", id);
  await deleteDoc(docRef);
}
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

const equipoRef = collection(db, "equipo");

export async function obtenerEquipo() {
  const snapshot = await getDocs(equipoRef);
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}
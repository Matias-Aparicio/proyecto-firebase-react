import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CarritoProvider } from "./context/CarritoContext";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import RutaProtegida from "./components/RutaProtegida";
import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import Nosotros from "./pages/Nosotros";
import Login from "./pages/Login";
import PanelAdmin from "./pages/PanelAdmin";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CarritoProvider>
          <Navbar />
          <main className="contenedor-principal">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/admin"
                element={
                  <RutaProtegida>
                    <PanelAdmin />
                  </RutaProtegida>
                }
              />
            </Routes>
          </main>
        </CarritoProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
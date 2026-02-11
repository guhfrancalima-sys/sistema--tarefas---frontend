import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

import Usuario from "./pages/Usuario.jsx";
import CadastrarTarefas from "./pages/CadastrarTarefas.jsx";
import AnalisarTarefas from "./pages/AnalisarTarefas.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container main">
        <Routes>
          <Route path="/" element={<Usuario />} />
          <Route path="/cadastrar" element={<CadastrarTarefas />} />
          <Route path="/analisar" element={<AnalisarTarefas />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}




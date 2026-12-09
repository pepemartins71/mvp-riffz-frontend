import { Route, Routes } from "react-router";
import Layout from "./componentes/Layout/Layout.jsx";
import Inicio from "./paginas/Inicio.jsx";
import Riffs from "./paginas/Riffs.jsx";
import DetalheRiff from "./paginas/DetalheRiff.jsx";
import MeuTreino from "./paginas/MeuTreino.jsx";
import NaoEncontrada from "./paginas/NaoEncontrada.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="riffs" element={<Riffs />} />
        <Route path="riffs/:id" element={<DetalheRiff />} />
        <Route path="treino" element={<MeuTreino />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  );
}

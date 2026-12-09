import { useState } from "react";
import Botao from "../Botao/Botao.jsx";
import "./CampoBusca.css";

export default function CampoBusca({ valorInicial = "", placeholder = "Buscar riffs", aoBuscar }) {
  const [termo, setTermo] = useState(valorInicial);

  function enviar(evento) {
    evento.preventDefault();
    aoBuscar(termo.trim());
  }

  return (
    <form className="campo-busca" role="search" onSubmit={enviar}>
      <label htmlFor="campo-busca" className="visualmente-oculto">
        {placeholder}
      </label>
      <input
        type="search"
        id="campo-busca"
        value={termo}
        placeholder={placeholder}
        onChange={(evento) => setTermo(evento.target.value)}
      />
      <Botao type="submit">Buscar</Botao>
    </form>
  );
}

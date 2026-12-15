import { useEffect, useRef } from "react";
import Botao from "../Botao/Botao.jsx";
import "./DialogoConfirmacao.css";

export default function DialogoConfirmacao({ aberto, titulo, textoConfirmar = "Confirmar", aoConfirmar, aoCancelar, children }) {
  const dialogo = useRef(null);

  useEffect(() => {
    if (aberto) {
      dialogo.current.showModal();
    } else {
      dialogo.current.close();
    }
  }, [aberto]);

  return (
    <dialog
      ref={dialogo}
      className="dialogo"
      onCancel={(evento) => {
        evento.preventDefault();
        aoCancelar();
      }}
    >
      <h2>{titulo}</h2>
      <div className="dialogo__texto">{children}</div>
      <div className="dialogo__acoes">
        <Botao variante="discreto" onClick={aoCancelar}>
          Cancelar
        </Botao>
        <Botao variante="perigo" onClick={aoConfirmar}>
          {textoConfirmar}
        </Botao>
      </div>
    </dialog>
  );
}

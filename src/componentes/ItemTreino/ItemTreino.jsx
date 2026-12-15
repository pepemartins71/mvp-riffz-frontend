import { Link } from "react-router";
import { ESTILOS } from "../../dados/rotulos.js";
import Botao from "../Botao/Botao.jsx";
import Tooltip from "../Tooltip/Tooltip.jsx";
import { contar } from "../../utilitarios/texto.js";
import "./ItemTreino.css";

export default function ItemTreino({ riff, sessoes, aoRemover }) {
  const recorde = sessoes.reduce((maior, sessao) => Math.max(maior, sessao.bpm), 0);
  const minutos = sessoes.reduce((total, sessao) => total + sessao.minutos, 0);
  const progresso = Math.min(100, Math.round((recorde / riff.bpm) * 100));

  return (
    <li className="item-treino">
      <div className="item-treino__info">
        <Link to={`/riffs/${riff.id}`} className="item-treino__titulo">
          {riff.titulo}
        </Link>
        <span className="item-treino__detalhe">
          {ESTILOS[riff.estilo]} · {contar(sessoes.length, "sessão", "sessões")} · {minutos} min
        </span>
      </div>

      <Tooltip texto={`Seu melhor andamento até agora: ${recorde || "nenhum"} de ${riff.bpm} BPM`}>
        <div className="item-treino__progresso" tabIndex={0}>
          <div className="item-treino__barra">
            <div style={{ width: `${progresso}%` }}></div>
          </div>
          <span>
            {recorde}/{riff.bpm}
          </span>
        </div>
      </Tooltip>

      <div className="item-treino__acoes">
        <Botao variante="discreto" para={`/riffs/${riff.id}`}>
          Tocar
        </Botao>
        <Botao variante="discreto" className="botao--perigo" onClick={() => aoRemover(riff)}>
          Remover
        </Botao>
      </div>
    </li>
  );
}

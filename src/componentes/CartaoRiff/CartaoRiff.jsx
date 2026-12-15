import { ESTILOS, NIVEIS } from "../../dados/rotulos.js";
import Botao from "../Botao/Botao.jsx";
import BotaoTreino from "../BotaoTreino/BotaoTreino.jsx";
import Tooltip from "../Tooltip/Tooltip.jsx";
import "./CartaoRiff.css";

export default function CartaoRiff({ riff }) {
  const nivel = NIVEIS[riff.nivel];

  return (
    <li className="cartao-riff">
      <div className="cartao-riff__topo">
        <span className="cartao-riff__estilo">{ESTILOS[riff.estilo]}</span>
        <Tooltip texto={nivel.explicacao}>
          <span className={`nivel nivel--${riff.nivel}`} tabIndex={0}>
            {nivel.rotulo}
          </span>
        </Tooltip>
      </div>

      <h3>{riff.titulo}</h3>
      <p className="cartao-riff__descricao">{riff.descricao}</p>

      <dl className="cartao-riff__dados">
        <div>
          <dt>BPM</dt>
          <dd>{riff.bpm}</dd>
        </div>
        <div>
          <dt>Afinação</dt>
          <dd>{riff.afinacao}</dd>
        </div>
        <div>
          <dt>Técnica</dt>
          <dd>{riff.tecnica}</dd>
        </div>
      </dl>

      <div className="cartao-riff__acoes">
        <Botao para={`/riffs/${riff.id}`}>Abrir riff</Botao>
        <BotaoTreino riffId={riff.id} />
      </div>
    </li>
  );
}

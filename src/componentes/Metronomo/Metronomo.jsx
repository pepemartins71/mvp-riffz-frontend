import Botao from "../Botao/Botao.jsx";
import Tooltip from "../Tooltip/Tooltip.jsx";
import "./Metronomo.css";

const BPM_MINIMO = 40;
const BPM_MAXIMO = 220;

export default function Metronomo({ bpm, bpmAlvo, aoMudarBpm, tocando, passo, comSom, aoAlternar, aoAlternarSom }) {
  const tempo = passo < 0 ? -1 : Math.floor(passo / 2) % 4;

  function ajustar(valor) {
    aoMudarBpm(Math.min(BPM_MAXIMO, Math.max(BPM_MINIMO, valor)));
  }

  return (
    <div className="metronomo">
      <div className="metronomo__leds" aria-hidden="true">
        {[0, 1, 2, 3].map((indice) => (
          <span
            key={indice}
            className={indice === tempo ? "metronomo__led metronomo__led--aceso" : "metronomo__led"}
          ></span>
        ))}
      </div>

      <div className="metronomo__andamento">
        <Tooltip texto="Diminui 5 BPM">
          <button type="button" className="metronomo__ajuste" onClick={() => ajustar(bpm - 5)} aria-label="Diminuir andamento">
            −
          </button>
        </Tooltip>
        <label className="metronomo__bpm">
          <output>{bpm}</output>
          <span>BPM</span>
          <input
            type="range"
            min={BPM_MINIMO}
            max={BPM_MAXIMO}
            value={bpm}
            onChange={(evento) => ajustar(Number(evento.target.value))}
            aria-label="Andamento em BPM"
          />
        </label>
        <Tooltip texto="Aumenta 5 BPM">
          <button type="button" className="metronomo__ajuste" onClick={() => ajustar(bpm + 5)} aria-label="Aumentar andamento">
            +
          </button>
        </Tooltip>
      </div>

      <div className="metronomo__acoes">
        <Botao variante="principal" onClick={aoAlternar} aria-pressed={tocando}>
          {tocando ? "Parar" : "Tocar junto"}
        </Botao>
        <Tooltip texto={comSom ? "Desliga o clique e deixa só a marcação na tablatura" : "Liga o clique a cada tempo"}>
          <Botao variante="discreto" onClick={aoAlternarSom} aria-pressed={comSom}>
            {comSom ? "Som ligado" : "Som desligado"}
          </Botao>
        </Tooltip>
        {bpm !== bpmAlvo && (
          <Tooltip texto={`Volta ao andamento original do riff, ${bpmAlvo} BPM`}>
            <Botao variante="discreto" onClick={() => aoMudarBpm(bpmAlvo)}>
              Andamento do riff
            </Botao>
          </Tooltip>
        )}
      </div>
    </div>
  );
}

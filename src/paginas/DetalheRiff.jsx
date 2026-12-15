import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { buscarRiff } from "../servicos/riffs.js";
import { ESTILOS, NIVEIS } from "../dados/rotulos.js";
import { useTreino } from "../contextos/TreinoContexto.jsx";
import useMetronomo from "../hooks/useMetronomo.js";
import Aviso from "../componentes/Aviso/Aviso.jsx";
import Botao from "../componentes/Botao/Botao.jsx";
import BotaoTreino from "../componentes/BotaoTreino/BotaoTreino.jsx";
import Carregando from "../componentes/Carregando/Carregando.jsx";
import Metronomo from "../componentes/Metronomo/Metronomo.jsx";
import Tablatura from "../componentes/Tablatura/Tablatura.jsx";
import Tooltip from "../componentes/Tooltip/Tooltip.jsx";
import "./DetalheRiff.css";

export default function DetalheRiff() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { adicionarRiff } = useTreino();
  const [resultado, setResultado] = useState({ id: null, riff: null, erro: "" });
  const [bpm, setBpm] = useState(100);

  useEffect(() => {
    let ativo = true;

    buscarRiff(id)
      .then((dados) => {
        if (ativo) {
          setResultado({ id, riff: dados, erro: "" });
          setBpm(dados.bpm);
        }
      })
      .catch((motivo) => ativo && setResultado({ id, riff: null, erro: motivo.message }));

    return () => {
      ativo = false;
    };
  }, [id]);

  // enquanto a busca do id atual não volta, a página mostra o carregando
  const { riff, erro } = resultado.id === id ? resultado : { riff: null, erro: "" };

  const metronomo = useMetronomo(bpm, riff ? riff.passos.length : 16);

  function registrarPratica() {
    adicionarRiff(riff.id);
    navigate("/treino", { state: { riffId: riff.id } });
  }

  if (erro) {
    return (
      <Aviso tipo="erro" titulo="Riff não encontrado" acao={<Botao para="/riffs">Ver todos os riffs</Botao>}>
        {erro}
      </Aviso>
    );
  }

  if (!riff) {
    return <Carregando texto="Carregando o riff..." />;
  }

  const nivel = NIVEIS[riff.nivel];

  return (
    <article className="detalhe">
      <Link to="/riffs" className="detalhe__voltar">
        ← Todos os riffs
      </Link>

      <header className="detalhe__cabecalho">
        <p className="detalhe__estilo">
          {ESTILOS[riff.estilo]}
          <Tooltip texto={nivel.explicacao} posicao="baixo">
            <span className={`nivel nivel--${riff.nivel}`} tabIndex={0}>
              {nivel.rotulo}
            </span>
          </Tooltip>
        </p>
        <h1>{riff.titulo}</h1>
        <p className="detalhe__descricao">{riff.descricao}</p>

        <dl className="detalhe__dados">
          <div>
            <dt>Andamento alvo</dt>
            <dd>{riff.bpm} BPM</dd>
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

        <div className="detalhe__acoes">
          <BotaoTreino riffId={riff.id} />
          <Tooltip texto="Abre o seu treino com este riff já escolhido no formulário">
            <Botao variante="discreto" onClick={registrarPratica}>
              Registrar prática
            </Botao>
          </Tooltip>
        </div>
      </header>

      <section className="detalhe__secao">
        <div className="detalhe__titulo-secao">
          <h2>Tablatura</h2>
          <Tooltip texto="Cada linha é uma corda, com a mais aguda em cima. O número é a casa a apertar; 0 é corda solta e x é nota abafada.">
            <button type="button" className="detalhe__ajuda" aria-label="Como ler a tablatura">
              ?
            </button>
          </Tooltip>
        </div>

        <Metronomo
          bpm={bpm}
          bpmAlvo={riff.bpm}
          aoMudarBpm={setBpm}
          tocando={metronomo.tocando}
          passo={metronomo.passo}
          comSom={metronomo.comSom}
          aoAlternar={metronomo.alternar}
          aoAlternarSom={metronomo.alternarSom}
        />

        <div className="detalhe__tablatura">
          <Tablatura passos={riff.passos} afinacao={riff.afinacao} passoAtual={metronomo.passo} />
        </div>
      </section>

      <section className="detalhe__secao">
        <h2>Dicas</h2>
        <ol className="detalhe__dicas">
          {riff.dicas.map((dica) => (
            <li key={dica}>{dica}</li>
          ))}
        </ol>
      </section>
    </article>
  );
}

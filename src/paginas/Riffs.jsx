import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { listarRiffs } from "../servicos/riffs.js";
import { ESTILOS, NIVEIS } from "../dados/rotulos.js";
import Aviso from "../componentes/Aviso/Aviso.jsx";
import Botao from "../componentes/Botao/Botao.jsx";
import CampoBusca from "../componentes/CampoBusca/CampoBusca.jsx";
import Carregando from "../componentes/Carregando/Carregando.jsx";
import CartaoRiff from "../componentes/CartaoRiff/CartaoRiff.jsx";
import SeletorOpcoes from "../componentes/SeletorOpcoes/SeletorOpcoes.jsx";
import "./Riffs.css";

const TODOS = "todos";

const OPCOES_ESTILO = [
  { valor: TODOS, rotulo: "Todos" },
  ...Object.entries(ESTILOS).map(([valor, rotulo]) => ({ valor, rotulo })),
];

const OPCOES_NIVEL = [
  { valor: TODOS, rotulo: "Todos" },
  ...Object.entries(NIVEIS).map(([valor, nivel]) => ({ valor, rotulo: nivel.rotulo })),
];

function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export default function Riffs() {
  const [parametros, setParametros] = useSearchParams();
  const [riffs, setRiffs] = useState([]);
  const [situacao, setSituacao] = useState("carregando");
  const [tentativa, setTentativa] = useState(0);

  const busca = parametros.get("busca") ?? "";
  const estilo = parametros.get("estilo") ?? TODOS;
  const nivel = parametros.get("nivel") ?? TODOS;

  useEffect(() => {
    let ativo = true;

    listarRiffs()
      .then((dados) => {
        if (ativo) {
          setRiffs(dados);
          setSituacao("pronto");
        }
      })
      .catch(() => ativo && setSituacao("erro"));

    return () => {
      ativo = false;
    };
  }, [tentativa]);

  function mudarFiltro(chave, valor) {
    const novos = new URLSearchParams(parametros);
    if (!valor || valor === TODOS) {
      novos.delete(chave);
    } else {
      novos.set(chave, valor);
    }
    setParametros(novos);
  }

  function tentarDeNovo() {
    setSituacao("carregando");
    setTentativa(tentativa + 1);
  }

  const termo = normalizar(busca);
  const encontrados = riffs.filter(
    (riff) =>
      (estilo === TODOS || riff.estilo === estilo) &&
      (nivel === TODOS || riff.nivel === nivel) &&
      (!termo || normalizar(`${riff.titulo} ${riff.tecnica} ${ESTILOS[riff.estilo]}`).includes(termo))
  );

  return (
    <>
      <div className="barra">
        <div>
          <h1>Riffs</h1>
          {situacao === "pronto" && (
            <p className="barra__resumo">
              {encontrados.length} de {riffs.length} riffs
            </p>
          )}
        </div>
        <CampoBusca
          key={busca}
          valorInicial={busca}
          placeholder="Buscar por nome, técnica ou estilo"
          aoBuscar={(texto) => mudarFiltro("busca", texto)}
        />
      </div>

      <div className="filtros">
        <SeletorOpcoes rotulo="Estilo" opcoes={OPCOES_ESTILO} valor={estilo} aoMudar={(valor) => mudarFiltro("estilo", valor)} />
        <SeletorOpcoes rotulo="Nível" opcoes={OPCOES_NIVEL} valor={nivel} aoMudar={(valor) => mudarFiltro("nivel", valor)} />
      </div>

      {situacao === "carregando" && <Carregando texto="Carregando riffs..." />}

      {situacao === "erro" && (
        <Aviso tipo="erro" titulo="Erro ao carregar os riffs" acao={<Botao onClick={tentarDeNovo}>Tentar de novo</Botao>}>
          Não foi possível ler o acervo agora.
        </Aviso>
      )}

      {situacao === "pronto" && encontrados.length === 0 && (
        <Aviso
          titulo="Nenhum riff encontrado"
          acao={
            <Botao variante="discreto" onClick={() => setParametros({})}>
              Limpar busca e filtros
            </Botao>
          }
        >
          {busca ? `Nada com "${busca}" nesses filtros.` : "Nenhum riff combina com esses filtros."}
        </Aviso>
      )}

      {situacao === "pronto" && encontrados.length > 0 && (
        <ul className="grade-riffs">
          {encontrados.map((riff) => (
            <CartaoRiff key={riff.id} riff={riff} />
          ))}
        </ul>
      )}
    </>
  );
}

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { listarRiffs } from "../servicos/riffs.js";
import { ESTILOS } from "../dados/rotulos.js";
import Aviso from "../componentes/Aviso/Aviso.jsx";
import CampoBusca from "../componentes/CampoBusca/CampoBusca.jsx";
import Carregando from "../componentes/Carregando/Carregando.jsx";
import CartaoRiff from "../componentes/CartaoRiff/CartaoRiff.jsx";
import "./Inicio.css";

function diaDoAno() {
  const hoje = new Date();
  const inicio = new Date(hoje.getFullYear(), 0, 0);
  return Math.floor((hoje - inicio) / 86400000);
}

export default function Inicio() {
  const navigate = useNavigate();
  const [riffs, setRiffs] = useState([]);
  const [situacao, setSituacao] = useState("carregando");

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
  }, []);

  function buscar(texto) {
    navigate(texto ? `/riffs?busca=${encodeURIComponent(texto)}` : "/riffs");
  }

  const riffDoDia = riffs.length > 0 ? riffs[diaDoAno() % riffs.length] : null;
  const paraComecar = riffs.filter((riff) => riff.nivel === "iniciante" && riff.id !== riffDoDia?.id).slice(0, 2);
  const porEstilo = Object.entries(ESTILOS).map(([valor, rotulo]) => ({
    valor,
    rotulo,
    total: riffs.filter((riff) => riff.estilo === valor).length,
  }));

  return (
    <div className="inicio">
      <section className="inicio__abertura">
        <h1>Riffs curtos para estudar com metrônomo</h1>
        <p>
          Cada riff do acervo tem dois compassos, tablatura, andamento e dicas de execução. Escolha um, toque junto com o
          metrônomo e anote no seu treino até onde chegou.
        </p>
        <CampoBusca placeholder="Buscar por nome, técnica ou estilo" aoBuscar={buscar} />
      </section>

      {situacao === "carregando" && <Carregando texto="Afinando o acervo..." />}

      {situacao === "erro" && (
        <Aviso tipo="erro" titulo="Erro ao carregar os riffs">
          Recarregue a página para tentar de novo.
        </Aviso>
      )}

      {situacao === "pronto" && (
        <div className="inicio__colunas">
          <div className="inicio__principal">
            <section>
              <h2 className="inicio__titulo-secao">Riff do dia</h2>
              <ul className="grade-riffs">
                <CartaoRiff riff={riffDoDia} />
              </ul>
            </section>

            <section>
              <h2 className="inicio__titulo-secao">Para começar</h2>
              <ul className="grade-riffs">
                {paraComecar.map((riff) => (
                  <CartaoRiff key={riff.id} riff={riff} />
                ))}
              </ul>
            </section>
          </div>

          <aside className="inicio__estilos">
            <h2 className="inicio__titulo-secao">Por estilo</h2>
            <ul>
              {porEstilo.map((item) => (
                <li key={item.valor}>
                  <Link to={`/riffs?estilo=${item.valor}`}>
                    {item.rotulo}
                    <span>{item.total}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}
    </div>
  );
}

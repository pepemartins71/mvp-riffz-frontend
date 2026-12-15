import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { listarRiffs } from "../servicos/riffs.js";
import { useTreino } from "../contextos/TreinoContexto.jsx";
import { contar } from "../utilitarios/texto.js";
import Aviso from "../componentes/Aviso/Aviso.jsx";
import Botao from "../componentes/Botao/Botao.jsx";
import Carregando from "../componentes/Carregando/Carregando.jsx";
import DialogoConfirmacao from "../componentes/DialogoConfirmacao/DialogoConfirmacao.jsx";
import FormularioSessao from "../componentes/FormularioSessao/FormularioSessao.jsx";
import ItemTreino from "../componentes/ItemTreino/ItemTreino.jsx";
import "./MeuTreino.css";

function formatarData(iso) {
  return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

export default function MeuTreino() {
  const { riffs: idsNoTreino, sessoes, removerRiff, guardarSessao } = useTreino();
  const { state } = useLocation();
  const [acervo, setAcervo] = useState([]);
  const [situacao, setSituacao] = useState("carregando");
  const [paraRemover, setParaRemover] = useState(null);
  const [avisoRemocao, setAvisoRemocao] = useState("");

  useEffect(() => {
    let ativo = true;

    listarRiffs()
      .then((dados) => {
        if (ativo) {
          setAcervo(dados);
          setSituacao("pronto");
        }
      })
      .catch(() => ativo && setSituacao("erro"));

    return () => {
      ativo = false;
    };
  }, []);

  function confirmarRemocao() {
    removerRiff(paraRemover.id);
    setAvisoRemocao(`${paraRemover.titulo} saiu do seu treino.`);
    setParaRemover(null);
  }

  const riffs = acervo.filter((riff) => idsNoTreino.includes(riff.id));
  const minutosTotais = sessoes.reduce((total, sessao) => total + sessao.minutos, 0);
  const tituloDoRiff = (id) => acervo.find((riff) => riff.id === id)?.titulo;
  const sessoesDoRiff = paraRemover ? sessoes.filter((sessao) => sessao.riffId === paraRemover.id).length : 0;

  return (
    <>
      <div className="barra">
        <div>
          <h1>Meu treino</h1>
          {situacao === "pronto" && (
            <p className="barra__resumo">
              {contar(riffs.length, "riff", "riffs")} · {contar(sessoes.length, "sessão", "sessões")} ·{" "}
              {minutosTotais} min praticados
            </p>
          )}
        </div>
      </div>

      {avisoRemocao && (
        <div className="treino__aviso">
          <Aviso
            tipo="info"
            titulo="Removido"
            acao={
              <Botao variante="discreto" onClick={() => setAvisoRemocao("")}>
                Fechar
              </Botao>
            }
          >
            {avisoRemocao}
          </Aviso>
        </div>
      )}

      {situacao === "carregando" && <Carregando texto="Carregando seu treino..." />}

      {situacao === "erro" && (
        <Aviso tipo="erro" titulo="Erro ao carregar o treino">
          Recarregue a página para tentar de novo.
        </Aviso>
      )}

      {situacao === "pronto" && riffs.length === 0 && (
        <Aviso
          titulo="Seu treino está vazio"
          acao={
            <Botao variante="principal" para="/riffs">
              Escolher riffs
            </Botao>
          }
        >
          Use o botão "+ Treino" nos riffs que quer estudar.
        </Aviso>
      )}

      {situacao === "pronto" && riffs.length > 0 && (
        <div className="treino">
          <div className="treino__principal">
            <section>
              <h2 className="treino__titulo">Riffs em estudo</h2>
              <ul>
                {riffs.map((riff) => (
                  <ItemTreino
                    key={riff.id}
                    riff={riff}
                    sessoes={sessoes.filter((sessao) => sessao.riffId === riff.id)}
                    aoRemover={setParaRemover}
                  />
                ))}
              </ul>
            </section>

            <section>
              <h2 className="treino__titulo">Últimas sessões</h2>
              {sessoes.length === 0 ? (
                <p className="treino__vazio">Nenhuma sessão registrada ainda.</p>
              ) : (
                <ol className="historico">
                  {sessoes.slice(0, 10).map((sessao) => (
                    <li key={sessao.id}>
                      <span className="historico__data">{formatarData(sessao.data)}</span>
                      <span className="historico__riff">{tituloDoRiff(sessao.riffId)}</span>
                      <span className="historico__numeros">
                        {sessao.bpm} BPM · {sessao.minutos} min
                      </span>
                      {sessao.observacao && <span className="historico__observacao">{sessao.observacao}</span>}
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </div>

          <aside className="treino__lateral">
            <FormularioSessao riffs={riffs} riffInicial={state?.riffId} aoRegistrar={guardarSessao} />
          </aside>
        </div>
      )}

      <DialogoConfirmacao
        aberto={paraRemover !== null}
        titulo="Remover do treino"
        textoConfirmar="Remover"
        aoConfirmar={confirmarRemocao}
        aoCancelar={() => setParaRemover(null)}
      >
        <p>
          Remover <strong>{paraRemover?.titulo}</strong> do seu treino?
          {sessoesDoRiff === 1 && " A sessão registrada dele também será apagada."}
          {sessoesDoRiff > 1 && ` As ${sessoesDoRiff} sessões registradas dele também serão apagadas.`}
        </p>
      </DialogoConfirmacao>
    </>
  );
}

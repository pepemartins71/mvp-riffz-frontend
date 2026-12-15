import { useEffect, useState } from "react";
import { enviarSessao } from "../../servicos/treino.js";
import Aviso from "../Aviso/Aviso.jsx";
import Botao from "../Botao/Botao.jsx";
import "./FormularioSessao.css";

function validar(bpm, minutos) {
  const erros = {};
  if (!bpm) {
    erros.bpm = "Informe o andamento que você conseguiu tocar.";
  } else if (bpm < 40 || bpm > 220) {
    erros.bpm = "Use um valor entre 40 e 220 BPM.";
  }
  if (!minutos) {
    erros.minutos = "Informe quanto tempo você praticou.";
  } else if (minutos < 1 || minutos > 240) {
    erros.minutos = "Use um valor entre 1 e 240 minutos.";
  }
  return erros;
}

export default function FormularioSessao({ riffs, riffInicial, aoRegistrar }) {
  const [riffId, setRiffId] = useState(riffInicial ?? riffs[0].id);
  const [bpm, setBpm] = useState("");
  const [minutos, setMinutos] = useState("");
  const [observacao, setObservacao] = useState("");
  const [erros, setErros] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [confirmacao, setConfirmacao] = useState("");

  // se o riff escolhido sair do treino, o formulário volta para o primeiro da lista
  const selecionado = riffs.some((riff) => riff.id === Number(riffId)) ? Number(riffId) : riffs[0].id;

  useEffect(() => {
    if (!confirmacao) {
      return;
    }
    const espera = setTimeout(() => setConfirmacao(""), 6000);
    return () => clearTimeout(espera);
  }, [confirmacao]);

  async function enviar(evento) {
    evento.preventDefault();
    const novosErros = validar(Number(bpm), Number(minutos));
    setErros(novosErros);
    setConfirmacao("");
    if (Object.keys(novosErros).length > 0) {
      return;
    }

    setEnviando(true);
    const sessao = await enviarSessao({
      riffId: selecionado,
      bpm: Number(bpm),
      minutos: Number(minutos),
      observacao: observacao.trim(),
    });
    aoRegistrar(sessao);
    setEnviando(false);

    const riff = riffs.find((item) => item.id === sessao.riffId);
    const chegou = sessao.bpm >= riff.bpm ? " Você chegou no andamento do riff!" : "";
    setConfirmacao(`${riff.titulo}: ${sessao.bpm} BPM por ${sessao.minutos} min.${chegou}`);
    setBpm("");
    setMinutos("");
    setObservacao("");
  }

  return (
    <form className="formulario-sessao" onSubmit={enviar} noValidate>
      <h2>Registrar sessão</h2>

      <div className="campo">
        <label htmlFor="sessao-riff">Riff</label>
        <select id="sessao-riff" value={selecionado} onChange={(evento) => setRiffId(evento.target.value)}>
          {riffs.map((riff) => (
            <option key={riff.id} value={riff.id}>
              {riff.titulo} ({riff.bpm} BPM)
            </option>
          ))}
        </select>
      </div>

      <div className="formulario-sessao__linha">
        <div className={erros.bpm ? "campo campo--invalido" : "campo"}>
          <label htmlFor="sessao-bpm">BPM alcançado</label>
          <input
            type="number"
            id="sessao-bpm"
            inputMode="numeric"
            value={bpm}
            onChange={(evento) => setBpm(evento.target.value)}
            aria-invalid={!!erros.bpm}
            aria-describedby={erros.bpm ? "erro-bpm" : undefined}
          />
          {erros.bpm && (
            <span className="campo__erro" id="erro-bpm">
              {erros.bpm}
            </span>
          )}
        </div>

        <div className={erros.minutos ? "campo campo--invalido" : "campo"}>
          <label htmlFor="sessao-minutos">Minutos</label>
          <input
            type="number"
            id="sessao-minutos"
            inputMode="numeric"
            value={minutos}
            onChange={(evento) => setMinutos(evento.target.value)}
            aria-invalid={!!erros.minutos}
            aria-describedby={erros.minutos ? "erro-minutos" : undefined}
          />
          {erros.minutos && (
            <span className="campo__erro" id="erro-minutos">
              {erros.minutos}
            </span>
          )}
        </div>
      </div>

      <div className="campo">
        <label htmlFor="sessao-observacao">Observação (opcional)</label>
        <textarea
          id="sessao-observacao"
          rows={3}
          value={observacao}
          placeholder="Ex.: a troca do compasso 2 ainda trava"
          onChange={(evento) => setObservacao(evento.target.value)}
        />
      </div>

      <Botao type="submit" variante="principal" carregando={enviando}>
        Registrar
      </Botao>

      {confirmacao && (
        <Aviso tipo="sucesso" titulo="Sessão registrada">
          {confirmacao}
        </Aviso>
      )}
    </form>
  );
}

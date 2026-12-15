import { createContext, useContext, useEffect, useState } from "react";

const CHAVE = "riffz:treino";
const VAZIO = { riffs: [], sessoes: [] };

const TreinoContexto = createContext(null);

function lerSalvo() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) ?? VAZIO;
  } catch {
    return VAZIO;
  }
}

export function TreinoProvider({ children }) {
  const [treino, setTreino] = useState(lerSalvo);

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(treino));
  }, [treino]);

  function adicionarRiff(id) {
    setTreino((atual) => (atual.riffs.includes(id) ? atual : { ...atual, riffs: [...atual.riffs, id] }));
  }

  function removerRiff(id) {
    setTreino((atual) => ({
      riffs: atual.riffs.filter((riffId) => riffId !== id),
      sessoes: atual.sessoes.filter((sessao) => sessao.riffId !== id),
    }));
  }

  function guardarSessao(sessao) {
    setTreino((atual) => ({ ...atual, sessoes: [sessao, ...atual.sessoes] }));
  }

  const valor = {
    riffs: treino.riffs,
    sessoes: treino.sessoes,
    estaNoTreino: (id) => treino.riffs.includes(id),
    adicionarRiff,
    removerRiff,
    guardarSessao,
  };

  return <TreinoContexto.Provider value={valor}>{children}</TreinoContexto.Provider>;
}

export function useTreino() {
  return useContext(TreinoContexto);
}

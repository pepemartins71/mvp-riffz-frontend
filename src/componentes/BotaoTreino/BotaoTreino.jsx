import { useEffect, useState } from "react";
import { useTreino } from "../../contextos/TreinoContexto.jsx";
import Botao from "../Botao/Botao.jsx";
import Tooltip from "../Tooltip/Tooltip.jsx";

export default function BotaoTreino({ riffId }) {
  const { estaNoTreino, adicionarRiff } = useTreino();
  const [acabouDeAdicionar, setAcabouDeAdicionar] = useState(false);

  useEffect(() => {
    if (!acabouDeAdicionar) {
      return;
    }
    const espera = setTimeout(() => setAcabouDeAdicionar(false), 1800);
    return () => clearTimeout(espera);
  }, [acabouDeAdicionar]);

  if (acabouDeAdicionar) {
    return (
      <Botao variante="sucesso" para="/treino" role="status">
        Adicionado ao treino
      </Botao>
    );
  }

  if (estaNoTreino(riffId)) {
    return (
      <Tooltip texto="Este riff já está na sua lista. Clique para ver o treino.">
        <Botao variante="discreto" para="/treino">
          No treino
        </Botao>
      </Tooltip>
    );
  }

  return (
    <Tooltip texto="Guarda o riff na sua lista de estudo">
      <Botao
        onClick={() => {
          adicionarRiff(riffId);
          setAcabouDeAdicionar(true);
        }}
      >
        + Treino
      </Botao>
    </Tooltip>
  );
}

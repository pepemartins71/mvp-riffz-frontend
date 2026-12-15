import "./Tablatura.css";

const PASSOS_POR_COMPASSO = 8;

function nomesDasCordas(afinacao) {
  return afinacao === "Drop D" ? ["e", "B", "G", "D", "A", "D"] : ["e", "B", "G", "D", "A", "E"];
}

function dividirEmCompassos(passos) {
  const compassos = [];
  for (let i = 0; i < passos.length; i += PASSOS_POR_COMPASSO) {
    compassos.push(passos.slice(i, i + PASSOS_POR_COMPASSO));
  }
  return compassos;
}

export default function Tablatura({ passos, afinacao, passoAtual = -1 }) {
  const cordas = nomesDasCordas(afinacao);
  const compassos = dividirEmCompassos(passos);

  return (
    <div className="tablatura" role="img" aria-label={`Tablatura em ${compassos.length} compassos, afinação ${afinacao}`}>
      {compassos.map((compasso, indiceCompasso) => (
        <div className="tablatura__compasso" key={indiceCompasso}>
          <div className="tablatura__cordas">
            {cordas.map((corda, indice) => (
              <span key={indice}>{corda}</span>
            ))}
          </div>

          {compasso.map((notas, indicePasso) => {
            const numero = indiceCompasso * PASSOS_POR_COMPASSO + indicePasso;
            return (
              <div
                key={numero}
                className={numero === passoAtual ? "tablatura__passo tablatura__passo--atual" : "tablatura__passo"}
              >
                {cordas.map((_, indiceCorda) => {
                  const nota = notas.find(([corda]) => corda === indiceCorda + 1);
                  return (
                    <span key={indiceCorda} className="tablatura__casa">
                      {nota && <b>{nota[1]}</b>}
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

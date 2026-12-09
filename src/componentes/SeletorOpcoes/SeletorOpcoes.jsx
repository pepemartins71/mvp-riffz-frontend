import "./SeletorOpcoes.css";

export default function SeletorOpcoes({ rotulo, opcoes, valor, aoMudar }) {
  return (
    <fieldset className="seletor">
      <legend className="seletor__rotulo">{rotulo}</legend>
      <div className="seletor__opcoes">
        {opcoes.map((opcao) => (
          <button
            key={opcao.valor}
            type="button"
            className={opcao.valor === valor ? "seletor__opcao seletor__opcao--ativa" : "seletor__opcao"}
            aria-pressed={opcao.valor === valor}
            onClick={() => aoMudar(opcao.valor)}
          >
            {opcao.rotulo}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

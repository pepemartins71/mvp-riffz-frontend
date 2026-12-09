import "./Carregando.css";

export default function Carregando({ texto = "Carregando..." }) {
  return (
    <div className="carregando" role="status">
      <span className="carregando__medidor" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </span>
      {texto}
    </div>
  );
}

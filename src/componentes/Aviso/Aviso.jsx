import "./Aviso.css";

export default function Aviso({ tipo = "vazio", titulo, children, acao }) {
  return (
    <div className={`aviso aviso--${tipo}`} role={tipo === "erro" ? "alert" : "status"}>
      {titulo && <strong className="aviso__titulo">{titulo}</strong>}
      {children && <div className="aviso__texto">{children}</div>}
      {acao && <div className="aviso__acao">{acao}</div>}
    </div>
  );
}

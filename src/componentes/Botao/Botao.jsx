import { Link } from "react-router";
import "./Botao.css";

export default function Botao({ variante, para, carregando = false, className = "", children, ...resto }) {
  const classes = ["botao", variante && `botao--${variante}`, carregando && "botao--carregando", className]
    .filter(Boolean)
    .join(" ");

  if (para) {
    return (
      <Link to={para} className={classes} {...resto}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" {...resto} className={classes} disabled={carregando || resto.disabled} aria-busy={carregando}>
      {children}
    </button>
  );
}

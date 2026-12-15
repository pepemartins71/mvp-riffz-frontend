import { useState } from "react";
import { Link, NavLink } from "react-router";
import "./Cabecalho.css";

const LINKS = [
  { para: "/", rotulo: "Início" },
  { para: "/riffs", rotulo: "Riffs" },
  { para: "/treino", rotulo: "Meu treino" },
];

export default function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="cabecalho">
      <div className="cabecalho__conteudo">
        <Link to="/" className="cabecalho__marca" onClick={() => setMenuAberto(false)}>
          Riffz<span className="cabecalho__slogan">acervo de riffs para estudar</span>
        </Link>

        <button
          type="button"
          className="cabecalho__alternar"
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          Menu
        </button>

        <nav id="menu-principal" className={menuAberto ? "menu menu--aberto" : "menu"}>
          {LINKS.map((link) => (
            <NavLink
              key={link.para}
              to={link.para}
              end={link.para === "/"}
              className="menu__link"
              onClick={() => setMenuAberto(false)}
            >
              {link.rotulo}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

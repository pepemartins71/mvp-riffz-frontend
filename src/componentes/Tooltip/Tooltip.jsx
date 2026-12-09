import { cloneElement, useId, useState } from "react";
import "./Tooltip.css";

export default function Tooltip({ texto, posicao = "cima", children }) {
  const [visivel, setVisivel] = useState(false);
  const id = useId();

  return (
    <span
      className="tooltip"
      onMouseEnter={() => setVisivel(true)}
      onMouseLeave={() => setVisivel(false)}
      onFocus={() => setVisivel(true)}
      onBlur={() => setVisivel(false)}
      onKeyDown={(evento) => evento.key === "Escape" && setVisivel(false)}
    >
      {cloneElement(children, { "aria-describedby": id })}
      <span role="tooltip" id={id} className={`tooltip__balao tooltip__balao--${posicao}`} hidden={!visivel}>
        {texto}
      </span>
    </span>
  );
}

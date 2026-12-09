import { useLocation, useNavigate } from "react-router";
import Botao from "../componentes/Botao/Botao.jsx";
import "./NaoEncontrada.css";

export default function NaoEncontrada() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <section className="nao-encontrada">
      <p className="nao-encontrada__codigo">404</p>
      <h1>Essa casa não existe no braço</h1>
      <p className="nao-encontrada__texto">
        Não encontramos nada em <code>{pathname}</code>. Confira o endereço ou volte para o acervo.
      </p>
      <div className="nao-encontrada__acoes">
        <Botao variante="discreto" onClick={() => navigate(-1)}>
          Voltar
        </Botao>
        <Botao variante="principal" para="/riffs">
          Ver os riffs
        </Botao>
      </div>
    </section>
  );
}

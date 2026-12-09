import { Link, useLocation } from "react-router";

export default function NaoEncontrada() {
  const { pathname } = useLocation();

  return (
    <section className="nao-encontrada">
      <p className="nao-encontrada__codigo">404</p>
      <h1>Essa casa não existe no braço</h1>
      <p>
        Não encontramos nada em <code>{pathname}</code>.
      </p>
      <Link to="/riffs">Ver os riffs</Link>
    </section>
  );
}

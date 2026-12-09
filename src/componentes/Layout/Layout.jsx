import { Outlet } from "react-router";
import Cabecalho from "../Cabecalho/Cabecalho.jsx";

export default function Layout() {
  return (
    <>
      <Cabecalho />
      <main className="principal">
        <Outlet />
      </main>
    </>
  );
}

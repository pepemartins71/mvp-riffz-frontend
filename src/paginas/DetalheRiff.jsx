import { useParams } from "react-router";

export default function DetalheRiff() {
  const { id } = useParams();
  return <h1>Riff {id}</h1>;
}

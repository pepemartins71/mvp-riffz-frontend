import riffs from "../dados/riffs.json";

// o tempo de resposta simula a ida a um servidor
const ATRASO = 700;

function responder(dados) {
  return new Promise((resolve) => setTimeout(() => resolve(structuredClone(dados)), ATRASO));
}

function falhar(mensagem) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(mensagem)), ATRASO));
}

export function listarRiffs() {
  return responder(riffs);
}

export function buscarRiff(id) {
  const riff = riffs.find((item) => item.id === Number(id));
  if (!riff) {
    return falhar(`Não existe riff com o código ${id}.`);
  }
  return responder(riff);
}

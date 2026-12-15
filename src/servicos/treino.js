const ATRASO = 600;

// simula o envio da sessão para um servidor
export function enviarSessao(sessao) {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ ...sessao, id: crypto.randomUUID(), data: new Date().toISOString() }), ATRASO)
  );
}

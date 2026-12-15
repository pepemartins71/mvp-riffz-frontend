import { useEffect, useRef, useState } from "react";

function clicar(contexto, forte) {
  const agora = contexto.currentTime;
  const oscilador = contexto.createOscillator();
  const volume = contexto.createGain();

  oscilador.frequency.value = forte ? 1600 : 1000;
  volume.gain.setValueAtTime(0.25, agora);
  volume.gain.exponentialRampToValueAtTime(0.001, agora + 0.05);

  oscilador.connect(volume).connect(contexto.destination);
  oscilador.start(agora);
  oscilador.stop(agora + 0.05);
}

// cada passo da tablatura é uma colcheia: dois passos por tempo
export default function useMetronomo(bpm, totalPassos) {
  const [tocando, setTocando] = useState(false);
  const [passo, setPasso] = useState(-1);
  const [comSom, setComSom] = useState(true);
  const passoRef = useRef(-1);
  const comSomRef = useRef(comSom);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!tocando) {
      return;
    }

    function avancar() {
      passoRef.current = (passoRef.current + 1) % totalPassos;
      setPasso(passoRef.current);
      if (comSomRef.current && passoRef.current % 2 === 0) {
        clicar(audioRef.current, passoRef.current % 8 === 0);
      }
    }

    avancar();
    const intervalo = setInterval(avancar, 60000 / bpm / 2);
    return () => clearInterval(intervalo);
  }, [tocando, bpm, totalPassos]);

  useEffect(() => {
    return () => audioRef.current?.close();
  }, []);

  function alternar() {
    if (tocando) {
      passoRef.current = -1;
      setPasso(-1);
      setTocando(false);
      return;
    }
    if (!audioRef.current || audioRef.current.state === "closed") {
      audioRef.current = new AudioContext();
    }
    audioRef.current.resume();
    setTocando(true);
  }

  function alternarSom() {
    comSomRef.current = !comSom;
    setComSom(!comSom);
  }

  return { tocando, passo, comSom, alternar, alternarSom };
}

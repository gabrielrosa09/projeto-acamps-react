import { useState, useEffect, useRef } from "react";

export function useTimer(segundosIniciais, ativo) {
  const [segundos, setSegundos] = useState(segundosIniciais);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!ativo) return;

    setSegundos(segundosIniciais);
    intervalRef.current = setInterval(() => {
      setSegundos((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [ativo, segundosIniciais]);

  const parar = () => clearInterval(intervalRef.current);

  const min = String(Math.floor(segundos / 60)).padStart(2, "0");
  const seg = String(segundos % 60).padStart(2, "0");
  const expirado = segundos === 0;

  return { display: `${min}:${seg}`, expirado, parar };
}

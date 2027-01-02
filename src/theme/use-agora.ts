import { useEffect, useState } from 'react';

const UM_MINUTO = 60_000;

/** Mantém a paisagem e a data certas mesmo com o aplicativo aberto por horas. */
export function useAgora() {
  const [agora, setAgora] = useState(() => new Date());

  useEffect(() => {
    const relogio = setInterval(() => setAgora(new Date()), UM_MINUTO);
    return () => clearInterval(relogio);
  }, []);

  return agora;
}

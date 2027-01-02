import Svg, { Circle, Path } from 'react-native-svg';

import { useTema } from '@/theme/use-tema';

const TAMANHO = 48;
const ESPESSURA = 6;
const RAIO = (TAMANHO - ESPESSURA) / 2;
const VOLTA = 2 * Math.PI * RAIO;

/** Decorativo: o texto ao lado informa o progresso. */
export function Anel({ feitas, total }: { feitas: number; total: number }) {
  const { cores } = useTema();
  const centro = TAMANHO / 2;
  const completo = total > 0 && feitas === total;

  return (
    <Svg width={TAMANHO} height={TAMANHO} aria-hidden>
      <Circle
        cx={centro}
        cy={centro}
        r={RAIO}
        fill="none"
        stroke={cores.trilho}
        strokeWidth={ESPESSURA}
      />
      {feitas > 0 && (
        <Circle
          cx={centro}
          cy={centro}
          r={RAIO}
          fill="none"
          stroke={cores.sucesso}
          strokeWidth={ESPESSURA}
          strokeLinecap="round"
          strokeDasharray={[(VOLTA * feitas) / total, VOLTA]}
          transform={`rotate(-90 ${centro} ${centro})`}
        />
      )}
      {completo && (
        <Path
          d="M16 24.5l5.5 5.5L32.5 19"
          fill="none"
          stroke={cores.sucesso}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
}

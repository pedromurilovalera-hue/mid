import Svg, { Path } from 'react-native-svg';

/** Símbolo do Central Familiar: um telhado e o caminho de casa. */
export function Marca({ tamanho = 38, corDoCaminho }: { tamanho?: number; corDoCaminho: string }) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 48 48" aria-hidden>
      <Path
        d="M6 23 24 7l18 16"
        fill="none"
        stroke="#E8563F"
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M26 24c0 6-12 6-12 12 0 4 5 6 12 6"
        fill="none"
        stroke={corDoCaminho}
        strokeWidth={7}
        strokeLinecap="round"
      />
    </Svg>
  );
}

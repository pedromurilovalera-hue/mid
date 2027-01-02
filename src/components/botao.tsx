import { Pressable, StyleSheet } from 'react-native';

import { ALTURA_MINIMA_TOQUE, espaco } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { Icone, type NomeIcone } from './icone';
import { Texto } from './texto';

type Props = {
  titulo: string;
  aoTocar: () => void;
  variante?: 'principal' | 'secundario';
  icone?: NomeIcone;
  desativado?: boolean;
};

/** A borda de baixo dá volume; ao toque, o botão afunda. */
export function Botao({
  titulo,
  aoTocar,
  variante = 'principal',
  icone,
  desativado = false,
}: Props) {
  const { cores } = useTema();
  const principal = variante === 'principal';
  const corDoTexto = desativado ? 'textoSuave' : principal ? 'sobreAcao' : 'primaria';
  const aparencia = desativado
    ? { backgroundColor: cores.trilho, borderColor: cores.trilho }
    : principal
      ? { backgroundColor: cores.acao, borderColor: cores.acaoBorda }
      : { backgroundColor: cores.superficie, borderColor: cores.contornoCampo };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={titulo}
      disabled={desativado}
      onPress={aoTocar}
      style={({ pressed }) => [
        estilos.base,
        aparencia,
        !principal && !desativado && estilos.contorno,
        pressed && estilos.pressionado,
      ]}
    >
      {icone && <Icone nome={icone} cor={cores[corDoTexto]} />}
      <Texto variante="forte" cor={corDoTexto} style={estilos.titulo}>
        {titulo}
      </Texto>
    </Pressable>
  );
}

const PROFUNDIDADE = 4;

const estilos = StyleSheet.create({
  base: {
    minHeight: ALTURA_MINIMA_TOQUE + PROFUNDIDADE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.s,
    paddingHorizontal: espaco.l,
    paddingVertical: 10,
    borderRadius: 18,
    borderBottomWidth: PROFUNDIDADE,
  },
  contorno: { borderWidth: 1.5, borderBottomWidth: PROFUNDIDADE },
  titulo: { flexShrink: 1, textAlign: 'center' },
  pressionado: { transform: [{ translateY: 2 }], opacity: 0.88 },
});

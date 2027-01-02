# Central Familiar

Aplicativo de organização pessoal, estudantil e familiar. Esta é a **Etapa 1 (fundação)**: visual,
menu e telas com conteúdo fictício. **Nada é salvo**, e não há conta, nuvem nem integração com
outros serviços.

## O que você precisa

- Um computador com Windows, macOS ou Linux
- [Node.js](https://nodejs.org) 22.13 ou mais novo (uma versão LTS)
- Um celular Android com o **Expo Go** compatível com o **SDK 58**, disponível em
  [expo.dev/go](https://expo.dev/go)
- Computador e celular na mesma rede Wi-Fi

## Como abrir no Android

```bash
git clone https://github.com/pedromurilovalera-hue/mid.git
cd mid
git checkout claude/dazzling-keller-5sl2ci
npm ci
npm start
```

Abra o Expo Go no celular e leia o QR code mostrado no terminal.

**Não conectou?** Confira se os dois estão no mesmo Wi-Fi e se o firewall do computador permite o
Node.js. **Versão incompatível?** Instale o Expo Go do SDK 58 pelo endereço acima.

Para ver no navegador do computador, use `npm run web`.

## O que testar no celular

1. Abra as cinco abas e confira se os nomes aparecem inteiros.
2. No Início, marque todas as tarefas e veja o caminho acender, toque em **Adicionar** e no botão de perfil.
3. Em **Mais > Amostra visual**, teste o campo, os botões e o erro.
4. Ative o tema escuro do Android.
5. Aumente o tamanho da letra nas configurações do Android.
6. Ative o modo avião com o aplicativo aberto e troque de aba.

## Comandos

| Comando                 | Para que serve                       |
| ----------------------- | ------------------------------------ |
| `npm run check`         | Tipos, lint, formatação e testes     |
| `npm test`              | Testes, nos modos Android e iOS      |
| `npm run test:coverage` | Testes com cobertura (mínimo de 80%) |
| `npm run format`        | Formata os arquivos                  |

## Organização do código

- `src/app/`: telas e navegação. Cada arquivo é uma rota.
- `src/components/`: peças visuais reutilizáveis
- `src/theme/`: cores, espaçamentos e tema claro/escuro
- `assets/cena/`: paisagem em camadas, gerada pelo código em `tools/paisagem/`
- `src/demo/`: conteúdo fictício
- `src/__tests__/`: testes
- `docs/decisoes.md`: decisões, limitações e pendências

# Decisões do projeto

Só entra em "Aprovado" o que foi confirmado pelo usuário.

## Aprovado

| Data       | Decisão                                                                          |
| ---------- | -------------------------------------------------------------------------------- |
| 2026-12-31 | App pessoal, estudantil e familiar, utilizável por uma pessoa sozinha            |
| 2026-12-31 | Sem integrações com serviços externos e sem custos nesta fase                    |
| 2026-12-31 | Primeira versão local, sem conta nem nuvem, e funcional offline                  |
| 2026-12-31 | Testes iniciais no Android, com base multiplataforma                             |
| 2026-12-31 | Privado por padrão; administradores não veem conteúdo pessoal                    |
| 2026-12-31 | Menu: Início, Organização, Estudos, Família e Mais (reavaliar após ver as telas) |
| 2026-12-31 | Organização pessoal antes do mural                                               |
| 2026-12-31 | Assistente começa com regras no aparelho, em etapa futura                        |
| 2026-12-31 | Sincronização e compartilhamento ficam para etapas futuras                       |
| 2027-01-02 | Visual azul com paisagem em 3D no Início, que muda com a hora do dia             |
| 2027-01-02 | Revisão das telas limitada à interface, sem funções novas                        |

## Escolhas técnicas da fundação

- **Expo SDK 58, React Native 0.88 e TypeScript 6.0.** São as versões do modelo oficial do SDK 58.
  O TypeScript 7 ainda não é aceito pela ferramenta de lint.
- **ESLint 9.** É aceito pela configuração do Expo, mas já saiu do suporte oficial. Rever na próxima
  atualização do Expo.
- **Letra Onest.** Gratuita e incluída no aplicativo, então funciona sem internet. Se não carregar, o
  aplicativo abre com a letra do sistema.
- **O caminho de casa (proposta de identidade).** Cada tarefa feita acende uma lanterna no caminho; com
  tudo feito, a casa se ilumina. A lista de tarefas repete o mesmo caminho. Com mais ou menos de quatro
  tarefas, as lanternas mostram a proporção concluída.
- **Símbolo.** Telhado vermelho com o caminho embaixo. É uma proposta, ainda sem aprovação.
- **Paisagem.** Modelada no Blender em camadas (céu, montanhas, vale e luzes), em `assets/cena/`. Manhã
  das 5h às 12h, tarde até as 18h, noite no restante. O código fica em `tools/paisagem/`.
- **Movimento.** Nuvens, fumaça, estrelas e profundidade ao rolar. Nuvens, fumaça e estrelas param com
  a tela fora de vista ou se a pessoa pediu menos movimento no sistema.
- **Cores por área.** Cada área tem uma cor e um ícone fixos. A cor nunca é a única informação.
- **Marcar tarefas.** Funciona só enquanto o aplicativo está aberto, para avaliar o visual.
- **Botão Adicionar.** Por enquanto só avisa que a função virá depois. Em telas baixas ou com letra
  muito grande, deixa de flutuar para não cobrir a lista.
- **Tema automático.** Segue o sistema. Uma escolha manual exige guardar a preferência, então fica
  para quando houver armazenamento.
- **Limites de ampliação.** O texto comum cresce sem limite. Rótulos do menu param em 1,2x e títulos
  de tela em 1,2x, para não serem cortados em telas de 320 px.
- **Compras em Organização**, porque a área Casa ainda não existe.
- **Amostra visual.** Tela temporária para avaliar os componentes. Remover antes da versão final.

## Backup exportável (diretriz para a próxima etapa)

Ainda não implementado, pois não há dados. Ao criar o armazenamento, propor:

- identificador único, espaço, autor, criação e última alteração em cada registro;
- arquivo de backup com número de versão, para backups antigos continuarem abrindo;
- validação do arquivo antes de restaurar, sem apagar dados existentes em silêncio;
- proteção do arquivo, porque ele conterá informações pessoais;
- teste de exportar e restaurar como critério de aceite.

O banco local criptografado (SQLCipher) não funciona no Expo Go. Quando chegar essa etapa, será
preciso gerar um aplicativo próprio para testes.

## Limitações atuais

- Nada é salvo.
- Ícone e tela de abertura são os padrões do Expo; o logotipo está pendente.
- `npm audit` aponta 15 alertas (11 moderados e 4 altos) em ferramentas de teste e de geração do
  app, sem correção compatível por enquanto. Reavaliar a cada atualização do Expo.
- Durante o desenvolvimento, a ferramenta do Expo tenta acessar servidores da própria Expo. O código
  do aplicativo não faz chamadas de rede.
- Ainda não testado em um celular real nem em emulador.

## Pendente

- Teste no Android do usuário
- Saúde, documentos, metas e hábitos
- Nome e logotipo finais
- Criptografia de ponta a ponta e regras para menores, antes de abrir a outras pessoas

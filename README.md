# b4dRoBot

Assistente pessoal: um time de Bots com nome que trabalha nas suas máquinas, com conversas
diretas, grupos, rotinas, operação do computador e apps conectados. Cada passo arriscado espera
aprovação.

Projeto de uso próprio, derivado do [RoBot Bot](https://github.com/w01fb0ss/PiBot) (Apache 2.0) e
mantido de forma independente.

## Diferenças em relação ao original

- Não procura nem instala atualizações (desktop e Android).
- Não usa o catálogo remoto de funções; valem as funções que vêm no código.
- O Gmail conecta somente por senha de app.
- O modelo local de memória é baixado direto do autor dele, no Hugging Face.
- Não há relay padrão: o celular e os runners só funcionam depois que você sobe o seu
  ([guia](docs/guide/en/15-self-hosting-relay.md)).
- Sem o provedor patrocinado do original.

## Executar a partir do código

Requisitos: Node do arquivo [`.nvmrc`](.nvmrc) e pnpm 12.

```sh
git clone https://github.com/rafaelgeronimo/b4dRoBot.git
cd b4dRoBot
git config core.hooksPath .githooks
pnpm install
pnpm dev
```

`B4DROBOT_DATA_DIR` separa os dados de desenvolvimento. Outros comandos:

| Comando | Para quê |
|---|---|
| `pnpm check` | Instalação travada, typecheck, lint, matriz de políticas e testes |
| `pnpm check:changed [base]` | As mesmas verificações só no que mudou |
| `pnpm verify` | `check`, build e testes de ponta a ponta |
| `pnpm build` | Build com electron-vite (sem instalador) |

## Organização

| Pasta | Conteúdo |
|---|---|
| `apps/desktop` | App Electron |
| `apps/mobile` | App Android (React Native + Expo) |
| `apps/relay` | Relay para celular e runners (Cloudflare Worker) |
| `apps/runner`, `apps/cli` | Runner sem interface e linha de comando |
| `apps/plugins` | Plugins incluídos |
| `packages/*` | O cérebro e suas capacidades; veja [AGENTS.md](AGENTS.md) |
| `docs/guide`, `docs/privacy` | Guia do usuário e conexões de saída |
| `tests`, `tools` | Testes e ferramentas de desenvolvimento |

O núcleo do agente é o [pi](https://github.com/earendil-works/pi), usado somente em
`packages/agent`.

## Licença

Apache 2.0: veja [LICENSE](LICENSE), [NOTICE](NOTICE) e
[THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES).

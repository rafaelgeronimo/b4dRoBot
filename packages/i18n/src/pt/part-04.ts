import type { TranslationKey } from "../zh.ts";

export const part04: Partial<Record<TranslationKey, string>> = {
  "permissions.short.computer": "Cada tarefa pergunta antes com um cartão de aprovação",
  "permissions.short.connector":
    "Ferramentas de leitura seguem este nível; escritas passam por um rascunho",
  "permissions.short.send_out": "Enviar como você é confirmado toda vez",
  "permissions.short.read_ai_config": "Aprovado a cada vez; o conteúdo é ocultado antes",
  "permissions.short.read_messages": "Os próprios tópicos e o histórico de grupo permitido",
  "permissions.short.docker": "Privilégio alto; desligado por padrão",
  "permissions.short.strictSandbox":
    "Um comando bloqueado nunca recebe oferta para rodar fora do isolamento",
  "permissions.short.yoloUnisolated":
    "Ligar exige consentimento para rodar direto. Desligado, comandos comuns exigem aprovação individual.",
  "permissions.commandEnv": "Comandos e isolamento",
  "permissions.pathsCount": "Usa o PATH do computador, mais {count} pastas",
  "permissions.pathsNone": "Usa o PATH do computador automaticamente",
  "permissions.edit": "Editar",
  "permissions.collapse": "Concluído",
  "permissions.domains": "Sites permitidos",
  "permissions.domainsCount": "Sites permitidos · {count}",
  "permissions.domainsNote":
    "Adicione sites para pedidos à web pública, navegador do Bot, serviços de imagem e vídeo e comandos isolados neste computador. Digite só o domínio, como feishu.cn. Editar a lista não muda a chave de rede.",
  "permissions.domainsNoteWindows":
    "Esta lista vale para pedidos à web pública, navegador do Bot, serviços de imagem e vídeo e comandos isolados. Comandos que rodam direto neste Windows alcançam sites além da lista.",
  "permissions.sandboxOutsideCount": "{list} · {count} regras",
  "permissions.sandboxOutsideCountOnly": "{count} regras",
  "permissions.sandboxOutsideNone": "Nenhum ainda",
  "permissions.advancedSandbox":
    "Isolamento estrito, comandos de execução direta, caminhos de busca, Docker, SSH",
  "liveIsland.kind.routine": "Rotinas",
  "liveIsland.status.chat": "Trabalhando",
  "liveIsland.status.waitingNamed": "Esperando você: {title}",
  "liveIsland.previous": "Anterior",
  "liveIsland.next": "Próximo",
};

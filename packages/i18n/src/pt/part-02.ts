import type { TranslationKey } from "../zh.ts";

export const part02: Partial<Record<TranslationKey, string>> = {
  "nativeMenu.minimize": "Minimizar",
  "nativeMenu.zoom": "Zoom",
  "nativeMenu.close": "Fechar janela",
  "nativeMenu.developer": "Desenvolvimento",
  "nativeMenu.devTools": "Ferramentas do desenvolvedor",
  "appMenu.close": "Fechar",
  "appMenu.title": "Perfil e menu do app",
  "appMenu.profile": "Seu avatar",
  "appMenu.editAvatar": "Trocar avatar",
  "appMenu.aboutYou": "Sobre você",
  "appMenu.uploadAvatar": "Enviar imagem",
  "appMenu.restoreAvatar": "Restaurar padrão",
  "appMenu.avatarHint":
    "PNG, JPEG ou WebP, até 8 MB. Recortada ao centro em quadrado e guardada só neste computador.",
  "appMenu.avatarError":
    "Não foi possível processar ou salvar a imagem. Confira se é um PNG, JPEG ou WebP válido dentro do limite.",
  "appMenu.website": "Site",
  "appMenu.productName": "b4dRoBot",
  "appMenu.about": "Sobre o b4dRoBot",
  "appMenu.feedback": "Relatar um problema",
  "appMenu.updates": "Procurar atualizações",
  "appMenu.dependencies": "Dependências de terceiros e licenças · {count}",
  "appMenu.searchDependencies": "Buscar dependências, versões ou licenças",
  "appMenu.dependenciesUnavailable": "Este ambiente não fornece um manifesto de dependências.",
  "appMenu.checking": "Procurando atualizações no site…",
  "appMenu.updateUnavailable": "Não foi possível procurar atualizações. Tente mais tarde.",
  "appMenu.update.available": "A versão {version} está disponível.",
  "appMenu.update.current": "Você está na versão mais recente.",
  "appMenu.update.not_ready":
    "O serviço de atualização do site ainda não está pronto. Tente mais tarde.",
  "appMenu.update.unavailable":
    "Não foi possível obter informações válidas de atualização. Tente mais tarde.",
  "appMenu.update.no_download":
    "Há uma versão nova, mas ainda não há download para este sistema ou arquitetura.",
  "appMenu.update.noticeLabel": "Atualização do app",
  "appMenu.update.noticeTitle": "A versão {version} está disponível",
  "appMenu.update.downloading": "Baixando {version}… {percent}%",
  "appMenu.update.downloaded": "A nova versão foi baixada e termina de instalar ao reiniciar",
  "appMenu.update.restartHint":
    "Reiniciar agora fecha o b4dRoBot e o serviço em segundo plano, instala a atualização e reabre o b4dRoBot. Escolha Depois para instalar na próxima vez que encerrar o b4dRoBot.",
  "appMenu.update.installing": "Fechando o b4dRoBot para instalar a atualização…",
  "appMenu.update.error.network":
    "Não foi possível procurar atualizações. Verifique a conexão e tente de novo.",
  "appMenu.update.error.download": "A nova versão não terminou de baixar. Tente de novo.",
  "appMenu.update.error.install":
    "Não foi possível instalar esta atualização. Tente de novo ou baixe pelo site.",
  "appMenu.update.reason.off":
    "Esta versão não procura atualizações. Para atualizar, compile de novo a partir do código.",
  "appMenu.update.reason.dev":
    "Versões de desenvolvimento não se atualizam sozinhas. Baixe pelo site.",
  "appMenu.update.reason.mac_unsigned":
    "Esta versão não é assinada para atualização pelo app. Baixe a nova versão pelo site.",
  "appMenu.update.reason.mac_location":
    "Mova o b4dRoBot para a pasta Aplicativos para atualizar pelo app, ou baixe pelo site.",
  "appMenu.update.reason.linux_format":
    "Só o AppImage consegue se atualizar. Baixe a nova versão pelo site.",
  "appMenu.update.reason.linux_deb":
    "Baixe o novo .deb pelo site, ou atualize com apt se tiver o repositório do b4dRoBot configurado.",
  "appMenu.update.update": "Atualizar",
  "appMenu.update.later": "Depois",
  "appMenu.update.restart": "Reiniciar agora",
  "appMenu.update.cancel": "Cancelar download",
  "appMenu.update.recheck": "Verificar de novo",
  "appMenu.update.notes": "Novidades",
  "appMenu.currentVersion": "Versão atual v{version}",
  "appMenu.manualUpdates":
    "Depois de iniciar e a cada poucas horas, o b4dRoBot pergunta ao servidor de atualização pela última versão. Só a informação de versão é lida; nenhum dado de identidade ou uso é enviado. Baixar e instalar sempre esperam por você.",
  "appMenu.download": "Abrir download",
  "appMenu.diagnostics": "Diagnóstico",
  "appMenu.feedbackNote":
    "Abre uma issue pré-preenchida no navegador. Você decide no GitHub se publica.",
  "appMenu.problem": "O que deu errado",
  "appMenu.problemHint": "O que você fez, o que esperava e o que aconteceu?",
  "appMenu.feedbackPrivacy":
    "Nada é enviado automaticamente. Remova chaves e dados privados antes de publicar. Os logs exportados têm dados ocultados e não contêm texto de conversas nem conteúdo de arquivos.",
  "appMenu.copyFeedback": "Copiar relato",
  "appMenu.copied": "Copiado. Nada foi enviado.",
  "office.render.page": "Página {page}",
  "office.open": "Aberto",
  "preview.title": "Pré-visualizar",
  "preview.zoom": "Zoom",
  "preview.zoomIn": "Aproximar",
  "preview.zoomOut": "Afastar",
  "messages.retry": "Refazer a partir daqui",
  "messages.retryHint":
    "Cria um novo tópico e mantém o original intacto. O texto e os anexos selecionados viram um rascunho não enviado. A aprovação automática e as aprovações únicas não são herdadas.",
  "messages.retryFiles":
    "Restaurar {count} arquivos para antes desta mensagem. Alterações posteriores nesses arquivos no tópico original serão desfeitas.",
  "messages.retryNoFiles":
    "Esta nova tentativa só ramifica a conversa. Os arquivos da pasta ficam como estão.",
  "messages.retryExternal":
    "Checkpoints restauram só os arquivos capturados. Envios externos e outras ações no sistema não são desfeitos.",
  "messages.retryUnavailable":
    "Ainda não dá para tentar de novo com segurança. Espere as execuções terminarem, verifique a sessão e os checkpoints e reabra.",
  "messages.retrySubmitted": "Pedido enviado. Verifique o status antes de criar outro tópico.",
  "messages.retryFailed":
    "Conclusão não confirmada. Verifique o status. Se falhou ou não existe, feche e pré-visualize de novo; revise os arquivos restaurados no painel de checkpoints.",
  "messages.retryDraftFailed": "Não foi possível carregar o rascunho. O envio está pausado.",
  "messages.retryDraftLoad": "Recarregar rascunho",
  "messages.destination": "Encaminhar para",
  "messages.chooseDestination": "Escolha um Bot ou grupo",
  "messages.botDestinations": "Bots",
  "messages.groupDestinations": "Grupos",
  "messages.actions": "Ações da mensagem",
  "messages.close": "Fechar",
  "messages.copy": "Copiar",
  "messages.copySelection": "Copiar texto selecionado",
  "messages.copyFailed": "Não foi possível copiar. Tente de novo.",
  "messages.translate": "Traduzir",
  "messages.translation": "Tradução",
  "messages.hideTranslation": "Ocultar tradução",
  "messages.translating": "Traduzindo…",
  "messages.translateFailed": "A tradução falhou. Verifique os ajustes do modelo e tente de novo.",
  "messages.select": "Selecionar mensagens",
  "messages.selected": "{count} selecionadas (até 50)",
  "messages.forward": "Avançar",
  "messages.forwardedTitle": "Conversa encaminhada",
  "messages.createGroup": "Criar grupo a partir das mensagens",
  "messages.preview": "Encaminhando {count} mensagens",
  "messages.attachments": "Inclui {count} anexos",
  "messages.search": "Buscar Bots ou grupos",
  "messages.loadMore": "Carregar mais conversas",
  "messages.groupMembers":
    "Escolha pelo menos 2 Bots. Os Bots da conversa de origem já estão incluídos.",
  "messages.groupName": "Nome do grupo (opcional)",
  "messages.coordinator": "Coordenador",
  "messages.note": "Contexto e instruções (opcional)",
  "messages.handoff": "Gerar resumo de repasse",
  "messages.regenerateHandoff": "Gerar resumo de novo",
  "messages.removeHandoff": "Omitir resumo",
  "messages.handoffHint":
    "Usa o modelo atual para resumir até 100 mensagens de texto recentes deste tópico e as selecionadas. Isso chama o seu modelo. Os originais vão junto; o tópico de origem fica intacto.",
  "messages.summarizing": "Preparando o resumo de repasse…",
  "messages.handoffCount": "Resumo baseado em {count} mensagens. Revise antes de enviar.",
  "messages.handoffLimited":
    "Resumo baseado em {count} mensagens, limitado por intervalo ou tamanho. Veja se falta contexto.",
  "messages.selectionFailed":
    "Não foi possível ler as mensagens selecionadas. Volte e selecione de novo.",
  "messages.selectionTooLarge":
    "As mensagens selecionadas são longas demais. Selecione menos e encaminhe de novo.",
  "messages.operationFailed":
    "Não foi possível concluir a operação. Verifique o modelo, as mensagens ou o destino.",
  "messages.pending":
    "O encaminhamento está em andamento. Verifique o status em vez de enviar de novo.",
  "messages.transferFailed":
    "O encaminhamento não terminou. Se um grupo foi criado, abra para conferir. Nenhum grupo duplicado será criado.",
  "messages.uncertain":
    "Entrega não confirmada. Verifique o status ou o destino antes de enviar de novo.",
  "messages.checkStatus": "Verificar status",
  "messages.openDestination": "Abrir destino",
  "messages.sending": "Enviando…",
  "messages.send": "Enviar",
  "messages.createAndSend": "Criar grupo e encaminhar",
  "messages.forwardedCount": "{count} mensagens encaminhadas",
  "messages.forwardedFrom": "de {chat}",
  "messages.forwardedFromTopic": "de {chat} ({topic})",
  "messages.forwardedAttachments": "Anexos: {names}",
  "messages.forwardedSummary":
    "Resumo de repasse (para referência; as mensagens originais prevalecem)",
  "messages.forwardedTruncated":
    "Algumas mensagens longas aparecem abreviadas aqui; o Bot as recebeu inteiras.",
  "messages.forwardedExpand": "Mostrar mensagens encaminhadas",
  "messages.forwardedCollapse": "Ocultar mensagens encaminhadas",
  "draft.error.unavailable":
    "Não foi possível identificar a conversa do rascunho. Abra pela conversa original.",
  "approval.rememberConnector": "Permitir que este bot use esta conexão no futuro",
  "audit.connector.draft": "O estado da confirmação de escrita mudou",
  "audit.connector.read": "Chamada de ferramenta conectada somente leitura",
  "draft.calendar.title": "Criar evento",
  "draft.calendar.calendar": "Agenda",
  "draft.calendar.default": "Agenda padrão do sistema",
  "draft.calendar.unnamed": "Agenda selecionada (nome indisponível)",
  "draft.calendar.confirmation": "Criar o evento exige que você revise agenda, horário e detalhes",
  "draft.calendar.time": "Horário e fuso",
  "draft.calendar.event": "Título",
  "draft.calendar.notes": "Notas",
  "draft.calendar.allDay": "Evento de dia inteiro",
  "draft.calendar.location": "Local",
  "draft.calendar.create": "Criar evento",
  "draft.calendar.discard": "Não criar",
  "draft.calendar.view": "Ver evento",
  "draft.calendar.check": "Verificar resultado da criação",
  "draft.calendar.status.pending": "Esperando confirmação",
  "draft.calendar.status.sending": "Criando. Não repita a ação.",
  "draft.calendar.status.sent": "Criado",
  "draft.calendar.status.discarded": "Não criado",
  "draft.calendar.status.expired":
    "A confirmação do evento expirou. Peça ao Bot para preparar de novo.",
  "draft.calendar.status.failed": "A criação falhou",
  "draft.calendar.status.unknown":
    "Resultado da criação desconhecido. Veja a Agenda antes; não vai repetir sozinho.",
  "draft.calendar.error.unavailable":
    "Não foi possível confirmar a conversa do evento. Reabra na conversa original.",
  "draft.calendar.error.load": "Não foi possível ler o evento. Tente de novo.",
  "draft.calendar.error.changed": "O evento ou a conexão mudou. Veja o resultado mais recente.",
  "draft.calendar.error.invalid":
    "Não foi possível confirmar todos os detalhes. Peça ao Bot para preparar de novo.",
  "draft.calendar.error.denied": "As permissões atuais não permitem criar eventos.",
  "draft.calendar.error.failed": "A criação falhou. Veja a Agenda antes de preparar de novo.",
  "draft.calendar.error.uncertain":
    "Não foi possível confirmar a criação. Veja a Agenda antes para não criar duas vezes.",
  "draft.title": "Rascunho de envio",
  "draft.target": "Para",
  "draft.identity": "Identidade",
  "draft.tool": "Ação",
  "draft.user": "Sua conta",
  "draft.bot": "Identidade do Bot",
  "draft.userNote": "Isto age em seu nome. Confirme a operação.",
  "draft.calendar.userNote": "Isto vai criar um evento na sua agenda “{name}”. Confirme.",
  "draft.view": "Ver conteúdo",
  "draft.reviewFirst": "Veja e revise o conteúdo antes de enviar.",
  "draft.content": "Conteúdo do rascunho",
  "draft.send": "Enviar",
  "draft.edit": "Editar",
  "draft.doneEdit": "Cancelar edições",
  "draft.discard": "Descartar",
  "draft.check": "Verificar resultado do envio",
  "draft.remember": "Permitir que este Bot envie ao mesmo destino no futuro",
  "draft.duplicateSkipped": "Envio duplicado pulado",
  "draft.status.pending": "Esperando confirmação",
  "draft.status.sending": "Enviando. Não repita a ação.",
  "draft.status.sent": "Enviado",
  "draft.status.discarded": "Descartado",
  "draft.status.expired": "O rascunho expirou. Peça ao Bot um novo.",
  "draft.status.failed": "O envio falhou",
  "draft.status.unknown":
    "Resultado do envio desconhecido. Confira o destino antes; não vai reenviar sozinho.",
  "draft.error.load": "Não foi possível ler o rascunho. Tente de novo.",
  "draft.error.changed": "O rascunho ou a conexão mudou. Veja o resultado mais recente.",
  "draft.error.invalid": "O conteúdo tem no máximo 64 KiB. Encurte antes de enviar.",
  "draft.error.denied": "As permissões atuais não permitem enviar.",
  "draft.error.failed": "O envio falhou. Confira o destino antes de preparar um novo rascunho.",
  "draft.error.uncertain":
    "Não foi possível confirmar o resultado. Verifique antes para não enviar duas vezes.",
  "draft.inboxTab": "Rascunhos",
  "connectors.commandDangerous":
    "Comando perigoso: a inicialização desta extensão bate com regras de alto risco e pode apagar dados ou mudar o sistema. Revise a origem e o comando antes de importar. Importar não autoriza a execução.",
  "connectors.importSymlink":
    "Este pacote ou o local usa um atalho (alias ou link simbólico). Para importar com segurança, escolha o local original ou um pacote sem atalhos.",
  "connectors.importSymlinkNamed":
    '"{item}" é um atalho (alias ou link simbólico) e não pode ser importado com segurança. Escolha o local original ou um pacote sem atalhos.',
  "connectors.chooseAnotherPackage": "Escolher outro pacote",
  "connectors.readToolSummary": "Ler dados desta conexão sem alterá-los.",
  "connectors.writeToolSummary":
    "Alterar dados por esta conexão conforme os ajustes de confirmação.",
  "connectors.tool.list_contacts": "Listar contatos",
  "connectors.tool.search_contacts": "Buscar contatos",
  "connectors.tool.count_contacts": "Contar contatos",
  "connectors.tool.create_contact": "Criar contato",
  "connectors.tool.update_contact": "Atualizar contato",
  "connectors.tool.delete_contact": "Apagar contato",
  "connectors.tool.list_calendars": "Listar agendas",
  "connectors.tool.list_events": "Encontrar eventos",
  "connectors.tool.create_event": "Criar evento",
  "connectors.tool.update_event": "Atualizar evento",
  "connectors.tool.delete_event": "Apagar evento",
  "connectors.tool.send_message": "Enviar mensagem",
  "connectors.tool.reply_message": "Responder mensagem",
  "connectors.tool.create_draft": "Criar rascunho",
  "connectors.tool.send_email": "Enviar e-mail",
  "connectors.confirmationCancelled":
    "Você cancelou a confirmação. A conexão não foi ativada; selecione Conectar para tentar de novo.",
  "connectors.rememberTool": "Sempre fazer este tipo de operação",
  "connectors.directGrants": "Permitido sem confirmação",
  "connectors.unavailableBot": "Bot arquivado ou indisponível",
  "connectors.unavailableGroup": "Grupo apagado ou indisponível",
  "connectors.revokeDirect": "Revogar",
  "connectors.noDirectGrants": "Nenhuma ferramenta é permitida sem confirmação ainda.",
  "connectors.recentUse": "Uso recente",
  "connectors.recentUseNote": "Do log de auditoria; argumentos e resultados não aparecem.",
  "connectors.noRecentUse": "Esta conexão ainda não foi usada.",
  "connectors.use.read": "Ler",
  "connectors.use.write": "Escrita",
  "connectors.use.done": "Deu certo",
  "connectors.use.failed": "Falhou",
  "connectors.use.denied": "Recusado",
  "connectors.use.pending": "Esperando confirmação",
  "connectors.use.running": "Em andamento",
  "connectors.use.unknownTool": "Ferramenta desconhecida",
  "connectors.use.failedCode": "Falhou ({code})",
  "connectors.use.deniedCode": "Recusado ({code})",
  "connectors.useReason.schema_unsupported":
    "Os argumentos desta ferramenta não puderam ser validados com segurança",
  "connectors.useReason.draft_resolved": "Já tratado; não enviado de novo",
  "connectors.useReason.secret_denied": "Os argumentos continham um segredo registrado; recusado",
  "connectors.useReason.call_failed": "A chamada falhou ou foi cancelada; não repetida",
  "connectors.useReason.served_elsewhere": "Fornecido por uma ferramenta nativa ou outra conexão",
  "connectors.useReason.auth_required": "Precisa autorizar de novo",
  "connectors.useReason.auth_not_configured": "A autorização não está configurada",
  "connectors.useReason.draft_expired": "Não confirmado a tempo; não enviado",
  "connectors.useReason.draft_failed": "O envio falhou",
  "connectors.useReason.draft_unknown": "Resultado desconhecido; confira no serviço",
  "connectors.use.receipt": "Ver recibo",
  "connectors.use.hideReceipt": "Ocultar recibo",
  "connectors.destinations": "Para onde vão os dados",
  "connectors.destinationsNote":
    "O que esta conexão envia e para onde, conforme os ajustes. Só categorias; sem conteúdo, argumentos ou segredos.",
  "connectors.destination.this_computer": "Só neste computador",
  "connectors.dataCategory.requests": "Pedidos que o Bot preenche (buscas, ids, intervalos)",
  "connectors.dataCategory.written_content": "Conteúdo de escritas confirmadas",
  "connectors.dataCategory.credential": "Credencial da conta (só para entrar neste serviço)",
  "connectors.lastUsed": "Último: {time}",
  "connectors.neverUsed": "Ainda não usado",
  "connectors.noDestinations": "Nenhum destino para listar.",
  "connectors.reason.not_connected": "{name} não está conectado",
  "connectors.reason.needs_auth": "{name} precisa de nova autorização",
  "connectors.reason.needs_sign_in": "{name} não fez login",
  "connectors.reason.error": "A conexão {name} falhou",
  "connectors.reason.platform_unsupported": "{name} não é suportado nesta plataforma",
  "connectors.reason.disabled": "{name} está desativado",
  "connectors.reason.no_access": "Este Bot ou grupo não tem acesso a {name}",
  "connectors.reason.no_access_bot": "Este Bot não tem acesso a {name}",
  "connectors.reason.no_access_group": "Este grupo não tem acesso a {name}",
  "connectors.reason.tool_disabled": "Esta ferramenta de {name} está desativada",
  "connectors.reason.unknown_tool": "{name} não tem ferramenta com esse nome",
  "connectors.reason.read_only_mode": "{name} permite só leituras no momento",
  "connectors.reason.available": "{name} está disponível",
  "connectors.needed.do.not_connected": "Conecte {name} na página Conexões para o Bot usar.",
  "connectors.needed.do.needs_auth":
    "A autorização de {name} expirou. Autorize de novo na página Conexões.",
  "connectors.needed.do.needs_sign_in": "Abra {name} em Conexões e escaneie o QR code para entrar.",
  "connectors.needed.do.error": "Veja o que deu errado com {name} na página Conexões e reconecte.",
  "connectors.needed.do.disabled": "Ligue {name} de novo na página Conexões.",
  "connectors.needed.do.no_access_bot":
    "Na página Conexões, adicione este Bot a quem pode usar {name}.",
  "connectors.needed.do.no_access_group":
    "Na página Conexões, adicione este grupo a quem pode usar {name}.",
  "connectors.needed.do.tool_disabled": "Ligue esta ferramenta em {name} na página Conexões.",
  "connectors.needed.do.read_only_mode":
    "Mude a confirmação de {name} na página Conexões para o Bot poder alterar dados.",
  "connectors.action.allow": "Permitir",
  "connectors.action.reauthorize": "Autorizar de novo",
  "connectors.action.signIn": "Entrar em Conexões",
  "connectors.action.settings": "Ajustes",
  "connectors.action.connect": "Conectar",
  "connectors.allowTargetNote":
    "O Bot ou grupo desta execução está selecionado. Confirme para permitir a conexão.",
  "connectors.allowTarget": "Confirmar acesso",
  "connectors.available": "Conexões disponíveis",
  "connectors.fromCatalog": "Conectar do catálogo",
  "connectors.manage": "Gerenciar",
  "connectors.advanced": "Avançado",
  "connectors.confirmationNote":
    "Perguntar antes de cada operação: rotinas também param para confirmação. Os ajustes por ferramenta em Avançado continuam valendo.",
  "connectors.confirmation": "Confirmação",
  "connectors.confirmation.read_write": "Ler direto, perguntar antes de escrever (padrão)",
  "connectors.confirmation.always_ask": "Perguntar antes de cada operação",
  "connectors.confirmation.read_only": "Somente leitura (desativa todas as escritas)",
  "connectors.audit.intent": "Mudança de conexão preparada",
  "connectors.audit.catalog": "Lista de ferramentas da conexão atualizada",
  "connectors.audit.drained": "Conexão anterior fechada",
  "connectors.audit.recovered": "Desinstalação não terminada recuperada",
  "connectors.audit.failed": "A operação da conexão falhou",
  "connectors.audit.access": "Acesso ou ferramentas da conexão mudaram",
  "connectors.audit.confirmationRestored":
    "Confirmação da conexão voltou ao padrão após atualização",
  "connectors.audit.windows": "Conexão local sem isolamento confirmada",
  "connectors.audit.plugin": "Plugin importado",
  "connectors.audit.pluginLifecycle": "Plugin ativado ou desativado",
  "connectors.audit.secretBackfill": "Referências de segredo preenchidas na atualização",
  "connectors.audit.secretBackfillFailed":
    "Referências de segredo antigas do plugin precisam de nova configuração",
  "connectors.audit.broughtOver": "Trazido de outra ferramenta de IA",
  "connectors.audit.settings": "Ajustes do plugin mudaram",
  "connectors.chooseDirectory": "Escolher pasta do plugin",
  "connectors.windowsWarning":
    "Roda sem isolamento: este comando local acessa o computador e a rede inteiros. A primeira ativação e o reinício manual exigem confirmação separada.",
  "profile.sendTargets": "Destinos de envio",
  "connectors.reauthTab": "Autorização necessária",
  "connectors.reauthNote":
    "A autorização expirou. Os Bots que usam esta conexão não continuam até ela ser renovada.",
  "connectors.viewConnection": "Ver conexão",
  "connectors.chooseJson": "Escolher pacote ou arquivo de configuração MCP",
  "connectors.customName": "Nome",
  "connectors.customUrl": "URL do MCP remoto",
  "connectors.customCommand": "Comando (sem shell)",
  "connectors.customAuth": "Autenticação",
  "connectors.customSecret": "Token de acesso a usar",
  "connectors.customSecretOther": "Digitar outro nome…",
  "connectors.customSecretNone":
    "Nenhum token de acesso ainda. Crie um em Tokens de acesso no topo direito de Conexões e escolha aqui; ou digite um nome.",
  "connectors.customArgs": "Argumentos (lista JSON)",
  "connectors.customEnv": "Ambiente (objeto JSON)",
  "connectors.customNetworkHint":
    "Separe domínios com vírgulas ou espaços. Vazio significa sem rede. npx pode precisar de registry.npmjs.org; uvx, de pypi.org.",
  "connectors.customPreviewHint":
    "Pré-visualize antes, depois escolha só importar ou importar e ativar. O valor do token nunca é escrito na configuração; é referenciado pelo nome.",
  "profile.connections": "Conexões",
  "profile.manageSecrets": "Gerenciar atribuição de segredos",
  "connectors.appUnsupported": "Não suportado neste computador",
  "connectors.unsupportedReason.eds_driver_unavailable": "Ainda não suportado no Linux",
  "connectors.unsupportedReason.douyin_linux_pending":
    "Ainda não disponível no Linux; use macOS ou Windows",
  "connectors.unsupportedReason.douyin_device_sdk_unsupported":
    "Não suportado neste computador (a versão Linux ARM não faz login)",
  "connectors.unsupportedReason.douyin_platform_unsupported":
    "Ainda não suportado nesta plataforma",
  "connectors.connectionMode": "Método de conexão",
  "connectors.appToken": "Token (só escrita)",
  "connectors.gmailEmail": "Endereço Gmail",
  "connectors.gmailAppPassword": "Senha de app (16 caracteres)",
  "connectors.oauthNote":
    "Conclua a autorização no navegador depois de conectar. Dá para cancelar quando quiser.",
  "connectors.connect": "Conectar",
  "connectors.authorize": "Autorizar no navegador",
  "connectors.authorizing": "Esperando a autorização no navegador…",
  "connectors.cancelAuth": "Cancelar autorização",
  "connectors.reauthorize": "Autorizar de novo",
  "connectors.title": "Conexões",
  "connectors.subtitle":
    "A autorização acontece neste computador; os tokens são criptografados no banco do b4dRoBot.",
  "connectors.apps": "Conexões",
  "connectors.connected": "Conectado",
  "connectors.disabled": "Desativada",
  "connectors.installations": "Meus importados",
  "connectors.add": "Adicionar",
  "connectors.import": "Importar pacote de plugin / MCP",
  "connectors.pluginFallback": "Extensão",
  "connectors.empty":
    "Nenhuma conexão ainda. Importe um JSON MCP, pré-visualize e escolha se ativa.",
  "connectors.noInstallations": "Nenhuma conexão importada ainda.",
  "connectors.more": "Próxima página",
  "connectors.previous": "Página anterior",
  "connectors.search": "Buscar conexões",
  "connectors.category.all": "Todos",
  "connectors.category.dev": "Desenvolvimento",
  "connectors.category.docs": "Documentos e design",
  "connectors.category.local": "Local",
  "connectors.category.custom": "Personalizado",
  "connectors.preset.github": "GitHub",
  "connectors.preset.notion": "Notion",
  "connectors.preset.figma": "Figma",
  "connectors.preset.calendar": "Agenda local",
  "connectors.preset.contacts": "Contatos locais",
  "connectors.preset.custom": "MCP personalizado",
  "connectors.unwired": "Conexão nativa não ligada; indisponível",
  "connectors.customNote": "Cole a configuração MCP / mcpServers / plugin.json",
  "connectors.sharedCredentialNote":
    "Esta conexão usa um token compartilhado. Substituir o valor em Tokens de acesso atualiza todas as conexões que o usam.",
  "connectors.privateCredentialsNote":
    "Abra Ajustes avançados para trocar os tokens desta conexão um a um.",
  "connectors.secretSettingsRequired":
    "Esta conexão usa um token compartilhado. Abra Tokens de acesso para trocar; o novo valor atualiza todas as conexões que o usam.",
  "connectors.openAccessTokens": "Abrir Tokens de acesso",
  "connectors.openAccessTokenNamed": "Atualize {name} em Tokens de acesso",
  "connectors.scopeNote":
    "Ferramentas ativas funcionam em conversas, subtarefas e rotinas com as permissões de origem. No modo Plano só ferramentas de leitura. Escritas usam rascunhos de envio; sua identidade sempre exige confirmação.",
  "connectors.json": "Colar configuração MCP",
  "connectors.jsonNote":
    "Escolha uma pasta de pacote, um ZIP ou um arquivo de configuração MCP, ou cole uma configuração de até 1 MB. Você revisa cada parte antes de instalar.",
  "connectors.preview": "Pré-visualizar",
  "connectors.reading": "Lendo…",
  "connectors.importOnly": "Só importar",
  "connectors.importEnable": "Importar e ativar",
  "connectors.importProgress": "Copiando arquivos {files}/{total}",
  "connectors.importNote":
    "Só importar não inicia, conecta nem autoriza. Importar e ativar começa a conectar; depois, ative as ferramentas explicitamente e confirme nos detalhes quais são somente leitura.",
  "connectors.nothingToImport":
    "Este pacote não tem habilidades, servidores MCP nem comandos para importar.",
  "connectors.expired": "A prévia expirou. Cole a configuração de novo para criar outra.",
  "connectors.expires": "A prévia expira às {time}",
  "connectors.newPreview": "Digitar novo JSON",
  "connectors.source.json": "JSON",
  "connectors.source.builtin": "Nativo",
  "connectors.source.directory": "Pasta do plugin",
  "connectors.source": "Origem: {source} · Versão: {version}",
  "connectors.previewSource": "Prévia da importação · {count} servidores",
  "connectors.previewConnections": "Adicionar {count} conexões",
  "connectors.previewToolsUnknown": "A contagem de ferramentas aparece depois de conectar.",
  "connectors.previewSkills": "Adicionar {count} habilidades a:",
  "connectors.skillTargets": "Escolher Bots ou grupos",
  "connectors.skillTargetRequired":
    "Escolha quem fica com as habilidades. Sem escolha, só as conexões são importadas.",
  "connectors.skillOnlyTargetRequired":
    "Escolha antes um Bot ou grupo acima para estas habilidades.",
  "connectors.skillsPartial":
    "A importação foi salva, mas algumas habilidades não puderam ser copiadas. As cópias feitas são mantidas. Tente de novo para copiar o resto.",
  "connectors.pendingSkillImports":
    "{count} extensões importadas têm habilidades esperando atribuição",
  "connectors.unassignedSkills": "{count} habilidades ainda sem atribuição",
  "connectors.skillCount": "{count} habilidades",
  "connectors.skillUpdates":
    "{count} habilidades têm atualização: o Bot ou grupo já tem uma cópia de importação anterior, que foi mantida como estava; nenhuma segunda cópia foi feita.",
  "connectors.assignSkills": "Atribuir",
  "connectors.connectionToolCount": "{tools} ferramentas",
  "connectors.previewComponents":
    "Componentes do plugin · {count} itens ({skills} habilidades/comandos)",
  "connectors.componentImport": "Será importado",
  "connectors.componentUnsupported": "Sem suporte",
  "connectors.generatedSecret":
    "Salvo no cofre criptografado do b4dRoBot na instalação; nunca é mostrado.",
  "connectors.generatedSetting": "Salvo como ajuste comum do b4dRoBot na instalação.",
  "connectors.unsupported.policy-bypass": "Contornaria a política e as aprovações do b4dRoBot",
  "connectors.unsupported.executable": "Pontos de entrada executáveis nunca são importados",
  "connectors.unsupported.not-supported": "Sem suporte nesta versão",
  "connectors.unsupported.secret":
    "Parece conter uma credencial, então esta habilidade foi pulada; as outras são importadas",
  "connectors.skippedCustomSkills":
    "Algumas habilidades ou comandos personalizados deste pacote ainda não são suportados e foram pulados; o resto é importado.",
  "connectors.skippedOtherNotice":
    "{count} itens deste pacote não são suportados e foram pulados (veja os detalhes técnicos abaixo).",
  "connectors.transport.http": "Endereço remoto",
  "connectors.transport.stdio": "Comando local",
  "connectors.transport.builtin": "Driver nativo",
  "connectors.network": "Domínios de rede permitidos",
  "connectors.bundledNode": "Roda com o Node incluído no b4dRoBot",
  "connectors.noNetwork": "Nenhum domínio de rede declarado",
  "connectors.remove": "Remover",
  "connectors.removeNetworkDomain": "Remover o domínio {domain}",
  "connectors.packageNetworkHint":
    "Estes domínios foram adicionados para downloads de pacotes npx / uvx. Você pode removê-los, mas o serviço pode não iniciar.",
  "connectors.configurationReviewNote":
    "Os ajustes podem mudar destinos do serviço ou o acesso à rede. Atualize a prévia com os ajustes atuais antes de importar.",
  "connectors.reviewConfiguration": "Atualizar prévia com os ajustes",
  "connectors.requiredSecrets": "Segredos necessários (só os nomes)",
  "connectors.noSecrets": "Nenhum segredo declarado",
  "connectors.auth.none": "Sem autenticação",
  "connectors.auth.bearer": "Referência a segredo Bearer",
  "connectors.auth.oauth": "Precisa de autorização no navegador",
  "connectors.auth.system": "Precisa de permissão do sistema",
  "connectors.importDefaults":
    "Quem pode usar: {access} · Confirmação: {confirmation}. Mude nos detalhes depois de importar.",
  "connectors.importVersion": "Versão: {version}",
  "connectors.previewSanitized":
    "Só o resumo higienizado do backend aparece abaixo, sem valores de cabeçalho ou ambiente.",
  "connectors.tooLarge": "A configuração passa de 1 MB. Encurte e tente de novo.",
  "connectors.importUncertain":
    "Nenhum resultado de importação recebido; o backend pode ter aceitado. Veja os plugins instalados antes de importar de novo.",
  "connectors.checkList": "Ver plugins instalados",
  "connectors.enabled": "Ativada",
  "connectors.enable": "Ativar",
  "connectors.disable": "Desativar",
  "connectors.restart": "Reiniciar",
  "connectors.updateSource": "Atualizar da origem",
  "connectors.updateSourceDiff":
    "Mudanças na origem: comandos {commands}, argumentos {arguments}, nomes de variáveis {envNames}, sites {websites}, arquivos {files}",
  "connectors.updateSourceConfirm":
    "A atualização usa os sites que você já permitiu. Se a origem mudar de site, você pode permitir o novo em Avançado. Um comando alterado exige confirmação antes de rodar como você.",
  "connectors.updateSourceNotFound": "O arquivo ou pasta de origem não foi encontrado.",
  "connectors.updateSourceDone": "Atualizado da origem; reconectando.",
  "connectors.disconnect": "Desconectar",
  "connectors.disconnectConfirm":
    "Desconectar remove as credenciais e concessões lembradas desta conexão, mas mantém a extensão instalada. Continuar?",
  "connectors.uninstall": "Remover",
  "connectors.uninstallConfirm":
    "Remover {name}? As conexões são desconectadas, e os tokens e concessões guardados pelo b4dRoBot são apagados. Histórico e registros são mantidos.",
  "connectors.uninstallConnections": "Conexões removidas junto:",
  "connectors.uninstallSkillsKept":
    "Habilidades já copiadas para Bots ou grupos são mantidas; gerencie nas habilidades de cada um depois de remover.",
  "connectors.removing": "Removendo; esperando as conexões esvaziarem…",
  "connectors.uninstallRetry": "Tentar remover de novo",
  "connectors.uninstallFailed": "A remoção falhou. Você pode tentar de novo.",
  "connectors.uninstallCancelled": "Remoção cancelada. Você pode tentar de novo.",
  "connectors.uninstallUnknown":
    "O resultado da remoção não está confirmado. Veja o estado ou tente a recuperação de novo.",
  "connectors.cleanupIncomplete":
    "A limpeza está incompleta. Os dados privados não foram marcados como removidos; tente limpar de novo.",
  "connectors.cleanupRetry": "Tentar limpeza de novo",
  "connectors.removed": "Removido",
  "connectors.removedNamed": "{name} removido",
  "connectors.status.disabled": "Importado · Desativado",
  "connectors.status.starting": "Iniciando",
  "connectors.status.ready": "Conectado",
  "connectors.status.idle": "Conectado",
  "connectors.status.needs_setup": "Precisa configurar",
  "connectors.status.needs_auth": "Autorização necessária",
  "connectors.status.error": "Erro de conexão",
  "connectors.status.stopping": "Parando",
  "connectors.setupNote":
    "Esta conexão ainda não pode ser usada. Configuração de segredo e OAuth não está disponível aqui; confira a configuração, desative e importe de novo.",
  "connectors.userIdentity": "Sua conta",
  "connectors.botIdentity": "Identidade do Bot",
  "connectors.tools": "Capacidades",
  "connectors.noTools":
    "Nenhuma ferramenta ainda. Ative a conexão e espere a descoberta, depois configure as ferramentas aqui.",
  "connectors.toolEnable": "Ativar a ferramenta {name}",
  "connectors.toolReadOnly": "Marcar {name} como somente leitura",
  "connectors.toolEnabled": "Ativar ferramenta",
  "connectors.toolReadOnlyLabel": "Confirmo que esta ferramenta é somente leitura",
  "connectors.toolMode": "Permissão da ferramenta",
  "connectors.toolModeFor": "Definir permissão de {name}",
  "connectors.toolMode.readOnly": "Somente leitura (roda direto)",
  "connectors.toolMode.confirmWrite": "Escrita · exige confirmação",
  "connectors.toolMode.disabled": "Desativada",
  "connectors.toolMode.readOnlyLocked":
    "O b4dRoBot sabe que esta ferramenta pode escrever dados, então não pode ser marcada como somente leitura. Exija confirmação ou desative.",
  "connectors.suggested": "O servidor marca esta ferramenta como somente leitura",
  "connectors.toolsNote":
    "Escolha o que esta conexão pode fazer. Ferramentas desativadas nunca são usadas. As de leitura só veem informações; alterações seguem a opção de confirmação.",
  "connectors.access": "Quem pode usar",
  "connectors.access.ask_first": "Perguntar no primeiro uso",
  "connectors.access.all": "Todos os Bots",
  "connectors.access.selected": "Bots e grupos selecionados",
  "connectors.noBots": "Nenhum Bot disponível.",
  "connectors.selectedGroups": "Grupos",
  "connectors.noGroups": "Nenhum grupo disponível.",
  "connectors.unknownGroup": "Grupo não carregado ou apagado: {id}",
  "connectors.contains": "Inclui: {tools} ferramentas · {skills} habilidades",
  "connectors.target.title": "Conexões que pode usar",
  "connectors.target.allowBot": "Permitir este Bot",
  "connectors.target.allowGroup": "Permitir este grupo",
  "connectors.target.narrow": "Limite a Bots e grupos escolhidos nos detalhes da conexão",
  "connectors.target.empty":
    "Nenhuma conexão ainda. Conecte um app ou importe uma extensão na página Conexões.",
  "connectors.noSelected":
    "Bots não selecionados não veem estas ferramentas; sem nenhum, ficam ocultas de todos.",
  "connectors.unknownBot": "Bot não carregado ou arquivado: {id}",
  "connectors.saveAccess": "Salvar acesso",
  "connectors.operation.pending": "Pendente",
  "connectors.operation.running": "Em andamento",
  "connectors.operation.stopping": "Esvaziando",
  "connectors.operation.done": "Operação concluída",
  "connectors.operation.error": "A operação falhou",
  "connectors.operation.cancelled": "Operação cancelada",
  "connectors.phase.queued": "Na fila",
  "connectors.phase.setup": "Preparando a configuração",
  "connectors.phase.connecting": "Conectando",
  "connectors.phase.discovering": "Descobrindo ferramentas",
  "connectors.phase.draining": "Esperando os recursos esvaziarem",
  "connectors.phase.finished": "Terminado",
  "connectors.operationUnknown":
    "Não foi possível verificar a operação. Ela não é considerada concluída nem parada; verifique de novo.",
  "connectors.checkOperation": "Verificar estado da operação",
  "connectors.offline":
    "Desconectado do backend. O estado atual será lido automaticamente ao reconectar.",
  "connectors.failed": "A operação falhou. Tente de novo.",
  "connectors.internal": "Erro interno; foi registrado no log.",
  "connectors.listFailed": "Esta lista não carregou; as outras não são afetadas.",
  "connectors.stale":
    "A versão mudou. O estado atual foi recarregado; revise antes de tentar de novo.",
  "connectors.invalid":
    "Configuração inválida, prévia expirada ou resumo alterado. Pré-visualize de novo.",
  "connectors.skillCopyFailed":
    "Não foi possível dar esta habilidade ao Bot: os arquivos no pacote não podem ser lidos, ou parecem ter uma chave. Apague o pacote, importe de novo e tente.",
  "connectors.urlCredentialUnsupported":
    "URLs não podem ter usuário, senha ou outras credenciais. Mova a credencial para um cabeçalho ou campo userConfig sensível.",
  "connectors.pluginSecretReferenceUnsupported":
    "Plugins não podem referenciar segredos existentes direto. Use um campo de configuração sensível.",
  "connectors.settingPathOutsideRoot":
    "Este ajuste é passado como caminho num comando local. Por segurança, argumentos de plugin não podem apontar para fora da pasta dele; escolha um caminho dentro ou passe por variável de ambiente no plugin.",
  "connectors.commandSubstitutionUnsupported":
    "Comandos MCP não podem usar substituição de variável ou segredo. Use um comando fixo; a pasta do plugin só pode ser referenciada com ${CLAUDE_PLUGIN_ROOT}.",
  "connectors.committed":
    "Esta configuração já foi importada e está desativada. Importar de novo não reativa, para preservar a desativação manual; ative na lista de conectores, ou pré-visualize de novo e escolha só importar.",
  "connectors.unavailable": "Conexão indisponível. Veja o estado atual.",
  "connectors.busy": "O backend está processando este recurso. Tente em instantes.",
  "connectors.timeout":
    "Não foi possível confirmar o resultado a tempo. Veja o estado atual antes de repetir.",
  "connectors.failure.invalid_source": "Origem de importação inválida",
  "connectors.failure.website_approval_required": "Permita este site de novo e tente a conexão.",
  "connectors.failure.source_changed": "A origem mudou; pré-visualize de novo",
  "connectors.failure.preview_expired": "A prévia expirou",
  "connectors.failure.unsupported_format": "Formato de configuração sem suporte",
  "connectors.failure.unsafe_path": "A configuração tem um caminho inseguro",
  "connectors.failure.secret_required": "Falta um segredo obrigatório",
  "connectors.keychainUnavailable":
    "Não foi possível acessar o cofre do sistema (pode precisar aprovar de novo após atualizar o app). Tente de novo e aprove o aviso, ou feche o b4dRoBot por completo e abra.",
  "connectors.failure.secret_reconfiguration_required":
    "As referências de segredo do plugin antigo não puderam ser atualizadas com segurança. Importe e configure de novo.",
  "connectors.failure.auth_required": "Entre e autorize esta conexão para usar.",
  "connectors.failure.connector_auth_not_configured":
    "A autorização não está configurada nesta conexão. Escolha um método nos ajustes dela.",
  "connectors.paste.label": "Colar dados da conexão",
  "connectors.paste.placeholder":
    "Cole uma URL de serviço, um comando local ou uma configuração MCP",
  "connectors.paste.argument": "Opção de comando {index}",
  "connectors.paste.variable": "Nome do ajuste",
  "connectors.paste.value": "Valor do ajuste",
  "connectors.paste.addArgument": "Adicionar opção de comando",
  "connectors.paste.launchOptions": "Opções de inicialização de {command}",
  "connectors.paste.addVariable": "Adicionar ajuste de ambiente",
  "connectors.paste.cwd": "Pasta de trabalho",
  "connectors.paste.pickFolder": "Escolher pasta",
  "connectors.paste.timeout": "Espera na inicialização (segundos)",
  "connectors.paste.registrySites": "Downloads usam {sites}",
  "connectors.paste.manual": "Avançado: digitar manualmente",
  "connectors.paste.mode": "Método de conexão",
  "connectors.paste.manualUrl": "Endereço do serviço",
  "connectors.paste.manualCommand": "Comando de inicialização",
  "connectors.paste.recipients": "Destinos e credenciais",
  "connectors.paste.error.duplicateNames":
    "Dois serviços têm nomes parecidos demais. Dê nomes distintos e tente de novo.",
  "connectors.paste.error.bringOverSourceChanged":
    "A origem mudou ou não pôde ser lida. Analise de novo antes de repetir.",
  "connectors.recovery.oauthRenewal":
    "Se você entrou antes de atualizar, pode precisar entrar de novo para o b4dRoBot verificar que a concessão é deste endereço.",
  "connectors.recovery.saveRemoteKey": "Salvar chave e conectar",
  "connectors.recovery.packageLogin":
    "Siga as instruções de login do serviço e selecione Tentar de novo.",
  "connectors.recovery.loginGuide": "Abrir documentação do serviço",
  "connectors.paste.fillKeys": "Informe as chaves do serviço",
  "connectors.paste.pickKeyFile": "Selecione o arquivo de configuração de novo e pré-visualize",
  "connectors.paste.fillKey": "Informe uma chave para {service} ({label})",
  "connectors.paste.error.knowledgeManaged":
    "Mude quem pode usar esta conexão na Base de conhecimento.",
  "connectors.paste.error.keyRequired": "Informe a chave real do seu serviço.",
  "connectors.paste.key": "Colar chave de acesso",
  "connectors.paste.keyNote": "O b4dRoBot criptografa as chaves novas quando você confirmar.",
  "connectors.paste.protectedFields": "{names}. Criptografadas ao conectar por padrão.",
  "connectors.paste.savedKeys":
    "Ao conectar, o b4dRoBot envia as chaves salvas {names} a este site.",
  "connectors.paste.savedKeysForProgram":
    "Ao iniciar, o b4dRoBot passa as chaves salvas {names} para {program}.",
  "connectors.paste.configurationFields": "Os ajustes usados incluem {names}.",
  "connectors.paste.useSavedKeys":
    "Permita que cada serviço acima use as chaves salvas listadas para ele.",
  "connectors.paste.error.savedKeysConsent":
    "Confirme que os serviços acima podem usar as chaves salvas listadas.",
  "connectors.paste.error.savedKeysChanged":
    "A origem mudou uma chave salva ou o destinatário. Adicione a conexão de novo para revisar e confirmar.",
  "connectors.paste.plainField": "{label} (ajuste simples)",
  "connectors.paste.plainFields": "Marcar valores como ajustes simples",
  "connectors.paste.plainFieldsNote":
    "Selecione só valores sem chaves ou informação privada. Os selecionados são salvos em texto puro.",
  "connectors.paste.savedKey": "Usar o nome de uma chave salva",
  "connectors.paste.moveKey": "Mover a chave para o cofre seguro",
  "connectors.paste.keyEnvironment": "Variável de ambiente indicada pelo provedor",
  "connectors.paste.keyEnvironmentHint":
    "Se o provedor aceitar ler a chave de uma variável de ambiente, informe o nome que ele indica. Ao confirmar, o b4dRoBot criptografa a chave e a tira do comando.",
  "connectors.paste.error.moveCommandKey":
    "O comando contém uma chave de acesso. Você pode movê-la para o cofre seguro.",
  "connectors.paste.error.keyConflict":
    "O comando tem várias chaves, ou o nome do ajuste já está em uso. Atualize a configuração original e tente de novo.",
  "connectors.paste.siteExample": "Por exemplo, api.example.com.",
  "connectors.paste.ignoredMetadata":
    "Status, aprovações automáticas e ajustes externos de outros apps ficaram de fora. O b4dRoBot aplica as próprias permissões.",
  "connectors.paste.asksToUse": "O b4dRoBot pergunta antes de cada leitura.",
  "connectors.paste.error.command": "Cole um único comando completo.",
  "connectors.paste.error.url":
    "Informe um endereço http:// ou https:// válido. Chaves de acesso vão nos ajustes de autorização.",
  "connectors.paste.error.variables":
    "Cada nome de ajuste começa com letra ou sublinhado. Use letras, números e sublinhados. Não repita nomes.",
  "connectors.paste.error.timeout": "Informe um número inteiro de 1 a 180 segundos.",
  "connectors.paste.error.sites": "Informe até 64 nomes de site válidos, como api.example.com.",
  "connectors.paste.error.key": "Cole a chave de acesso completa, sem espaços sobrando.",
  "connectors.paste.error.folder":
    "O seletor de pasta não abriu. Você pode digitar a pasta de trabalho.",
  "connectors.paste.error.json":
    "A configuração está incompleta ou com erro de formato. Copie e cole tudo de novo.",
  "connectors.paste.error.shape":
    "O b4dRoBot não achou ajustes MCP para importar. Confira se copiou a configuração completa.",
  "connectors.paste.error.unknownField":
    "A configuração tem um ajuste que o b4dRoBot não reconhece. Veja as instruções do provedor.",
  "connectors.paste.error.target": "Cada conexão precisa de um endereço de serviço ou um comando.",
  "connectors.paste.error.transport":
    "O b4dRoBot não reconheceu como o serviço conecta. Use o endereço web ou o comando local.",
  "connectors.paste.error.arguments":
    "O comando tem opções inválidas. Confira o comando ou a configuração copiada.",
  "connectors.paste.error.workingDirectory":
    "Informe o caminho completo da pasta, ou use ~/ para uma pasta dentro da sua pasta pessoal.",
  "connectors.paste.error.headers":
    "Os ajustes de acesso da conexão são inválidos. Confira os cabeçalhos e o nome da chave.",
  "connectors.paste.error.commandCredential":
    "O comando contém uma chave de acesso. Salve-a pelo ajuste de ambiente documentado pelo provedor e remova a opção do comando.",
  "connectors.recovery.authorize": "Continuar para autorização",
  "connectors.recovery.extend": "Esperar mais e tentar de novo",
  "connectors.recovery.runAsMe": "Rodar como eu (exige confirmação)",
  "connectors.recovery.reconfirm": "Confirmar de novo",
  "connectors.recovery.login": "Mostrar instruções de login",
  "connectors.recovery.copyLogin": "Copiar comando de login do Terminal",
  "connectors.recovery.loginCopied":
    "Comando copiado. Cole e rode no Terminal, depois selecione Tentar de novo.",
  "connectors.recovery.loginRun":
    "Copie o comando abaixo e rode no Terminal, depois selecione Tentar de novo.",
  "connectors.recovery.loginInstructions":
    "Abra o guia do provedor e siga os passos de login no Terminal deste programa. Depois selecione Tentar de novo.",
  "connectors.recovery.importPaths": "Importar pastas de comandos e tentar de novo",
  "connectors.recovery.windowsPaths":
    "O b4dRoBot vai ler as pastas de comandos configuradas no Windows para este computador e sua conta. Você pode revisar antes de salvar.",
  "connectors.recovery.pathsConfirm":
    "O b4dRoBot vai adicionar estas pastas ao ambiente de comandos e tentar a conexão de novo.",
  "connectors.recovery.savePaths": "Confirmar importação e tentar de novo",
  "connectors.recovery.pathsUnavailable":
    "Não havia pastas de comandos para adicionar, ou eram demais para importar.",
  "connectors.recovery.downloading":
    "A primeira inicialização pode precisar baixar componentes. Isso pode levar 1 a 2 minutos…",
  "connectors.recovery.startupCurrent":
    "Hoje espera {seconds} segundos. Deixe o campo vazio para usar o automático. Vale na próxima inicialização.",
  "connectors.recovery.automatic": "Automático",
  "connectors.failure.unsupported_platform": "Plataforma ainda sem suporte",
  "connectors.failure.isolation_unavailable":
    "O isolamento de comandos está indisponível; não é possível iniciar",
  "connectors.failure.dependency_missing": "Falta uma dependência local",
  "connectors.failure.outlook_missing":
    "Instale o Outlook clássico (o novo Outlook não é suportado), ou use macOS",
  "connectors.failure.outlook_access_denied":
    "O Outlook negou o acesso. Permita o acesso programático à agenda no Outlook clássico e tente de novo",
  "connectors.failure.native_app_failed":
    "Não foi possível acessar o app local. Veja se está disponível e permitido nas permissões do sistema e tente de novo.",
  "connectors.failure.techCode": "Código técnico do erro",
  "connectors.failure.connection_failed": "A conexão falhou",
  "connectors.failure.cleanup_incomplete": "Limpeza incompleta; tente manualmente",
  "connectors.failure.timeout": "A conexão expirou",
  "connectors.failure.cancelled": "Operação cancelada",
  "connectors.failure.revision_changed": "A versão da conexão mudou",
  "connectors.failure.catalog_changed": "O catálogo de ferramentas mudou",
  "connectors.failure.disabled": "A conexão está desativada",
  "connectors.failure.not_found": "A conexão ou ferramenta não existe mais",
  "connectors.failure.tool_denied": "Ferramenta não permitida",
  "connectors.failure.invalid_arguments": "Argumentos de ferramenta inválidos",
  "connectors.failure.internal": "Erro interno",
  "connectors.nativeConfirmationTimedOut":
    "A confirmação do sistema expirou e foi cancelada. Tente de novo e confirme em até 5 minutos.",
  "connectors.nativeConfirmationWaiting":
    "Confirme na janela do sistema. Se já houver uma aberta, responda a ela primeiro.",
  "connectors.startFailure.reason.command_not_found_windows":
    "O b4dRoBot não encontrou o programa de que esta conexão precisa.",
  "connectors.importReason.manifest_not_found":
    "Nenhum manifesto de plugin, configuração MCP ou habilidade importável encontrado. Selecione a pasta raiz do plugin.",
  "connectors.importReason.mcp_duplicate":
    "O plugin declara o mesmo MCP mais de uma vez. Remova a duplicata na origem e tente de novo.",
  "connectors.importReason.path_outside_plugin":
    "Um arquivo referenciado está fora da pasta do plugin. Corrija o caminho relativo na origem.",
  "connectors.importReason.file_too_large":
    "Um arquivo do plugin passa do limite de tamanho. Reduza e tente de novo.",
  "connectors.importReason.layout_unsupported":
    "O formato ou as pastas do plugin não são suportados, ou a origem mudou durante a leitura. Confira o manifesto e selecione de novo.",
  "connectors.sourceDetails.before": "Antes",
  "connectors.sourceDetails.after": "Depois",
  "connectors.sourceDetails.command": "Comando",
  "connectors.sourceDetails.arguments": "Argumentos (expanda para ver)",
  "connectors.sourceDetails.envNames": "Nomes de variáveis de ambiente (valores ocultos)",
  "connectors.sourceDetails.websites": "Sites permitidos",
  "connectors.sourceDetails.files": "Arquivos do plugin",
  "connectors.sourceDetails.added": "Adicionado",
  "connectors.sourceDetails.removed": "Removido",
  "connectors.sourceDetails.truncated":
    "Esta lista mostra até 300 arquivos adicionados e 300 removidos.",
  "connectors.audit.network": "Os sites permitidos da conexão mudaram",
  "connectors.startup.cwd": "Diretório de trabalho: {cwd}",
  "connectors.startup.timeout": "Tempo limite de inicialização: {seconds} segundos",
  "connectors.network.advanced": "Avançado: editar sites permitidos manualmente",
  "connectors.network.requestTitle": "{name} quer acessar um site novo",
  "connectors.network.requestNote": "Roda no isolamento e só acessa os sites que você permitir.",
  "connectors.network.allowRemember": "Permitir e não perguntar de novo",
  "connectors.network.connection": "Esta conexão",
  "connectors.network.declared": "Declarados pela conexão",
  "connectors.network.blocked": "Site bloqueado: {host}",
  "connectors.network.allow": "Permitir",
  "connectors.network.reset": "Desfazer a negativa",
  "connectors.network.unisolated":
    "Esta conexão roda fora do isolamento. A lista de sites permitidos não se aplica.",
  "connectors.network.remote": "Esta conexão usa o endereço de servidor remoto configurado.",
  "connectors.network.revokeRemote": "Parar o acesso a {host}",
  "connectors.network.revokeRemoteNote":
    "Esta conexão não acessa o site nem faz login até você permitir de novo.",
  "connectors.network.revoke": "Revogar acesso ao site",
  "connectors.network.confirmRevoke": "Confirmar revogação",
  "connectors.network.confirmAllow": "Confirmar e permitir",
  "connectors.network.remoteConsent":
    "Ao tentar de novo, o b4dRoBot pode enviar pedidos e as chaves salvas desta conexão a este site.",
  "connectors.network.error": "A conexão foi impedida de acessar {host}.",
  "connectors.network.errorAction":
    "Escolha Permitir ao lado do site bloqueado nos ajustes da conexão.",
  "connectors.network.reason.private":
    "Endereços locais, de rede privada e de metadados de nuvem são bloqueados.",
  "connectors.network.reason.ip": "Só nomes de site são permitidos.",
  "connectors.network.reason.dns":
    "Não foi possível verificar que o nome é acessível publicamente.",
  "connectors.network.reason.scheme": "Só endereços HTTP e HTTPS são suportados.",
  "connectors.network.reason.denied": "Você negou este pedido.",
  "connectors.network.reason.unattended": "Não havia ninguém para aprovar.",
  "connectors.network.reason.timeout": "A janela de aprovação terminou.",
  "connectors.network.reason.limit": "A lista de sites permitidos está cheia.",
  "connectors.network.reason.rate_limit": "Pedidos de aprovação de site demais. Tente mais tarde.",
  "connectors.network.title": "Sites permitidos",
  "connectors.network.note":
    "Um site por linha, até 64, sem esquema nem caminho. Inclua portas diferentes de 80 e 443. Salvar reinicia a conexão.",
  "connectors.network.invalid":
    "Informe até 64 sites válidos. Inclua a porta quando não for 80 ou 443.",
  "connectors.network.save": "Salvar ajustes de sites",
  "connectors.audit.startupTimeout": "Atualizou a espera de inicialização da conexão",
  "connectors.audit.outsideSandboxOn":
    "MCP local definido para rodar fora do isolamento (como você)",
  "connectors.audit.outsideSandboxOff": "MCP local voltou ao isolamento",
  "connectors.audit.outsideSandboxDenied": "Recusou rodar o MCP local fora do isolamento",
  "connectors.audit.windowsDenied": "Recusou rodar a conexão local sem isolamento",
  "connectors.audit.runtimeInstalled": "Runtime do plugin instalado",
  "connectors.audit.runtimeInstallFailed": "A instalação do runtime do plugin falhou",
  "connectors.audit.runtimeTampered": "O checksum do runtime do plugin não bate; recusado",
  "connectors.audit.runtimeDisconnected": "Saiu da conta e removeu o runtime do plugin",
  "connectors.outsideSandbox.badge": "Roda fora do isolamento",
  "connectors.outsideSandbox.alwaysTitle": "Roda fora do isolamento",
  "connectors.outsideSandbox.alwaysFallback":
    "O programa oficial de {name} não consegue fazer login dentro do isolamento, então roda fora, como você: acessa os arquivos e a rede que sua conta acessa. O b4dRoBot fixa a versão, verifica antes de cada execução e registra todas.",
  "connectors.outsideSandbox.endpoints": "Pedidos enviados a: {domains}",
  "connectors.signIn.title": "Login por conta",
  "connectors.signIn.status.signed_in": "Conectado",
  "connectors.signIn.status.signed_out": "Não conectado",
  "connectors.signIn.status.reauth_required": "Entrar de novo",
  "connectors.signIn.notInstalled":
    "O programa oficial ainda não foi baixado. Clique abaixo para baixar, verificar e entrar por QR code.",
  "connectors.signIn.signedOut": "O programa está pronto, mas nenhuma conta entrou ainda.",
  "connectors.signIn.reauthRequired":
    "Seu login expirou. Escaneie um novo QR code para entrar de novo.",
  "connectors.signIn.signedIn": "Conectado",
  "connectors.signIn.signedInAs": "Conectado: {account}",
  "connectors.signIn.scanWithApp": "Escaneie com o app {name}",
  "connectors.signIn.waitingScan": "Esperando a leitura",
  "connectors.signIn.scanned": "Lido — confirme no celular",
  "connectors.signIn.expired": "QR code expirado",
  "connectors.signIn.expiresAt": "Válido até {time}",
  "connectors.signIn.usageNotes": "Ler notas oficiais de uso",
  "connectors.signIn.installing.downloading": "Baixando o programa oficial…",
  "connectors.signIn.installing.verifying": "Verificando o programa oficial…",
  "connectors.signIn.installing.extracting": "Preparando o programa oficial…",
  "connectors.signIn.installing.percent": "{percent}%",
  "connectors.signIn.action.start": "Entrar com QR code",
  "connectors.signIn.action.downloadAndSignIn": "Baixar e entrar",
  "connectors.signIn.action.refreshQr": "Atualizar QR code",
  "connectors.signIn.action.retry": "Tentar de novo",
  "connectors.signIn.action.signOut": "Sair da conta",
  "connectors.signIn.action.removeRuntime": "Apagar programa",
  "connectors.signIn.error.douyin_download_failed":
    "Não foi possível baixar o programa oficial. Verifique a rede e tente de novo.",
  "connectors.signIn.error.douyin_checksum_mismatch":
    "O programa baixado não bateu com o checksum, então foi apagado e nada rodou. Tente mais tarde.",
  "connectors.signIn.error.douyin_archive_invalid":
    "O pacote baixado tinha conteúdo inesperado e foi recusado.",
  "connectors.signIn.error.douyin_install_changed":
    "O programa no disco mudou depois da instalação, então não foi executado. Clique em Apagar programa e baixe de novo.",
  "connectors.signIn.error.AUTH_DENIED": "O login foi recusado no celular.",
  "connectors.signIn.error.AUTH_PENDING_CONFLICT":
    "Outro login por QR code já está esperando confirmação. Tente em instantes.",
  "connectors.signIn.error.REQUEST_TIMEOUT":
    "O serviço oficial não respondeu a tempo. Tente de novo.",
  "connectors.signIn.error.REQUEST_FAILED":
    "Não foi possível acessar o serviço oficial. Verifique a rede e tente de novo.",
  "connectors.signIn.error.unknown": "O login não terminou. Tente de novo.",
  "connectors.outsideSandbox.title": "Isolamento",
  "connectors.outsideSandbox.switch": "Rodar fora do isolamento (como você)",
  "connectors.outsideSandbox.note":
    "No macOS e no Linux, o b4dRoBot bloqueia por padrão a leitura de certos locais sensíveis, como a pasta de chaves SSH e algumas pastas de perfil de navegador. Também bloqueia leituras da própria pasta de dados, exceto pastas concedidas ao plugin. A conexão ainda pode ler outros arquivos que sua conta lê, inclusive documentos. O b4dRoBot também limita onde ela escreve e quais sites acessa. Ligar esta chave abre uma janela do sistema. Se confirmar, o b4dRoBot remove esses limites e a conexão roda com as permissões da sua conta. As chamadas dos Bots continuam seguindo a confirmação acima e são registradas.",
  "connectors.outsideSandbox.cancelled": "Cancelado; continua rodando no isolamento.",
  "connectors.outsideSandbox.on":
    "Rodando como você, sem isolamento. Desligue para voltar ao isolamento.",
  "connectors.outsideSandbox.reconfirm":
    "A configuração deste MCP mudou, então a confirmação anterior não vale mais. Confirme de novo para continuar.",
  "connectors.outsideSandbox.suggest.ai_config_path":
    "O comando está na pasta de ajustes de outra ferramenta de IA (como ~/.codex ou ~/.claude), que o isolamento não vê, então provavelmente não vai iniciar nele. Se você confiar, pode rodar fora do isolamento.",
  "connectors.outsideSandbox.suggest.sandbox_start_failed":
    "Não iniciou no isolamento. Se precisar do chaveiro, de um login ou de ferramentas locais, e você confiar, pode rodar fora do isolamento.",
  "connectors.startFailure.launcher.node":
    "Não foi possível iniciar o Node.js (node). Esta conexão o usa para rodar JavaScript. Instale e tente de novo.",
  "connectors.startFailure.launcher.npx":
    "Não foi possível iniciar o npx, que abre o programa JavaScript desta conexão. Instale o Node.js com npm e tente de novo.",
  "connectors.startFailure.launcher.uvx":
    "Não foi possível iniciar o uvx, que abre o programa Python desta conexão. Instale o uv, que inclui o uvx, e tente de novo.",
  "connectors.startFailure.launcherIssue.windows_wrapper":
    "O b4dRoBot não consegue abrir o script de {program} direto no Windows. Peça ao provedor um executável para Windows ou uma URL hospedada, atualize a conexão e tente de novo.",
  "connectors.startFailure.launcherIssue.configured_path":
    "O b4dRoBot não conseguiu abrir {program} no local salvo nesta conexão. Se está instalado, atualize o local ou peça ao provedor uma configuração atualizada e tente de novo.",
  "connectors.startFailure.installNode": "Baixar Node.js LTS",
  "connectors.startFailure.installUv": "Abrir instruções de instalação do uv",
  "connectors.startFailure.alreadyInstalled": "Já instalou?",
  "connectors.startFailure.setupWindows":
    "Abra Permissões → Ambiente de comandos, adicione a pasta do programa e tente de novo.",
  "connectors.startFailure.setupUnix":
    "Abra Permissões → Ambiente de comandos e adicione a pasta do programa. Para Homebrew, ~/.local/bin ou nvm, você pode importar o ambiente do terminal para achar o local. Depois tente de novo.",
  "connectors.startFailure.advanced": "Avançado",
  "connectors.startFailure.title": "Por que não iniciou",
  "connectors.startFailure.reason.sandbox_start_failed":
    "O b4dRoBot não conseguiu iniciar a proteção do sistema necessária para abrir esta conexão. Confira Ajustes → Permissões e tente de novo.",
  "connectors.startFailure.reason.sandbox_denied":
    "O isolamento bloqueou algo necessário, então não iniciou.",
  "connectors.startFailure.reason.command_not_found":
    "O b4dRoBot não conseguiu abrir o programa de que esta conexão precisa. Siga as instruções de instalação do provedor e tente de novo.",
  "connectors.startFailure.reason.password_prompt":
    "Esta conexão exige que você entre pelo Terminal.",
  "connectors.startFailure.reason.login_required": "Esta conexão exige que você faça login antes.",
  "connectors.startFailure.reason.dependency_missing":
    "Falta um módulo necessário, ou a versão instalada da dependência é incompatível (expanda Avançado abaixo para os detalhes). Corrija a dependência na configuração de origem, por exemplo limitando a versão, e traga de novo ou reinicie a conexão.",
  "connectors.startFailure.reason.timeout": "Não respondeu a tempo.",
  "connectors.startFailure.reason.exited":
    "Encerrou logo depois de iniciar. Expanda Avançado abaixo para os detalhes.",
  "connectors.startFailure.reason.protocol_error":
    "O programa iniciou, mas não respondeu como esperado.",
  "connectors.startFailure.reason.outside_sandbox_reconfirm":
    "A configuração mudou, então rodar fora do isolamento precisa de nova confirmação; não foi iniciado.",
  "connectors.startFailure.reason.location_refused":
    "Iniciaria de uma pasta protegida (como a pasta de dados do b4dRoBot ou de outra conexão), então não foi iniciado para proteger seus dados. Se é um pacote importado, remova e importe de novo; se você escreveu a configuração, mude a pasta de trabalho.",
  "connectors.startFailure.reason.config_invalid":
    "Os ajustes de inicialização salvos não podem ser usados (por exemplo, nome de variável de ambiente inválido), então não foi iniciado. Corrija a configuração de origem e traga de novo.",
  "connectors.startFailure.reason.proxy_scheme":
    "Esta conexão precisa de um proxy HTTP ou HTTPS. Escolha um nos ajustes de Proxy de rede e tente de novo.",
  "connectors.startFailure.reason.unknown": "Falhou ao iniciar por motivo desconhecido.",
  "connectors.startFailure.loginHint":
    "Scripts assim costumam ter um comando de login separado: troque run por login no comando de inicialização (ou veja o --help antes) e rode uma vez no Terminal. Salvo o login, ligue a conexão aqui de novo.",
  "connectors.startFailure.exitCode": "Código de saída {code}",
  "connectors.startFailure.signal": "Encerrado por {signal}",
  "connectors.startFailure.timedOut": "Tempo esgotado",
  "connectors.startFailure.where.sandbox": "No isolamento",
  "connectors.startFailure.where.outside": "Fora do isolamento",
  "connectors.startFailure.denials": "O isolamento recusou:",
  "connectors.startFailure.denial.credential_read": "Ler dados de login {target}",
  "connectors.startFailure.denial.protected_read": "Ler um local protegido {target}",
  "connectors.startFailure.denial.keychain": "Chaveiro",
  "connectors.startFailure.denial.system_service": "Serviço do sistema {target}",
  "connectors.startFailure.denial.network": "Conectar a {target}",
  "connectors.startFailure.denial.other": "{target}",
  "connectors.startFailure.stderr": "Última saída (segredos ocultos)",
  "connectors.startFailure.restartToSee": "Reinicie esta conexão para ver por que não iniciou.",
  "knowledge.category": "Conhecimento",
  "knowledge.empty":
    "O b4dRoBot conecta pastas locais de documentos (PDF, Word, TXT, Markdown), cofres do Obsidian e o Notion, para os Bots buscarem nos seus arquivos e citarem cada fonte.",
  "knowledge.emptyTitle": "Nenhuma fonte de conhecimento ainda",
  "knowledge.added": "Adicionado",
  "knowledge.addTitle": "Adicionar fonte de conhecimento",
  "knowledge.account": "Conta",
};

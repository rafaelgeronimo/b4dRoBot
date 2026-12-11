import type { TranslationKey } from "../zh.ts";

export const part09: Partial<Record<TranslationKey, string>> = {
  "receipt.chip.deliveryPassed": "Verificação de entrega aprovada",
  "receipt.chip.deliveryFailed": "A entrega falhou",
  "receipt.chip.deliveryManual": "{count} para confirmar à mão",
  "receipt.chip.uncertain": "{count} resultados desconhecidos",
  "receipt.section.delivery": "Verificação de entrega",
  "receipt.section.uncertain": "Resultado desconhecido — confira antes de continuar",
  "receipt.uncertain.item": "{effect} · {time}",
  "receipt.uncertain.effect.idempotent": "Escrita verificável",
  "receipt.uncertain.effect.local_effect": "Ação local",
  "receipt.uncertain.effect.external": "Ação externa",
  "receipt.uncertain.more": "mais {count} resultados desconhecidos",
  "receipt.delivery.workflowVersion": "{name} v{version}",
  "receipt.delivery.status.passed": "Aprovado",
  "receipt.delivery.status.failed": "A entrega falhou",
  "receipt.delivery.status.manual":
    "Verificações automáticas aprovadas; alguns itens precisam de uma pessoa",
  "receipt.delivery.fixRounds": "Rodadas de correção",
  "receipt.delivery.folder": "Pasta de saída",
  "receipt.delivery.check.exists": "Arquivo existe",
  "receipt.delivery.check.sections": "Seções presentes",
  "receipt.delivery.check.citations": "Citações têm fontes",
  "receipt.delivery.check.manual": "Confirmar à mão",
  "receipt.delivery.check.minCitations": "Mínimo de citações",
  "receipt.delivery.check.sectionsSourced": "Fontes em cada seção",
  "receipt.delivery.check.tableColumns": "Colunas obrigatórias da tabela",
  "receipt.delivery.check.hasChart": "Tem um gráfico",
  "receipt.delivery.check.fileNaming": "Pasta de saída e nome do arquivo",
  "receipt.delivery.check.gbt7714": "Formato de referência acadêmica",
  "receipt.delivery.check.verdict": "Relatório tem veredito explícito",
  "receipt.delivery.reason.verdict_missing": "Falta a linha Verdict: PASS / Verdict: FAIL",
  "receipt.delivery.reason.invalid_output_name":
    "Use uma pasta por assunto e o nome assunto_tipo_AAAA-MM-DD",
  "receipt.delivery.reason.invalid_citation_format":
    "Referências precisam de números, tipo de documento, ano e URL / DOI",
  "receipt.delivery.reason.too_few_citations":
    "Citações resolvidas de menos: {missing}; Exemplo: cite [1] no texto; em Sources escreva [1]: `source.md`; troque o exemplo por uma fonte real desta execução",
  "receipt.delivery.reason.section_unsourced":
    "Seções sem fontes: {missing}; Exemplo: cite [1] no texto; em Sources escreva [1]: `source.md`; troque o exemplo por uma fonte real desta execução",
  "receipt.delivery.reason.missing_columns": "Colunas faltando na tabela: {missing}",
  "receipt.delivery.reason.no_chart": "Sem imagem local nem gráfico incorporado",
  "receipt.delivery.pass": "Aprovado",
  "receipt.delivery.manual": "Para confirmar à mão",
  "receipt.delivery.separator": ",",
  "receipt.delivery.reason.missing_file": "O arquivo não existe",
  "receipt.delivery.reason.wrong_location":
    "Arquivo no lugar errado; esperado: {expected}; atual: {actual}",
  "receipt.delivery.reason.empty_file": "O arquivo está vazio",
  "receipt.delivery.reason.missing_sections": "Seções faltando: {missing}",
  "receipt.delivery.reason.no_sources":
    "Sem seção Sources; Exemplo: cite [1] no texto; em Sources escreva [1]: `source.md`; troque o exemplo por uma fonte real desta execução",
  "receipt.delivery.reason.unresolved_citations":
    "Citações fora de Sources: {missing}; Exemplo: cite [1] no texto; em Sources escreva [1]: `source.md`; troque o exemplo por uma fonte real desta execução",
  "receipt.delivery.reason.unreadable": "Não foi possível ler; confirme à mão",
  "receipt.delivery.reason.needs_human": "Para confirmar à mão",
  "receipt.outcome.done": "Concluído",
  "receipt.outcome.failed": "Falhou",
  "receipt.outcome.stopped": "Parado",
  "receipt.outcome.running": "Executando",
  "receipt.section.outcome": "Resultado",
  "receipt.section.inputs": "O que foi lido",
  "receipt.section.outputs": "Saídas e mudanças",
  "receipt.section.approvals": "Aprovações",
  "receipt.section.actions": "Ações com efeitos",
  "receipt.section.cost": "Custo e esforço",
  "receipt.section.unverified": "Não verificado ou faltando",
  "receipt.outcome.reason": "Motivo",
  "receipt.failureUnknown": "A execução não terminou. Detalhes indisponíveis.",
  "receipt.viewActivity": "Ver registros de atividade",
  "receipt.outcome.duration": "Levou {duration}",
  "receipt.inputs.files": "Arquivos (por pasta)",
  "receipt.inputs.web": "Páginas web (por site)",
  "receipt.inputs.searches": "Buscas (por serviço)",
  "receipt.inputs.connectors": "Plugins",
  "receipt.inputs.phone": "Dados do celular",
  "receipt.inputs.messages": "Mensagens de outras conversas",
  "receipt.inputs.browser": "Passos no navegador",
  "receipt.inputs.none": "Nenhuma entrada registrada",
  "receipt.others": "+{count} mais",
  "receipt.phone.media": "Fotos e vídeos",
  "receipt.phone.media_get": "Fotos abertas",
  "receipt.phone.sms_code": "Códigos SMS",
  "receipt.phone.calls": "Histórico de chamadas",
  "receipt.phone.notifications": "Notificações do celular",
  "receipt.outputs.files": "Arquivos",
  "receipt.outputs.lines": "+{added} −{removed}",
  "receipt.outputs.more": "mais {count} arquivos",
  "receipt.outputs.attachments": "Anexos enviados",
  "receipt.outputs.images": "Imagens geradas",
  "receipt.outputs.none": "Nenhum arquivo produzido",
  "receipt.kind.add": "Novo",
  "receipt.kind.modify": "Alterado",
  "receipt.kind.delete": "Apagado",
  "receipt.kind.command": "Por comando",
  "receipt.approvals.allowed": "Permitido",
  "receipt.approvals.denied": "Negado",
  "receipt.approvals.unanswered": "Sem resposta ou expirado",
  "receipt.approvals.automatic": "Aprovado automaticamente",
  "receipt.approvals.none": "Nenhuma aprovação",
  "receipt.actions.commands": "Comandos rodados",
  "receipt.actions.failed": "{count} ({failed} falharam)",
  "receipt.actions.drafts": "Enviado por plugins",
  "receipt.actions.delegated": "Passado a outros Bots",
  "receipt.actions.blocked": "Etapas bloqueadas",
  "receipt.actions.sandboxScanBlocked": "Comandos barrados na checagem do isolamento",
  "receipt.actions.children": "Subtarefas",
  "receipt.actions.childCounts":
    "{total} no total, {done} prontos, {failed} falharam, {running} rodando",
  "receipt.actions.none": "Nenhum efeito registrado",
  "receipt.cost.model": "Modelo",
  "receipt.cost.requests": "Pedidos ao modelo",
  "receipt.cost.tokens": "Tokens",
  "receipt.cost.cost": "Custo",
  "receipt.cost.unknown": "Desconhecido ({count} pedidos sem preço)",
  "receipt.cost.partial": "{cost} (+{count} pedidos sem preço)",
  "receipt.cost.active": "Tempo ativo",
  "receipt.cost.shared": "Inclui continuações e subtarefas da mesma tarefa",
  "receipt.cost.exhausted": "Orçamento esgotado",
  "receipt.cost.childModels": "Modelos das subtarefas",
  "receipt.cost.continuations": "Continuou sozinho",
  "receipt.chip.budgetStopped": "Orçamento esgotado",
  "receipt.budgetRaise.stopped": "Orçamento esgotado · teto {cap}",
  "receipt.budgetRaise.action": "Aumentar orçamento e continuar (+{amount})",
  "receipt.budgetRaise.used": "Aumentado {used}/{max} vezes",
  "receipt.budgetRaise.limit": "O orçamento já foi aumentado {max} vezes; não há mais aumentos",
  "receipt.budgetRaise.superseded": "Uma execução mais nova começou depois",
  "receipt.budgetRaise.error": "Não foi possível aumentar o orçamento e continuar. Tente de novo.",
  "receipt.cost.none": "Sem registro de custo",
  "receipt.unverified.agent": "Marcado como não verificado pelo Bot",
  "receipt.unverified.user": "Marcado como não verificado por você",
  "receipt.unverified.more": "mais {count} não verificados",
  "receipt.unverified.failed": "A verificação automática falhou",
  "receipt.unverified.blocked": "A verificação automática não rodou",
  "receipt.unverified.todos": "Itens do plano não feitos",
  "receipt.unverified.todoCounts": "{open} de {total}",
  "receipt.unverified.evidence": "Evidências da entrega",
  "receipt.unverified.evidenceCounts":
    "Comandos {commands} · Capturas {screenshots} · Revisões {reviews}",
  "receipt.unverified.none": "Nada sem verificar ou faltando",
  "receipt.quiet": "Esta execução só respondeu: nada foi lido, produzido, aprovado ou feito.",
  "receipt.seconds": "{count}s",
  "receipt.minutes": "{minutes}min {seconds}s",
  "receipt.origin.label": "Iniciado de",
  "receipt.origin.by": "Iniciado por {origin}",
  "receipt.origin.assignedBy": "Atribuído por {name}",
  "receipt.origin.assigned": "Atribuído por um Bot",
  "receipt.origin.routineNamed": "Iniciado pela rotina “{name}”",
  "receipt.origin.routineStarted": "Iniciado por uma rotina",
  "receipt.origin.systemStarted": "Iniciado automaticamente pelo sistema",
  "receipt.origin.named": "{kind} ({name})",
  "receipt.origin.desktop": "Computador",
  "receipt.origin.phone": "Celular",
  "receipt.origin.editor_acp": "Editor",
  "receipt.origin.routine": "Rotina",
  "receipt.origin.runner": "Executor",
  "receipt.origin.bot": "Despacho de Bot",
  "receipt.origin.webhook": "Webhook",
  "receipt.origin.channel": "App de mensagem",
  "receipt.origin.system": "Sistema",
  "receipt.runnerDevice": "Rodou em",
  "receipt.runnerDevice.on": "Rodou em {name}",
  "receipt.runnerDevice.onUnnamed": "Rodou num executor",
  "computerGuard.title": "O b4dRoBot está operando o computador",
  "computerGuard.operatingStep": "{bot} · Operando {app}: {step}",
  "computerGuard.operating": "{bot} · Operando {app}",
  "computerGuard.operatingGenericStep": "{bot} · Operando o computador: {step}",
  "computerGuard.operatingGeneric": "{bot} · Operando o computador",
  "computerGuard.waiting": "{bot} · Esperando o primeiro plano: {step}",
  "computerGuard.waitingNoStep": "{bot} · Esperando o primeiro plano em {app}",
  "computerGuard.pausedUser": "{bot} · Pausado, mouse e teclado devolvidos a você",
  "computerGuard.pausedActivity": "{bot} · Pausado (mouse mexido, retoma em 3 s)",
  "computerGuard.pausedLocked": "Tela bloqueada, {bot} retoma depois que você desbloquear",
  "computerGuard.confirm": "{bot} · quer o primeiro plano: {action}",
  "computerGuard.allow": "Permitir",
  "computerGuard.skip": "Pular",
  "computerGuard.pause": "Pausar",
  "computerGuard.resume": "Retomar",
  "computerGuard.stop": "Parar",
  "computerGuard.escHint": "Esc para parar",
  "computerGuard.stopHint": "{key} para tudo",
  "background.promote": "Mover para segundo plano",
  "background.promoted": "Movido para segundo plano",
  "background.limit":
    "Limite de comandos em segundo plano atingido neste tópico ou Bot; pare um antes",
  "background.section": "Comandos em segundo plano",
  "background.runningShort": "Executando",
  "background.stoppedShort": "Parado",
  "background.failedShort": "Falhou",
  "background.finished": "Comando em segundo plano terminou",
  "background.resultsMissing": "mais {count} resultados não carregados",
  "background.resultsLoading": "Carregando resultados…",
  "background.exitCode": "Código de saída {code}",
  "background.lines": "{lines} linhas",
  "background.botWaiting": "O Bot está esperando os resultados",
  "background.autoContinue": "O Bot continua quando terminar",
  "background.manualContinue": "Quando terminar, escolha “Deixar o Bot continuar”",
  "background.continued": "O Bot continuou a tarefa",
  "background.ended": "Terminado",
  "background.continue": "Deixar o Bot continuar",
  "background.viewOutput": "Ver saída",
  "background.receiptWaiting": "Esperando comando em segundo plano",
  "background.taskWaiting": "Tarefa rodando em segundo plano · o Bot continua quando terminar",
  "background.receiptTrigger": "Evento do sistema · continuou após o comando em segundo plano {id}",
  "background.systemEvent": "Evento do sistema",
  "facts.value.background_stdin":
    "A entrada pode executar código novo; a aprovação cobre só esta escrita e não pode ser lembrada",
  "background.running": "Rodando em segundo plano",
  "background.progress": "{lines} linhas de saída · {seconds}s",
  "background.elapsed": "{seconds}s",
  "background.port": "Porta {port}",
  "background.portHidden": "Porta só acessível dentro do isolamento",
  "background.waitingPort": "Ainda não está escutando",
  "background.openPort": "Abrir {port} no navegador do Bot",
  "background.morePorts": "mais {count} portas",
  "background.fewerPorts": "Mostrar menos portas",
  "background.stop": "Parar",
  "background.stopping": "Parando…",
  "background.exited": "Comando em segundo plano terminou (código {code})",
  "background.commandFailed": "O comando em segundo plano falhou",
  "background.stopped": "Comando em segundo plano parado",
  "background.actionError": "Não funcionou. Tente de novo.",
  "background.topicBusy": "Este tópico ainda está rodando ou terminando. Tente continuar depois.",
  "background.continuationUnavailable": "Este comando não pode continuar. Veja o estado atual.",
  "background.actionTimeout":
    "O resultado da ação ainda não está confirmado. Veja o estado antes de tentar de novo.",
  "background.reason.user": "parado por você",
  "background.reason.bot": "parado pelo Bot",
  "background.reason.chat_deleted": "conversa apagada",
  "background.reason.bot_archived": "Bot arquivado",
  "background.reason.left_group": "Bot saiu do grupo",
  "background.reason.app_quit": "parado quando o app fechou",
  "background.reason.exposed": "escutou além deste computador, parado automaticamente",
  "background.reason.restart": "limpo após reiniciar",
  "background.reason.restart_unverified": "interrompido pelo reinício; parada não verificada",
  "background.reason.time_limit": "tempo total esgotado",
  "background.reason.orphaned": "o processo tinha sumido; limpo pelo RoBot",
  "background.restartNotice":
    "Comandos em segundo plano interrompidos pelo reinício; {count} parada confirmada",
  "background.restartNoticeUnverified":
    "Comandos em segundo plano interrompidos pelo reinício; {count} sem confirmação, limpeza continua",
  "background.restartNoticePlain": "Comandos em segundo plano interrompidos pelo reinício",
  "background.audit.stopped": "Comando em segundo plano terminou",
  "background.audit.exited": "terminado",
  "facts.value.background_command":
    "Roda em segundo plano por até 2 horas por padrão (configurável), ou até você parar, apagar a conversa, arquivar o Bot ou fechar o app; só pode escutar neste computador (127.0.0.1)",
  "activity.kind.background": "Serviços em segundo plano",
  "backgroundLog.note":
    "Comandos que os Bots deixam rodando em segundo plano (como servidores web locais). Pare-os ou abra no navegador do Bot aqui; os parados ficam guardados por 30 dias.",
  "backgroundLog.running": "Executando",
  "backgroundLog.ended": "Parado",
  "backgroundLog.views": "Rodando ou parados",
  "backgroundLog.runningEmpty": "Nenhum serviço em segundo plano rodando.",
  "backgroundLog.endedEmpty": "Nenhum serviço parado nos últimos 30 dias.",
  "backgroundLog.error": "Não foi possível carregar os serviços.",
  "backgroundLog.startedAt": "Iniciado {time}",
  "backgroundLog.endedAt": "Parado {time}",
  "backgroundLog.uptime": "Rodando há {duration}",
  "backgroundLog.ranFor": "Rodou por {duration}",
  "backgroundLog.duration.short": "menos de um minuto",
  "backgroundLog.duration.minutes": "{minutes} min",
  "backgroundLog.duration.hours": "{hours} h {minutes} min",
  "backgroundLog.stoppedBy": "Parado por {by}",
  "backgroundLog.by.user": "você",
  "backgroundLog.by.system": "b4dRoBot (automático)",
  "backgroundLog.reason": "Motivo: {reason}",
  "backgroundLog.reason.user": "parado manualmente",
  "backgroundLog.reason.bot": "o Bot parou",
  "backgroundLog.reason.chat_deleted": "a conversa foi apagada",
  "backgroundLog.reason.bot_archived": "o Bot foi arquivado",
  "backgroundLog.reason.left_group": "o Bot saiu do grupo",
  "backgroundLog.reason.app_quit": "o app fechou",
  "backgroundLog.reason.exposed": "escutava além deste computador (só 127.0.0.1 é permitido)",
  "backgroundLog.reason.restart": "limpo depois que o app reiniciou",
  "backgroundLog.reason.restart_unverified":
    "não foi possível confirmar que o processo anterior saiu após reiniciar",
  "backgroundLog.reason.time_limit": "o comando atingiu o tempo total limite",
  "backgroundLog.reason.orphaned": "o processo tinha saído e o b4dRoBot o registrou como parado",
  "backgroundLog.reason.exited": "o comando terminou sozinho (código {code})",
  "backgroundLog.reason.failed": "não conseguiu iniciar",
  "backgroundLog.place.topic": "Tópico: {title}",
  "backgroundLog.place.group": "Grupo: {title}",
  "backgroundLog.place.thread": "{group} · Tarefa: {title}",
  "backgroundLog.place.untitled": "Sem título",
  "backgroundLog.place.gone": "Conversa apagada",
  "backgroundLog.place.go": "Ir para esta conversa",
  "backgroundLog.place.error": "Não foi possível abrir esta conversa. Tente em instantes.",
  "backgroundLog.command": "Comando completo: {command}",
  "computerUse.viewer.browserNote":
    "O navegador do Bot como ficou após este passo. Guardado só na pasta deste Bot e apagado quando expira; só vai ao modelo quando o Bot tira uma captura.",
  "computerUse.action.open": "Abrir {subject}",
  "computerUse.action.click": "Clicar em {subject}",
  "computerUse.action.type": "Digitar {chars} caracteres em {subject}",
  "computerUse.action.typeSubmit": "Digitar {chars} caracteres em {subject} e pressionar Enter",
  "computerUse.action.select": "Escolher uma opção em {subject}",
  "computerUse.action.scroll.up": "Rolar para cima",
  "computerUse.action.scroll.down": "Rolar para baixo",
  "computerUse.action.scroll.left": "Rolar para a esquerda",
  "computerUse.action.scroll.right": "Rolar para a direita",
  "computerUse.action.back": "Voltar",
  "computerUse.action.close_tab": "Fechar a aba {subject}",
  "computerUse.action.screenshot": "Tirar uma captura de tela",
  "computerUse.action.login": "Entrar em {subject} com uma conta salva",
  "computerUse.action.open_app": "Abrir {subject}",
  "computerUse.action.open_file": "Abrir o arquivo {subject}",
  "app.name": "b4dRoBot",
  "common.back": "Voltar",
  "common.continue": "Continuar",
  "common.getStarted": "Começar",
  "common.skip": "Pular",
  "common.cancel": "Cancelar",
  "common.save": "Salvar",
  "common.delete": "Apagar",
  "common.replace": "Substituir",
  "common.retry": "Tentar de novo",
  "common.loading": "Carregando…",
  "common.search": "Buscar",
  "combobox.searchPlaceholder": "Buscar por nome ou ID…",
  "combobox.searchCategories": "Categorias de busca",
  "combobox.noResults": "Nenhuma opção encontrada",
  "combobox.moreResults": "Mais {count} opções. Continue digitando para filtrar.",
  "datePicker.placeholder.date": "Escolha uma data",
  "datePicker.placeholder.datetime": "Escolha data e hora",
  "datePicker.placeholder.time": "Escolha um horário",
  "datePicker.previousMonth": "Mês anterior",
  "datePicker.nextMonth": "Próximo mês",
  "datePicker.today": "Hoje",
  "datePicker.tomorrow": "Amanhã",
  "datePicker.nextMonday": "Próxima segunda",
  "datePicker.clear": "Limpar",
  "datePicker.time": "Hora (24h)",
  "datePicker.hour": "Hora",
  "datePicker.minute": "Minuto",
  "common.optional": "Opcional",
  "common.comingSoon": "Em breve",
  "common.unsupported": "Ainda sem suporte nesta plataforma",
  "language.label": "Idioma",
  "language.zh": "中文",
  "language.en": "English",
  "language.system": "Sistema",
  "language.note": "Muda só menus e botões. Os Bots respondem no idioma que você usar.",
  "theme.label": "Aparência",
  "theme.light": "Claro",
  "theme.dark": "Escuro",
  "theme.system": "Sistema",
  "theme.preview": "Prévia da aparência {theme}",
  "chatFont.label": "Tamanho do texto da conversa",
  "chatFont.small": "Pequeno",
  "chatFont.medium": "Médio",
  "chatFont.large": "Grande",
  "welcome.title": "Conheça o b4dRoBot",
  "welcome.subtitle": "Seu time de bots, trabalhando no seu computador",
  "welcome.progress": "Etapa {step} de {total}",
  "welcome.value.team.title": "Um time de bots",
  "welcome.value.team.body":
    "Comece conversando com o RoBot. Depois, crie mais bots e grupos pela barra lateral e deixe que dividam o trabalho.",
  "welcome.value.local.title": "No seu computador",
  "welcome.value.local.body":
    "O histórico e os ajustes ficam no seu computador. Ao usar um modelo online, as mensagens vão para o provedor que você escolher.",
  "welcome.value.approval.title": "Pergunta antes de agir",
  "welcome.value.approval.body":
    "Acesso a pastas, operações com arquivos, comandos e pedidos a páginas seguem suas permissões e perguntam quando necessário.",
  "welcome.model.title": "Qual modelo o RoBot deve usar?",
  "welcome.model.subtitle": "Você pode mudar isso depois em Ajustes.",
  "welcome.model.route": "Origem do modelo",
  "welcome.model.recommended": "Recomendado · OpenRouter",
  "welcome.model.deepseek": "DeepSeek",
  "welcome.model.deepseekShort":
    "A API oficial: baixo custo, boa com ferramentas; o DeepSeek V4.1 Flash já vem escolhido.",
  "welcome.model.deepseekPrivacy": "As mensagens vão direto para a DeepSeek, sem relay no meio.",
  "welcome.model.deepseekGetKey": "Obter uma chave de API na DeepSeek",
  "welcome.model.openrouter": "OpenRouter",
  "welcome.model.recommendedTag": "Recomendado",
  "welcome.model.recommendedNote":
    "Uma chave para vários modelos; já vem escolhido um modelo barato que lida bem com ferramentas.",
  "welcome.model.recommendedPrivacy":
    "O OpenRouter também tem modelos gratuitos. As mensagens vão para o OpenRouter e depois para o fornecedor do modelo.",
  "welcome.model.getKey": "Obter uma chave de API no OpenRouter",
  "welcome.model.recommendedModel": "Modelo: {name}",
  "welcome.model.changeModel": "Trocar modelo",
  "welcome.model.local": "Local · Ollama",
  "welcome.model.localNote": "Totalmente offline: roda neste computador e a conversa fica aqui.",
  "welcome.model.apiKey": "Usar minha chave de API",
  "welcome.model.apiKeyNote":
    "Conecte ao provedor de modelos que preferir. O provedor cobra pelo uso.",
  "welcome.model.openrouterShort":
    "Uma chave para vários modelos; já vem escolhido um modelo barato que usa ferramentas.",
  "welcome.model.chatgptNote": "Use a cota do seu plano ChatGPT, sem precisar de chave de API.",
  "welcome.model.apiKeyShort": "Chave de API, credenciais de nuvem ou URL própria.",
  "welcome.model.chatgptBody":
    "Rode modelos da OpenAI no seu plano ChatGPT: você entra pela página da OpenAI, as conversas vão direto para a OpenAI e contam no uso do plano, e o token de login fica criptografado só neste computador.",
  "welcome.model.chatgptPlans": "Planos aceitos",
  "welcome.model.plan.go": "Ir",
  "welcome.model.plan.plus": "Plus",
  "welcome.model.plan.pro": "Pro",
  "welcome.model.plan.business": "Business",
  "welcome.model.proxyToggle": "Precisa de proxy? Configure um proxy de rede",
  "welcome.model.proxyFromError": "Configurar um proxy de rede",
  "welcome.model.proxyHint":
    "Em algumas regiões, serviços de modelos como Google e OpenAI precisam de proxy.",
  "welcome.model.chatgptAfter":
    "Depois de entrar, escolha um modelo aqui. Você pode trocar ou desconectar depois em Ajustes › Modelos e chaves de API › Assinaturas › Plano ChatGPT.",
  "welcome.model.detecting": "Procurando o Ollama…",
  "welcome.model.detected": "Ollama encontrado · modelos: {count}",
  "welcome.model.notDetected": "Ollama não detectado",
  "welcome.model.installOllama": "Ver instruções de instalação do Ollama",
  "welcome.model.noLocalModels":
    "O Ollama está rodando, mas não há modelos instalados. Baixe um modelo primeiro.",
  "welcome.model.detectAgain": "Verificar de novo",
  "welcome.computer.title": "Permissões do sistema",
  "welcome.computer.body":
    "Deixe os bots operarem apps neste computador. Cada operação continua seguindo suas permissões.",
  "welcome.computer.later": "Agora não",
  "welcome.computer.restartHint":
    "Se a Gravação de Tela ainda não valer depois de ativada, reinicie o b4dRoBot.",
  "welcome.computer.restart": "Reiniciar o b4dRoBot",
  "welcome.computer.restartFailed":
    "Não foi possível reiniciar o b4dRoBot. Encerre por completo e abra de novo.",
  "welcome.pi.title": "Conheça seu bot principal",
  "welcome.pi.subtitle":
    "O RoBot é o seu bot principal. Comece contando suas ideias. Depois você pode criar mais bots, grupos e tarefas agendadas pela barra lateral.",
  "welcome.pi.hello":
    "Oi, eu sou o RoBot. Me conte o que você tem em mente. Podemos organizar ideias, rascunhar textos ou conversar sobre um problema. Posso ler e gravar arquivos nas pastas de trabalho, rodar comandos e ler páginas da web, pedindo sua permissão quando necessário.",
  "welcome.pi.chat": "Conversar com o RoBot",
  "suggestion.plan": "Me ajude a planejar meu dia de trabalho",
  "suggestion.write": "Me ajude a escrever um e-mail",
  "suggestion.learn": "Explique um conceito em linguagem simples",
  "suggestion.brainstorm": "Faça um brainstorm de ideias comigo",
  "suggestion.image.poster": "Faça um pôster limpo para uma feira de fim de semana",
  "suggestion.image.illustration": "Pinte um gato ruivo em aquarela no parapeito",
  "suggestion.image.product": "Faça uma foto de produto limpa de uma caneca de cerâmica branca",
  "suggestion.image.avatar": "Desenhe um avatar de desenho em estilo plano",
  "sidebar.chats": "Conversas",
  "sidebar.mainBot": "Bot principal",
  "sidebar.piLabel": "RoBot · seu bot principal",
  "sidebar.settings": "Ajustes",
  "startup.cached": "Interface anterior (cache somente leitura)",
  "startup.connecting": "Conectando ao serviço em segundo plano…",
  "startup.connectingPhase": "Conectando ao serviço em segundo plano… ({step})",
  "startup.startingPhase": "Iniciando… ({step})",
  "startup.step.recovery": "recuperando dados",
  "startup.step.network": "preparando a rede",
  "startup.step.capabilities": "preparando recursos",
  "startup.step.services": "preparando serviços",
  "startup.refreshing": "Atualizando a interface…",
  "startup.readonly":
    "Envio, aprovações e ajustes ficam desativados até conectar. Mensagens em cache não são comprovante de envio.",
  "startup.clearFailed":
    "Não foi possível limpar o cache da interface; prévias antigas podem continuar no disco. Tente de novo; o histórico de execuções não foi limpo.",
  "startup.installIncomplete":
    "A instalação do b4dRoBot está incompleta: faltam arquivos do programa (geralmente por uma atualização interrompida). Baixe o instalador e instale por cima para corrigir. Suas conversas, Bots e ajustes continuam como estão.",
  "startup.installDownload": "Baixar instalador",
  "startup.newerData":
    "Estes dados foram criados por uma versão mais nova do b4dRoBot e não abrem nesta versão. Atualize o b4dRoBot e tente de novo; não apague os dados.",
  "startup.clear": "Limpar cache de prévia da inicialização",
  "startup.clearNote":
    "Limpa só o cache da barra lateral e das mensagens recentes usado na inicialização. Não apaga conversas nem dados.",
  "brain.starting": "Iniciando o serviço em segundo plano…",
  "brain.ready": "Serviço em segundo plano pronto",
  "brain.restarting": "Reiniciando o serviço em segundo plano…",
  "brain.failed":
    "O serviço em segundo plano não conseguiu iniciar. Exporte os logs e fale com o desenvolvedor.",
  "chat.hello": "Oi, eu sou {name}",
  "chat.empty": "Me conte o que você tem em mente e vamos começar.",
  "chat.placeholder": "Mensagem para {name}…",
  "chat.send": "Enviar",
  "chat.stop": "Parar de gerar",
  "chat.generating": "{name} está respondendo…",
  "chat.answeredOnPhone": "Respondido no celular enquanto este computador estava offline",
  "chat.activity.waiting": "Aguardando o modelo · {seconds}s",
  "chat.activity.preparing": "Preparando {tool} · cerca de {characters} caracteres · {seconds}s",
  "chat.activity.executing": "Executando {tool} · {seconds}s",
  "chat.activity.generatingImage": "Gerando imagem · {seconds}s",
  "chat.stopped": "Parado. O texto gerado até aqui foi mantido.",
  "chat.stoppedEmpty": "Parado.",
  "chat.stoppedPreserved": "O texto gerado até aqui foi mantido.",
  "chat.interrupted": "Interrompido ·",
  "chat.resuming": "Continuando…",
  "chat.resumeFailed":
    "Não foi possível continuar. Atualize e veja se esta execução ainda está disponível.",
  "chat.resumeUncertain":
    "O pedido de continuar pode ter chegado. Atualize antes de tentar de novo para não iniciar o trabalho duas vezes.",
  "chat.inputHint":
    "Enter para enviar, Shift+Enter para nova linha, ↑/↓ na primeira/última linha para o histórico",
  "chat.noModel": "Nenhum modelo disponível ainda",
  "chat.goToSettings": "Abrir Ajustes",
  "chat.checkKey": "Verificar chave de API",
  "chat.loadEarlier": "Carregar mensagens anteriores",
  "chat.loadingHistory": "Carregando o histórico…",
  "chat.historyError": "Não foi possível carregar o histórico. Tente de novo.",
  "chat.noMoreHistory": "Você chegou ao início desta conversa",
  "chat.you": "Você",
  "chat.model": "Modelo atual: {model}",
  "chat.thinking": "Raciocínio: {level}",
  "chat.busy":
    "{name} ainda está respondendo sua última mensagem. Espere ou pare a geração primeiro.",
  "settings.title": "Ajustes",
  "settings.general": "Geral",
  "settings.models": "Modelos e chaves de API",
  "settings.browser": "Navegador",
  "settings.browserSection": "Navegador",
  "settings.browserDefault": "Navegador padrão",
  "settings.browserUnknown": "Desconhecido",
  "settings.browserExtension": "Extensão de navegador do b4dRoBot",
  "settings.browserExtensionStatus.connected": "Conectado",
  "settings.browserExtensionActive":
    "Os Bots estão usando {name}: a extensão no seu navegador padrão não está conectada",
  "settings.browserExtensionStatus.installed": "Desconectado (já esteve conectado)",
  "settings.browserExtensionStatus.not_installed": "Extensão ainda não detectada",
  "settings.browserExtensionStatus.unsupported": "Usa o navegador de Bot embutido",
  "settings.browserExtensionStatus.separate_data_dir":
    "A extensão pode ser registrada a partir do b4dRoBot instalado, usando a pasta de dados padrão.",
  "settings.browserExtensionStatus.other_instance":
    "A extensão está conectada a outro b4dRoBot. Escolha Conectar aqui para passá-la para este.",
  "settings.browserExtensionInstall": "Abrir loja",
  "settings.browserExtensionCheck": "Verificar conexão",
  "settings.browserExtensionRetry": "Tentar conectar de novo",
  "settings.browserExtensionEdgeHelp":
    "Instale pela Chrome Web Store. Se o Edge pedir, permita extensões de outras lojas.",
  "settings.browserExtensionSafariHelp":
    "Não existe extensão do b4dRoBot para Safari. Os Bots usam o navegador embutido automaticamente. Instale a extensão no Chrome ou Firefox para aproveitar seus logins.",
  "settings.browserExtensionStoreHelp":
    "Se a Chrome Web Store estiver indisponível, verifique a rede ou o proxy do navegador. Você também pode instalar a extensão no Firefox ou continuar com o navegador de Bot embutido.",
  "settings.browserExtensionCheckHelp":
    "Abra a extensão do b4dRoBot na barra do navegador e escolha Verificar conexão de novo.",
  "settings.browserExtensionStatus.registration_failed":
    "O b4dRoBot não conseguiu preparar a conexão com o navegador. Escolha Tentar conectar de novo.",
  "settings.browserExtensionConnectHere": "Conectar aqui",
  "settings.browserPreference": "Usar navegador",
  "settings.browserPreferenceUser": "Preferir o seu navegador (usa seu login)",
  "settings.browserPreferenceBot": "Usar só o navegador de Bot embutido do b4dRoBot",
  "settings.startup": "Inicialização",
  "settings.openAtLogin": "Abrir ao fazer login",
  "settings.openAtLoginNote":
    "Inicia o b4dRoBot automaticamente quando você entra neste computador.",
  "settings.showTrayIcon": "Mostrar ícone na bandeja",
  "settings.showTrayIconNote":
    "Depois de fechar a janela, o b4dRoBot continua em segundo plano; abra pela bandeja ou barra de menu. Para encerrar, use Sair por completo no menu da bandeja.",
  "settings.about": "Sobre",
  "settings.exportLogs": "Exportar logs",
  "settings.exportLogsNote":
    "O arquivo contém logs com dados ocultados, versão e idioma/fuso do sistema, estados de conexão e de permissões observados, e status/códigos de erro/tempos das últimas 50 execuções e 200 chamadas de ferramentas. Sem texto de conversas, conteúdo de arquivos, contatos ou segredos. Nada é enviado automaticamente. Permissões não observadas aparecem como desconhecidas.",
  "settings.exportingLogs": "Exportando logs…",
  "settings.logsExported": "Logs exportados",
  "settings.logsExportError": "Não foi possível exportar os logs. Tente de novo.",
  "settings.data": "Dados e armazenamento",
  "settings.dataLocation": "Local dos dados",
  "settings.dataLocationNote":
    "A cópia no computador das conversas, anexos, logs e runtimes de habilidades fica nesta pasta (um celular pareado ainda vê o histórico quando conectado). Chaves de API e senhas salvas ficam criptografadas no banco local com a proteção do sistema, nunca em texto puro.",
  "settings.dataLocationLoading": "Lendo o local da pasta de dados…",
  "settings.dataLocationError": "Não foi possível ler o local da pasta de dados. Tente de novo.",
  "settings.openDataDir.darwin": "Abrir no Finder",
  "settings.openDataDir.win32": "Abrir no Explorador",
  "settings.openDataDir.linux": "Abrir pasta de dados",
  "settings.openDataDirError": "Não foi possível abrir a pasta de dados. Tente de novo.",
  "settings.storageUsageLoading": "Verificando uso do disco…",
  "settings.storageUsageError": "Não foi possível calcular o uso do disco. Tente de novo.",
  "settings.storageUsageSummary":
    "Cerca de {total} no total · Banco e arquivos de Bots {chats} · Habilidades e runtimes {runtimes} · Logs e cache {logs} · Outros arquivos {other}",
  "settings.storageUsageTruncated": " (estimativa parcial)",
  "settings.storageUsageRefresh": "Atualizar",
  "settings.runCleanup": "Limpar registros antigos de tarefas e arquivos temporários",
  "settings.runCleanupNote":
    "Remove registros antigos de tarefas elegíveis e arquivos temporários sem uso. O histórico de conversas e as tarefas com registro de restauração são mantidos. Você perde a opção de desfazer alterações de arquivos das tarefas removidas. A limpeza também apaga a prévia de inicialização e remove arquivos de resultado sem uso parados há pelo menos 10 minutos. Registros de auditoria ficam por 90 dias.",
  "settings.runCleanupEstimateLoading":
    "Estimando a limpeza de registros de tarefas com mais de {days} dias…",
  "settings.runCleanupEstimate":
    "Cerca de {size} em {files} arquivos temporários e {runs} registros antigos de tarefas para limpar. O tamanho conta só os arquivos. A prévia de inicialização também é apagada.",
  "settings.runCleanupEstimateEmpty":
    "Nenhum registro elegível com mais de {days} dias nem arquivos temporários. A limpeza ainda apaga a prévia de inicialização.",
  "settings.runCleanupEstimateError":
    "Não foi possível estimar o espaço a recuperar agora. Tente estimar de novo ou limpe mesmo assim.",
  "settings.runCleanupEstimateIncomplete":
    "Esta estimativa conta só os arquivos que o b4dRoBot conseguiu verificar. Tente de novo para uma estimativa mais completa.",
  "settings.runCleanupEstimateRetry": "Estimar de novo",
  "settings.runCleanupDays": "Dias",
  "settings.backgroundCommands": "Comandos em segundo plano",
  "settings.backgroundLimit": "Limite de tempo total",
  "settings.backgroundLimitNote":
    "Padrão de 120 minutos a partir do início do comando. Mover para segundo plano não reinicia a contagem. Mudanças valem na hora para comandos em andamento.",
  "settings.backgroundMinutes": "Minutos",
  "settings.backgroundLimitInvalid": "Digite um número inteiro de 30 a 1440",
  "settings.backgroundLimitSave": "Salvar",
  "settings.runCleanupAction": "Limpar",
  "settings.runCleanupConfirm": "Confirmar limpeza",
  "settings.runCleaning": "Limpando…",
  "settings.runCleanupInvalid": "Digite um número inteiro de 1 a 36500 dias.",
  "settings.runCleanupError":
    "Não foi possível terminar de limpar registros e arquivos temporários. Tente de novo.",
  "settings.runCleanupDone":
    "Limpos {runs} registros antigos de tarefas e {files} arquivos temporários ({size} desses arquivos). A prévia de inicialização também foi apagada. Suas conversas continuam disponíveis.",
  "audit.runRetention.cleaned":
    "Limpou registros de execução com mais de {days} dias: {runs} execuções, {events} eventos, {executions} registros e {files} arquivos",
  "audit.commandLogs.requested": "Pediu limpeza dos logs de comandos ({count} arquivos)",
  "audit.commandLogs.deleted":
    "Apagou {count} logs de comandos conforme a retenção ({bytes} bytes)",
  "audit.runRetention.requested": "Pediu limpeza de registros de execução com mais de {days} dias",
  "settings.saveError": "Não foi possível salvar os ajustes. Tente de novo.",
  "errors.import_format_chatgpt": "O formato de exportação do ChatGPT não foi reconhecido.",
  "errors.import_format_claude": "O formato de exportação do Claude não foi reconhecido.",
  "errors.no_model":
    "Nenhum modelo disponível. Configure um provedor nos Ajustes e escolha um modelo para este Bot.",
  "errors.secrets_unavailable":
    "Não foi possível acessar as credenciais no cofre do sistema (pode ser preciso aprovar de novo após uma atualização). Tente de novo e aprove o aviso do sistema, ou encerre o b4dRoBot por completo e reabra.",
  "errors.subscription_unsupported":
    "O login por assinatura está temporariamente indisponível. Use uma chave de API.",
  "errors.claude_subscription_unsupported":
    "O login por assinatura do Claude não é mais suportado. Use uma chave de API.",
  "errors.chatgpt_reconnect_required":
    "O login por assinatura está temporariamente indisponível. Use uma chave de API.",
  "errors.openai_approval_required":
    "É preciso aprovação da OpenAI. O login está indisponível no momento. Você ainda pode usar uma chave de API da OpenAI.",
  "errors.chatgpt_plan_denied":
    "O plano ChatGPT recusou o pedido: o login expirou ou o plano não pode usar este modelo. Entre de novo em Ajustes › Modelos e chaves de API › Assinaturas › Plano ChatGPT, ou escolha outro modelo.",
  "errors.chatgpt_plan_not_eligible":
    'A OpenAI diz que esta conta ChatGPT não pode usar o plano em outros apps agora (restrição de conta, workspace ou política). Entrar de novo não muda isso. Mude para "ChatGPT (login do Codex)" em Ajustes › Modelos e chaves de API › Assinaturas, ou escolha outro modelo ou uma chave de API da OpenAI.',
  "errors.auth_failed":
    "A autenticação falhou. Confira se a chave de API está certa, válida e com acesso a este modelo.",
  "errors.billing":
    "Sua conta não tem crédito suficiente ou cota paga. Recarregue no provedor e tente de novo.",
  "errors.network":
    "Não foi possível conectar ao serviço do modelo. Verifique a rede (em algumas regiões Google, OpenAI e outros precisam de proxy, configurado nos Ajustes) ou veja se o serviço local está rodando, e tente de novo.",
  "errors.rate_limited":
    "O serviço do modelo está limitando os pedidos temporariamente. Tente mais tarde.",
  "errors.provider_error":
    "O provedor do modelo não conseguiu concluir o pedido. Tente mais tarde.",
  "errors.provider_overloaded":
    "O provedor do modelo está sobrecarregado ou temporariamente indisponível. Tente mais tarde ou troque de modelo.",
  "errors.provider_rejected":
    "O provedor do modelo recusou o pedido (nome do modelo ou parâmetros não suportados). Tentar de novo não ajuda — troque de modelo ou revise os ajustes.",
  "errors.aborted": "A resposta foi interrompida. O texto gerado até aqui foi mantido.",
  "errors.internal":
    "Algo deu errado internamente. Tente de novo. Se continuar, exporte os logs e fale com o desenvolvedor.",
  "tray.open": "Abrir o b4dRoBot",
  "tray.quit": "Sair",
  "tray.backgroundTitle": "O b4dRoBot continua rodando em segundo plano",
  "tray.backgroundBody":
    "Abra o b4dRoBot pela bandeja. Para encerrar de vez, escolha Sair por completo no menu da bandeja.",
  "permissions.serviceTrust": "Avaliação de confiança de certificados",
  "permissions.serviceDirectory": "Consulta de usuários e grupos",
  "permissions.serviceNotification": "Notificações do sistema",
  "permissions.serviceKeychain": "Chaveiro do sistema",
  "permissions.servicePasteboard": "Área de transferência do sistema",
  "permissions.serviceProcessList": "Lista de processos",
  "permissions.serviceUnknown": "Outro serviço do sistema",
  "permissions.serviceOther": "Serviço do sistema {service}",
  "permissions.sandboxRemembered": "Permissões de isolamento lembradas",
  "permissions.sandboxRememberedSummary":
    "{count} itens · Caminhos de escrita {writes} · Serviços locais {local} · Serviços do sistema {system}",
  "permissions.sandboxRememberedSummary.one":
    "{count} item · Caminhos de escrita {writes} · Serviços locais {local} · Serviços do sistema {system}",
  "permissions.sandboxWrites": "Caminhos de escrita",
  "permissions.sandboxLocal": "Serviços locais",
  "permissions.sandboxSystem": "Serviços do sistema",
  "approval.sandboxRemember": "Permitir e não perguntar de novo nesta pasta",
  "facts.value.system_service": "Só este serviço do sistema é permitido.",
  "policy.reason.system_service_once":
    "Permitir que este programa use o serviço de sistema listado",
  "policy.reason.git_entry_confirmation_required":
    "Este comando Git rodaria hooks do projeto ou configuração executável (abaixo). Confirme explicitamente desta vez; não é lembrado, e aprovação automática, permissões e rotinas não respondem por você",
  "facts.value.git_entry_once":
    "Permite que as entradas listadas rodem esta única vez. Só os arquivos de entrada são fixados, não os programas que chamam. Se algo mudar antes de iniciar, a execução é recusada",
  "policy.reason.git_entry_include_unknown":
    "A configuração Git do repositório usa include / includeIf, então não dá para saber quais programas rodariam; sem suporte",
  "policy.reason.git_entry_layout_unsupported":
    "Hooks neste layout do Git (--git-dir, core.worktree, submódulos e afins) não podem ser confirmados um a um; sem suporte",
  "policy.reason.git_entry_scan_incomplete":
    "Não foi possível ler hooks e config do repositório dentro dos limites, então não se sabe o que rodaria; não executado",
  "policy.reason.git_entry_compound":
    "O Git dentro deste comando composto rodaria hooks ou configuração executável, que não dá para confirmar ali; rode o comando Git sozinho",
  "policy.reason.git_entry_dynamic":
    "O comando muda o repositório, a configuração ou um programa a rodar via variáveis de ambiente, -c ou alias, então não dá para confirmar o que rodaria",
  "policy.reason.git_entry_unsupported_target":
    "Este comando Git rodaria hooks ou configuração executável, que não podem ser confirmados em rotinas, segundo plano, Docker, fora do isolamento, no Windows ou num dispositivo que não os verifica; não executado",
  "policy.reason.git_hooks_path_confirmation_required":
    "Confirme esta única mudança de core.hooksPath do projeto. Não é lembrada e não roda nem autoriza nenhum hook.",
  "facts.value.git_hooks_path_setter":
    "Só muda o core.hooksPath do projeto. Não lê o conteúdo dos hooks, não os roda nem autoriza execução futura do Git.",
  "policy.reason.git_inline_execution_unsupported":
    "Este comando Git pode invocar uma configuração executável explícita. Execução controlada por uso não é suportada; permissões comuns, aprovação automática ou permissões salvas não autorizam. Não executado.",
  "policy.reason.git_hook_confirmation_required":
    "Rodar este hook pre-commit de programa nativo exige confirmação nesta chamada; a permissão não é lembrada",
  "policy.reason.git_hook_unsupported":
    "Este hook, formato de script ou destino não suporta execução controlada; o comando cru não será rodado no lugar",
  "policy.reason.git_hook_unverified":
    "O hook, programa ou espaço difere da versão preparada; nada rodou",
  "facts.value.git_hook_literal_exec":
    "Roda só o programa nativo fixo do hook pre-commit padrão e os argumentos mostrados. Sem Node/scripts, rede, credenciais ou mudanças de configuração. Só desta vez; não lembrado",
  "policy.reason.host_ssh_not_enabled":
    "Este host SSH não está habilitado: Ajustes → Permissões → Avançado → Hosts SSH",
  "policy.reason.host_ssh_identity_required":
    "Nenhuma chave privada escolhida para este host; escolha em Ajustes → Permissões → Avançado → Hosts SSH",
  "policy.reason.host_ssh_unsupported":
    "Este formato, configuração ou destino de SSH não é suportado. A pasta .ssh inteira não será aberta, e não há alternativa genérica.",
  "policy.reason.ssh_config_private":
    "~/.ssh é pasta de credenciais e não pode ser lida; conecte com ssh ALIAS 'COMANDO'",
  "policy.reason.host_ssh_unsupported_syntax":
    "Este formato de SSH não é suportado: só ssh ALIAS 'COMANDO_REMOTO' com algumas opções seguras",
  "policy.reason.host_ssh_unsupported_target":
    "SSH do host só funciona em conversas comuns no macOS neste computador",
  "policy.reason.host_ssh_configuration_unavailable": "Este alias não está em ~/.ssh/config",
  "policy.reason.host_ssh_unsupported_configuration":
    "A configuração SSH deste host usa um recurso sem suporte; o b4dRoBot não vai ignorá-lo para conectar",
  "policy.reason.host_ssh_config_strict_host_key":
    "Este host define StrictHostKeyChecking diferente de yes (como accept-new); mude para yes e repita",
  "policy.reason.host_ssh_config_option":
    "A configuração SSH deste host usa uma opção sem suporte; veja a linha exata em Ajustes → Permissões → Avançado → Hosts SSH",
  "policy.reason.host_ssh_config_user":
    "Este host não tem User utilizável (um @ é permitido, ex. user@machine); adicione e repita",
  "policy.reason.host_ssh_config_identity_outside_ssh":
    "A chave privada deste host está fora de ~/.ssh; mova para lá com modo 600 ou mude o IdentityFile, e repita",
  "policy.reason.host_ssh_unverified":
    "O comando SSH, a configuração ou a versão do arquivo não batem mais. Acesso não concedido.",
  "facts.value.host_ssh_static_identity":
    "Usa um alias estático e uma só identidade; não roda comandos de proxy nem configuração do sistema. Diagnósticos locais de SSH e stderr remoto são suprimidos.",
  "policy.reason.git_configuration_confirmation_required":
    "Esta mudança controlada de configuração do Git precisa de confirmação toda vez; não pode ser lembrada",
  "policy.reason.git_configuration_unsupported":
    "Esta operação de configuração do Git ou destino não suporta mudanças controladas; o comando cru não será rodado",
  "policy.reason.git_configuration_unverified":
    "A operação, o alvo ou a versão preparada do Git não bateram; nenhuma permissão de escrita concedida",
  "policy.reason.git_configuration_project_setter":
    "Mudar uma chave comum de configuração do Git no projeto atual por operação controlada",
  "policy.reason.git_configuration_global_setter":
    "Mudar só nome ou e-mail do usuário atual no Git por operação controlada",
  "facts.value.git_configuration_project_setter":
    "Muda uma chave comum na configuração do projeto mostrada; sem permissão de arquivo ou pasta inteira. O valor é omitido",
  "facts.value.git_configuration_global_setter":
    "Muda só nome ou e-mail na configuração do usuário mostrada, com confirmação toda vez. Sem permissão de pasta; o valor é omitido",
  "policy.reason.git_configuration_sensitive_project_setter":
    "Mudar uma chave executável do Git neste projeto sem rodá-la; usar depois exige confirmação separada",
  "facts.value.git_configuration_sensitive_project_setter":
    "Muda uma chave executável (helper / filter / sshCommand) na configuração do projeto, só desta vez. O programa não roda agora; usá-lo depois exige confirmação própria. O valor é omitido; sem permissão de arquivo ou pasta inteira",
  "policy.reason.task_web_read": "Você permitiu leituras públicas da web nesta tarefa de grupo",
  "approval.allowTaskWeb": "Permitir leitura da web pública nesta tarefa",
  "approval.taskWebsiteHint":
    "Vale para os membros, tentativas e reatribuições desta tarefa ou plano de grupo; só leitura de páginas públicas. Não inclui o navegador do Bot, logins, formulários nem endereços privados. Expira ao fim da tarefa, no cancelamento, ao concluir o plano ou ao reiniciar.",
  "policy.reason.conversation_web_read":
    "Você permitiu leituras públicas deste site nesta conversa",
  "approval.allowConversation": "Permitir este site nesta conversa",
  "approval.conversationWebsiteHint":
    "Só leitura de páginas públicas em {domain} e subdomínios; sem navegador, login, formulários ou redes privadas. Só para este Bot e conversa; expira ao reiniciar.",
  "permissions.singleRootScope": "Só na pasta {root}",
  "permissions.topicGrantScope":
    "Tópico {topic} · Pastas graváveis atuais: {roots} (acompanha mudanças do tópico)",
  "permissions.topicGrantUnavailable":
    "Pastas de trabalho indisponíveis; verificadas de novo antes de executar",
  "permissions.topicGrantNoRoots": "Nenhuma pasta gravável",
  "permissions.yoloUnisolated": "A aprovação automática executa comandos direto no Windows",
  "permissions.yoloWindowsConsentedAt":
    "Consentido em {date}. Comandos comuns elegíveis do Windows podem rodar direto em toda conversa com aprovação automática ligada. Retirar volta a exigir aprovação individual deles em todas essas conversas.",
  "permissions.yoloWindowsConsented":
    "Consentido. Comandos comuns elegíveis do Windows podem rodar direto em toda conversa com aprovação automática ligada. Retirar volta a exigir aprovação individual deles em todas essas conversas.",
  "permissions.yoloWindowsNotConsented":
    "Consentimento não dado. Você pode confirmar ao ligar a aprovação automática.",
  "permissions.yoloWindowsWithdraw": "Retirar",
  "permissions.yoloWindowsWithdrawFailed":
    "Não foi possível retirar o consentimento. Tente de novo.",
  "permissions.strictSandbox": "Isolamento estrito",
  "permissions.strictSandboxNote":
    "Ligado, um comando bloqueado pelo isolamento só explica o motivo; rodá-lo uma vez fora do isolamento não é oferecido, e a lista abaixo é ignorada.",
  "permissions.sandboxAutoOutside": "Salvo automaticamente por uma versão antiga · inativo",
  "permissions.sandboxUserOutside": "Permissão ativa · permitida por você",
  "permissions.sandboxUserOutsidePaused":
    "O isolamento estrito está ligado · sua permissão está pausada",
  "permissions.sandboxRememberedOutside": "Permissão de execução direta lembrada",
  "permissions.sandboxAutoDelete": "Apagar",
  "permissions.sandboxOutsideCommands": "Comandos que rodam direto (fora do isolamento)",
  "permissions.sandboxOutsideCommandsNote":
    "Uma entrada por linha, com o programa e argumentos fixos, opcionalmente terminando em * (por exemplo git *). Cada parte de um comando composto precisa corresponder. Comandos com redirecionamento, cd ou expansão de variável não correspondem. Entradas manuais exigem confirmação toda vez. Permissões lembradas valem só na pasta listada e seguem as permissões comuns em conversas diretas. Execuções diretas não têm isolamento de arquivos nem de rede.",
  "permissions.sandboxOutsidePlaceholder": "ex.: git * (um por linha)",
  "permissions.sandboxOutsideCommandsStrict":
    "O isolamento estrito está ligado, então a lista não está em vigor.",
  "permissions.sandboxOutsideCommandsInvalid":
    "Entrada inválida: uma por linha, um programa e seus argumentos, * só no final, no máximo 32 entradas.",
  "permissions.unisolated": "Roda direto (sem isolamento)",
  "permissions.note.run_command.windows":
    "O Windows não consegue isolar comandos, então eles rodam direto como você. Ações de leitura suportadas (como listar ou ler arquivos) rodam direto quando as permissões deixam.",
  "permissions.info.run_command.windows":
    "Não permitir bloqueia comandos. Ações de leitura suportadas rodam direto quando as permissões deixam. Os outros comandos perguntam toda vez, a menos que a aprovação automática esteja ligada na conversa e você tenha consentido com a execução direta.",
  "permissions.windowsAlwaysUnavailable":
    "O Windows não consegue isolar comandos, então Executar comandos não pode ser Sempre; ligue a aprovação automática em uma conversa separadamente",
  "permissions.connectionsAndSending": "Conexões e envios",
  "permissions.confirmEverySend": "Este Bot pergunta antes de todo envio",
  "approval.connection": "App conectado",
  "approval.connectedTool": "Esta operação",
  "approval.connectionId": "ID da conexão",
  "approval.toolId": "ID da ferramenta",
  "approval.connectorDetails": "Detalhes da conexão e da ferramenta",
  "approval.connectorHint.once":
    "Permitir só esta chamada de leitura. Perguntar de novo da próxima vez.",
  "approval.connectorHint.bot":
    "Permitir que este Bot use a conexão. Permissões de ferramentas e confirmações de envio continuam valendo.",
  "approval.connectorHint.all":
    "Permitir que todos os Bots usem a conexão. Permissões de ferramentas e confirmações de envio continuam valendo.",
  "approval.connectorAccess": "Acesso a esta conexão",
  "approval.connectorOnce": "Só desta vez",
  "approval.connectorBot": "Sempre permitir este Bot",
  "approval.connectorAll": "Permitir todos os Bots",
  "approval.connectorAllow": "Permitir",
  "log.output": "Saída do comando",
  "log.search": "Buscar na saída",
  "log.matches": "{current} de {total} resultados",
  "log.previous": "Anterior",
  "log.next": "Próximo",
  "log.wrap": "Quebrar linhas",
  "log.copy": "Copiar tudo",
  "log.reveal.mac": "Mostrar no Finder",
  "log.reveal.win": "Mostrar no Explorer",
  "log.reveal.linux": "Mostrar no gerenciador de arquivos",
  "log.close": "Fechar",
  "log.truncated": "Mostrando só os primeiros 5 MB",
  "log.empty": "Este comando não produziu saída",
  "log.missing": "Este comando não deixou log de saída",
  "log.error": "Não foi possível ler o log de saída.",
  "log.actionError": "A ação falhou. Tente de novo.",
  "log.unsupported": "Mostrar arquivos não é suportado nesta plataforma.",
  "log.more": "Carregar mais",
  "permissions.adjust": "Ajustar permissões",
  "permissions.scope": "Alcance da permissão",
  "permissions.allBots": "Todos os bots",
  "permissions.followGlobal": "Seguir os ajustes globais",
  "permissions.ceiling": "Padrão global: {level}; este Bot pode escolher por conta própria.",
  "permissions.custom": "Ajuste independente",
  "audit.messages.read": "Leu {messages} mensagens e {conversations} conversas",
  "audit.messages.count": "Mensagens / conversas",
  "permissions.limited": "Os limites da pasta de trabalho e do sistema continuam valendo",
  "permissions.effective": "Nível em vigor: {level}",
  "permissions.globalNetwork":
    "Os ajustes globais de rede são o padrão; este Bot pode escolher os próprios sites.",
  "permissions.domainOutsideGlobal": "Digite um domínio de site válido.",
  "permissions.domainLimited": "Sites: {domain}",
  "permissions.note.computer":
    "Cada tarefa pergunta antes com um cartão de concessão. Permissões do sistema e apps bloqueados ficam na página Uso do computador.",
  "permissions.note.read_ai_config":
    "Aprove cada leitura; valores sensíveis são removidos antes. A aprovação automática permite uma vez sem lembrar.",
  "permissions.note.read_messages":
    "Permitido por padrão. Lê os próprios tópicos e o histórico de grupo permitido; busca só nas conversas privadas deste Bot ou no grupo atual.",
  "permissions.note.send_out":
    "Mensagens e mudanças feitas por conexões. Enviar como você exige sua confirmação toda vez.",
  "permissions.note.agent_delegation":
    "Passa um trabalho para um agente externo que você adicionou (como o Codex); ele trabalha na pasta deste tópico com a própria conta. O trabalho é enviado a esse agente e ao provedor de modelo dele.",
  "settings.permissions": "Permissões",
  "sidebar.waiting": "Precisa da sua atenção",
  "sidebar.waitingFor": "Esperando você: {title}",
  "approval.label": "Aprovação de operação",
  "approval.danger": "Operação perigosa: revise com cuidado. A permissão é pedida toda vez.",
  "approval.dangerReview": "Operação perigosa. Revise com cuidado.",
  "approval.deny": "Negar",
  "approval.allowOnce": "Permitir desta vez",
  "approval.allowRound": "Permitir nesta rodada",
  "approval.windowsConsentAgree": "Concordar e executar direto",
  "approval.windowsConsentTitle": "Executar comandos comuns direto neste computador?",
  "approval.windowsConsentBody":
    "O Windows não tem sandbox de comandos. Se você concordar, comandos comuns que um Bot roda na pasta de trabalho (como builds, testes, git e instalação de dependências) podem rodar sem perguntar toda vez. Eles rodam na sua conta do Windows, então podem ler e alterar arquivos que você acessa e usar a rede.",
  "approval.windowsConsentStillAsks":
    "O b4dRoBot ainda pergunta antes de apagar arquivos fora da pasta de trabalho ou que não consegue confirmar, usar direitos de administrador, gravar fora da pasta de trabalho, mexer em pastas de chaves ou credenciais ou mudar ajustes do sistema.",
  "approval.windowsConsentScope":
    "Isto vale só em conversas com aprovação automática ligada ou quando você escolheu “Permitir nesta rodada”; concordar também libera os comandos comuns desta rodada. Todo comando executado direto é registrado, e você pode retirar isso em Ajustes › Permissões.",
  "approval.windowsCommandsAsk":
    "Este computador não concordou em executar comandos comuns direto: com a aprovação automática ligada, os comandos comuns desta tarefa ainda perguntam toda vez.",
  "approval.allowRoundHint":
    "Não perguntar de novo sobre este tipo de ação até o fim desta rodada. Etapas arriscadas, pagas e enviadas em seu nome continuam perguntando. Nada fica lembrado.",
  "approval.allowAlways": "Sempre permitir",
  "approval.alwaysHint":
    "“Sempre permitir”: {scope}. Você pode revogar na aba Permissões deste Bot.",
  "approval.sandboxRememberHint":
    "Sempre permitir: {scope}. Revogue em Ajustes › Permissões › Permissões de isolamento lembradas.",
  "approval.routineRememberHint":
    "{scope}. Você pode revogar quando quiser nas Permissões desta rotina.",
  "approval.revokeServiceHint": "Revogar o acesso ao serviço nos Ajustes",
  "approval.systemServiceDetails": "Mostrar identificador do serviço do sistema",
  "approval.rememberPrograms":
    "Não perguntar de novo para os mesmos programas ({programs}) nas pastas de trabalho, incluindo subpastas",
  "approval.rememberWeb": "Não perguntar de novo para {scope} (sem subdomínios)",
  "approval.rememberPrivateOrigin":
    "Lembrar este endereço privado ({origin}) e não perguntar de novo (revogável em Permissões)",
  "permissions.privateOriginScope": "Endereço privado · {origin}",
  "approval.rememberSubmit":
    "Não perguntar de novo antes de enviar formulários em {scope} (inclui subdomínios)",
  "permissions.submitScope": "Enviar formulários · {site}",
  "approval.rememberWebRead":
    "Não perguntar de novo quando este Bot lê páginas públicas (só leitura; navegador do Bot, logins e envio de formulários continuam perguntando; endereços privados continuam bloqueados)",
  "permissions.webReadScope": "Ler páginas públicas da web",
  "approval.rememberPaidImage": "Não perguntar de novo para este Bot com este modelo ({model})",
  "permissions.paidImageScope": "Geração de imagem paga · {model}",
  "approval.rememberWrite":
    "Não perguntar de novo para gravações nas pastas de trabalho, incluindo subpastas",
  "approval.groupWriteHint":
    "O ajuste de gravação de arquivos deste grupo exige aprovação. Lembrar o acesso de gravação nestas pastas cobre os membros do grupo, então etapas seguintes no mesmo local não perguntam de novo. Gravações fora destas pastas continuam exigindo aprovação toda vez.",
  "approval.rememberFolder": "Não perguntar de novo para este tipo de operação nesta pasta",
  "approval.chatCountdown": "Restam {time} · Pausa para sua decisão quando o tempo acabar",
  "approval.countdown": "Restam {time} · Expira se não for respondido",
  "approval.paused": "Pausado — esperando você",
  "approval.awaitingExpiry": "Confirmando o resultado…",
  "approval.row.command": "Comando",
  "approval.row.tokens": "Tokens",
  "approval.row.cwd": "Pasta",
  "approval.tokensHidden": "{names} (o valor nunca é mostrado)",
  "approval.tokenInjection":
    "O cartão esconde o valor do token. Depois de aprovado, o programa recebe o valor original em uma variável de ambiente ao rodar.",
  "approval.allowTokenAlways": "Sempre permitir este token",
  "approval.allowTokensAlways": "Sempre permitir estes tokens",
  "approval.allowFuture": "Sempre permitir",
  "approval.whyAsk": "Por que estão me perguntando?",
  "approval.yoloSkip":
    "A aprovação automática está ligada, mas {reason}, então sempre precisa do seu OK.",
  "approval.yoloSkip.danger": "esta etapa é arriscada",
  "approval.yoloSkip.windows_delete_variable":
    "o alvo da exclusão usa uma variável, então o b4dRoBot não sabe o que será removido",
  "approval.yoloSkip.windows_delete_wildcard":
    "o alvo da exclusão usa curingas (* ou ?) e pode remover vários arquivos",
  "approval.yoloSkip.windows_delete_piped":
    "o alvo da exclusão vem de um pipeline, então o b4dRoBot não sabe de antemão o que será removido",
  "approval.yoloSkip.windows_delete_outside":
    "o alvo da exclusão está fora da pasta de trabalho deste comando",
  "approval.yoloSkip.windows_delete_protected":
    "o alvo da exclusão está em uma pasta protegida (dados do b4dRoBot, pasta inicial de comandos, raiz somente leitura ou pasta do sistema)",
  "approval.yoloSkip.windows_delete_workplace_root":
    "a exclusão recursiva atinge a própria pasta de trabalho ou uma das pastas acima",
  "approval.yoloSkip.windows_delete_dynamic":
    "a exclusão está dentro de uma sintaxe dinâmica ou aninhada (como cmd /c, bloco de script, Invoke-Expression ou um alias)",
  "approval.yoloSkip.windows_delete_unparsed":
    "não foi possível resolver o caminho do alvo da exclusão",
  "approval.yoloSkip.send": "esta etapa envia algo a outras pessoas em seu nome",
  "approval.yoloSkip.paid": "esta etapa custa dinheiro",
  "approval.yoloSkip.stop": "esta etapa interrompe um trabalho em andamento",
  "approval.yoloSkip.unknownAgentAction":
    "esta é uma ação de agente externo que o b4dRoBot não consegue identificar",
  "approval.yoloSkip.windows": "esta etapa roda sem o isolamento de comandos do Windows",
  "approval.yoloSkip.windowsConsent":
    "A aprovação automática está ligada, mas este computador não concordou em executar comandos comuns direto. Revise esse consentimento na confirmação da aprovação automática da conversa.",
  "approval.yoloSkip.windowsCommand":
    "os efeitos deste comando do Windows não podem ser verificados",
  "approval.yoloSkip.windowsRead":
    "este comando do Windows lê arquivos fora das pastas de trabalho",
  "approval.yoloSkip.other": "este tipo de ação",
  "approval.connectorTitle": "{bot} quer usar {name} para ler: {tool}",
  "approval.secretChanged":
    "Os segredos mudaram em outro lugar e precisam ser confirmados de novo. Atualize as aprovações pendentes.",
  "approval.error": "Não foi possível confirmar a decisão. Atualize e tente de novo.",
  "approval.loadError": "Não foi possível carregar as aprovações pendentes.",
  "approval.pending": "Esperando sua decisão",
  "approval.allowed": "Você permitiu isto",
  "approval.denied": "Você negou isto",
  "approval.auto_denied": "Negado automaticamente",
  "approval.cancelled": "Parado; aprovação cancelada",
  "approval.expired": "Aprovação expirada",
  "approval.superseded":
    "Esta etapa ficou desatualizada: a conversa já avançou. Peça ao Bot para fazer de novo se ainda precisar.",
  "approval.revokeHint": "Revogar nos Ajustes",
  "facts.program": "Programas",
  "facts.read": "Lê",
  "facts.write": "Escritas",
  "facts.library": "Biblioteca",
  "facts.note": "Nota",
  "facts.diff": "Diff",
  "facts.memoryUser": "Memória do usuário",
  "facts.memoryBot": "Memória do Bot",
  "facts.memoryGroup": "Memória compartilhada do grupo",
  "facts.memoryProject": "Memória do projeto",
  "facts.memoryChange": "Mudança de memória",
  "facts.memoryRemove": "Memória a apagar",
  "facts.memoryNote": "Texto da memória",
  "facts.value.memoryUser": "Compartilhada por todos os Bots",
  "approval.showDiff": "Mostrar diff",
  "facts.network": "Rede",
  "facts.cwd": "Diretório de trabalho",
  "facts.warning": "Aviso",
  "facts.value.network_target_unknown": "Destino de rede desconhecido",
  "facts.value.readonly": "Operação somente leitura",
  "facts.value.topic_writable_scope":
    "Lembrar vale só para as pastas graváveis atuais deste tópico, não outros; remover uma pasta a tira do escopo.",
  "facts.value.incomplete_analysis":
    "A operação não pode ser totalmente determinada; a permissão não pode ser lembrada",
  "facts.value.command_home": "~ / $HOME no comando é a pasta própria do Bot",
  "facts.value.windows_opaque_variables":
    "O comando usa variáveis, então o b4dRoBot não determina alvo nem efeitos; aprove esta chamada individualmente",
  "facts.value.windows_delete_variable":
    "O alvo da exclusão usa variável, então o b4dRoBot não sabe o que será removido; aprove individualmente",
  "facts.value.windows_delete_wildcard":
    "O alvo da exclusão usa curingas (* ou ?), então não dá para saber exatamente quais arquivos; aprove individualmente",
  "facts.value.windows_delete_piped":
    "O alvo da exclusão vem de um pipeline, então não dá para saber antes o que será removido; aprove individualmente",
  "facts.value.windows_delete_outside":
    "O alvo da exclusão está fora da pasta de trabalho deste comando; aprove individualmente",
  "facts.value.windows_delete_protected":
    "O alvo da exclusão está numa pasta protegida (dados do b4dRoBot, home de comandos, raiz somente leitura ou pasta do sistema); aprove individualmente",
  "facts.value.windows_delete_workplace_root":
    "A exclusão recursiva mira a própria pasta de trabalho ou uma superior; aprove individualmente",
  "facts.value.windows_delete_dynamic":
    "A exclusão está em sintaxe dinâmica ou aninhada (como cmd /c, -Command, bloco de script, Invoke-Expression ou alias); aprove individualmente",
  "facts.value.windows_delete_unparsed":
    "Não foi possível resolver o caminho da exclusão; aprove individualmente",
  "facts.value.windows_unisolated":
    "O Windows não tem isolamento de comandos. Este comando roda na sua conta. Pode ler e escrever o que você acessa e usar sua rede.",
  "facts.value.local_service":
    "Abre também este endereço de serviço local; outros serviços locais não autorizados continuam bloqueados pelo isolamento, e as permissões de rede existentes não mudam.",
};

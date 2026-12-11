import type { TranslationKey } from "../zh.ts";

export const part07: Partial<Record<TranslationKey, string>> = {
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
  "approval.allowTaskWeb": "Permitir leitura da web pública nesta tarefa",
  "approval.taskWebsiteHint":
    "Vale para os membros, tentativas e reatribuições desta tarefa ou plano de grupo; só leitura de páginas públicas. Não inclui o navegador do Bot, logins, formulários nem endereços privados. Expira ao fim da tarefa, no cancelamento, ao concluir o plano ou ao reiniciar.",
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
  "log.previous": "Anterior",
  "log.next": "Próximo",
  "log.wrap": "Quebrar linhas",
  "log.close": "Fechar",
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
  "facts.write": "Escritas",
  "facts.note": "Nota",
  "facts.memoryGroup": "Memória compartilhada do grupo",
  "approval.showDiff": "Mostrar diff",
  "facts.network": "Rede",
  "approval.directRunRemember": "Executar e lembrar",
  "approval.manageDirectRun": "Gerenciar permissões salvas de execução direta",
  "approval.directRunLegacy":
    "O b4dRoBot antigo deste computador pode lembrar sozinho esta permissão de execução direta. Atualize o b4dRoBot no computador para escolher se quer lembrar.",
  "approval.directRunRememberHint":
    "Depois que esta execução terminar, qualquer Bot em conversa direta poderá rodar comandos correspondentes que começam com “{program}” a partir de “{folder}” com permissões comuns, sem pedido separado para pular o isolamento. Comandos futuros podem usar outros argumentos e acessar arquivos fora da pasta e a rede. Remova esta permissão em Ajustes › Permissões › Avançado.",
  "approval.outsideWriteFolderHint":
    "Use o seletor do sistema para adicionar uma pasta gravável a este tópico. Adicionar invalida este pedido para o Bot tentar de novo. Você também pode adicionar pastas pelo menu de pasta do tópico.",
  "approval.addWritableFolder": "Adicionar esta pasta como gravável",
  "commandProtection.title": "Proteção do sistema para comandos",
  "commandProtection.blocked":
    "Comandos de Bots que exigem proteção do sistema ficam bloqueados neste computador até ela ser restaurada.",
  "commandProtection.ready":
    "A proteção do sistema está pronta. Pode pedir ao Bot para tentar de novo.",
  "commandProtection.checkFailed":
    "O b4dRoBot não conseguiu verificar se a proteção está pronta. Verifique de novo.",
  "commandProtection.installNote":
    "O b4dRoBot vai instalar isto pelo instalador de software do sistema. O sistema pode pedir confirmação de administrador.",
  "commandProtection.manualNote":
    "Peça ao administrador para instalar o software necessário e verifique de novo.",
  "commandProtection.outcome.installed":
    "Instalação concluída. Espere alguns segundos e verifique a proteção de novo.",
  "commandProtection.outcome.denied":
    "O sistema não aprovou a instalação. Tente de novo ou copie o comando para o administrador.",
  "commandProtection.outcome.failed":
    "O instalador do sistema não terminou. Tente de novo ou copie o comando para o administrador.",
  "commandProtection.outcome.busy":
    "Já há uma instalação em andamento. Espere um momento e verifique de novo.",
  "commandProtection.advanced": "Avançado",
  "commandProtection.apparmor":
    "Peça ao administrador para ver o log de negativas do AppArmor do executável e perfil afetados. Se já houver um perfil bwrap que permite user namespaces mas ainda não carregado, ele pode usar o comando abaixo.",
  "commandProtection.copy": "Copiar comando",
  "commandProtection.copied": "Copiado",
  "commandProtection.recheck": "Verificar de novo",
  "commandProtection.install": "Instalar {dependency}",
  "isolation.available": "Ativada",
  "workplaces.remove": "Remover",
  "workplaces.removeNamed": "Remover {name}",
  "permissions.note":
    "Estas são as permissões padrão de todo Bot. Cada Bot pode mudá-las em Permissões no perfil dele.",
  "permissions.error": "Não foi possível carregar ou salvar as permissões. Tente de novo.",
  "permissions.operations": "Operações locais",
  "permissions.category.run_command": "Executar comandos",
  "permissions.category.computer": "Usar o computador",
  "permissions.category.connector": "Usar plugins",
  "permissions.note.connector":
    "Chama ferramentas ativadas visíveis para este Bot. Ferramentas de leitura seguem as permissões do conector; escritas usam rascunhos de envio.",
  "permissions.category.read_file": "Ler arquivos",
  "permissions.category.list_dir": "Listar pastas",
  "permissions.category.write_file": "Gravar arquivos",
  "permissions.category.memory": "Memória",
  "permissions.category.read_ai_config": "Ler ajustes de outras ferramentas de IA",
  "permissions.category.read_messages": "Ler mensagens",
  "permissions.category.send_out": "Enviar para fora",
  "permissions.category.agent_delegation": "Passar trabalho para agentes externos",
  "permissions.category.web": "Visitar sites",
  "permissions.note.run_command":
    "Comandos conhecidos de leitura nas pastas de trabalho rodam direto. Sempre também roda direto os comandos isolados; escritas externas, rede fora de pacotes, instalação e início em segundo plano ainda precisam de aprovação. Locais protegidos continuam bloqueados",
  "permissions.note.read_file":
    "Arquivos fora das pastas de trabalho perguntam antes; depois de permitido, a pasta não é perguntada de novo na mesma resposta",
  "permissions.note.list_dir": "Ver o que há em uma pasta, encontrar arquivos, buscar no conteúdo",
  "permissions.note.write_file":
    "Gravações dentro das pastas de trabalho seguem este ajuste. Gravações fora perguntam toda vez; locais protegidos continuam bloqueados. Executores não gravam fora das pastas de trabalho. Checkpoints disponíveis podem ser restaurados na página de alterações",
  "permissions.note.web":
    "Visitar e ler páginas públicas é permitido por padrão. Escolha Perguntar para receber pedidos. O primeiro login ou envio de formulário automático em cada site ainda pergunta.",
  "permissions.level.never": "Nunca",
  "permissions.level.ask": "Perguntar",
  "permissions.level.always": "Sempre",
  "permissions.grants": "Sempre permitido",
  "permissions.revoke": "Revogar",
  "permissions.noGrants":
    "Nenhuma permissão lembrada. Os pedidos seguem seus ajustes de permissão.",
  "permissions.grantsError": "Não foi possível carregar ou revogar permissões. Tente de novo.",
  "permissions.loadMore": "Carregar mais",
  "permissions.network": "Rede",
  "permissions.allowNetwork": "Acesso ampliado à rede",
  "permissions.webNetworkOn":
    "Pedidos à web pública, o navegador do Bot e os serviços de imagem e vídeo configurados podem alcançar hosts além da lista de sites. As permissões de cada um continuam valendo.",
  "permissions.webNetworkOff":
    "Ligue para que pedidos à web pública, o navegador do Bot e os serviços de imagem e vídeo configurados alcancem hosts além da lista de sites. As permissões de cada um continuam valendo.",
  "permissions.networkOn":
    "Neste computador, comandos isolados que você aprova ou que a aprovação automática libera alcançam sites públicos. Comandos isolados que rodam com Sempre permitir alcançam só os sites listados e fontes comuns de download de software.",
  "permissions.networkOff":
    "Neste computador, comandos isolados comuns alcançam só os sites públicos listados.",
  "permissions.networkOnWindows":
    "Neste computador Windows, comandos comuns podem rodar quando as permissões deixam. Eles rodam direto com o seu acesso à rede, além dos limites da lista de sites.",
  "permissions.networkOffWindows":
    "Este computador Windows bloqueia comandos comuns. Os Bots ainda podem usar ferramentas de arquivo quando as permissões deixam.",
  "permissions.networkOnUnknown":
    "Comandos isolados aprovados alcançam sites públicos. Comandos comuns do Windows podem rodar com acesso direto à rede quando as permissões deixam.",
  "permissions.networkOffUnknown":
    "Comandos isolados comuns alcançam só os sites públicos listados. Comandos comuns do Windows são bloqueados.",
  "permissions.networkDetails": "Mostrar regras de rede",
  "permissions.networkHideDetails": "Ocultar regras de rede",
  "permissions.networkExceptions":
    "Comandos automáticos restritos em dispositivos de execução pareados alcançam fontes comuns de download, como npm e PyPI. Com o acesso ampliado ligado, elas já entram. Desligado, só valem as fontes que já estão na lista. Comandos aprovados à parte para rodar fora do isolamento usam a rede direto, além da lista de sites. Serviços de rede local e privada têm permissões próprias.",
  "permissions.commandDomainsNote":
    "Adicione sites como feishu.cn ou github.com para comandos isolados neste Mac ou Linux. Editar a lista não muda a chave de rede.",
  "permissions.commandDomainsNoteOff":
    "Com o acesso ampliado desligado, comandos isolados comuns neste Mac ou Linux alcançam só os sites públicos listados, incluindo as fontes de software que você adicionar.",
  "permissions.noExplicitDomains": "Nenhum site adicionado ainda.",
  "permissions.noDomains": "Nenhum site foi adicionado à lista.",
  "permissions.domain": "Domínio do site (ex.: feishu.cn)",
  "permissions.addDomain": "Adicionar site",
  "permissions.domainInvalid":
    "Digite só o domínio, como feishu.cn ou api.github.com, sem https://, portas ou caminhos (até 200 entradas).",
  "permissions.removeDomain": "Remover o site {domain}",
  "permissions.paths": "Caminhos de busca de comandos",
  "permissions.pathsNote":
    "O b4dRoBot lê o PATH do computador a cada início (o shell do terminal no macOS e Linux, as variáveis de ambiente no Windows), então não há o que configurar. Adicione pastas aqui só para programas instalados em outro lugar, um caminho absoluto por linha.",
  "permissions.pathsInvalid":
    "Digite caminhos absolutos sem caracteres de controle; no máximo 200 entradas.",
  "permissions.viewAudit": "Ver registros de atividade →",
  "permissions.back": "← Voltar às permissões",
  "audit.title": "Registros de atividade",
  "audit.note":
    "Fatos de aprovação e execução, guardados por 90 dias. Sem saída de comandos nem conteúdo de arquivos.",
  "audit.bot": "Bot",
  "audit.kind": "Tipo",
  "audit.allBots": "Todos os bots",
  "audit.allKinds": "Todos os tipos",
  "audit.botsError": "Não foi possível carregar os nomes dos Bots; mostrando os IDs.",
  "audit.error": "Não foi possível carregar a atividade. Tente de novo.",
  "audit.empty": "Nenhum registro de atividade ainda.",
  "audit.details": "Ver detalhes do fato",
  "audit.kind.approval.requested": "Aprovação pedida",
  "audit.kind.approval.paused": "Aprovação pausada",
  "audit.kind.approval.resolved": "Aprovação resolvida",
  "audit.kind.exec.started": "Execução iniciada",
  "audit.kind.exec.finished": "Execução terminada",
  "audit.kind.file.written": "Arquivo escrito",
  "audit.kind.grant.created": "Permissão lembrada",
  "audit.kind.grant.revoked": "Permissão revogada",
  "audit.kind.policy.denied": "Negado pela política",
  "audit.summary.approval.requested": "Esperando sua aprovação.",
  "audit.summary.approval.paused":
    "A aprovação expirou. A execução está pausada esperando sua decisão.",
  "audit.summary.approval.resolved": "A aprovação foi resolvida.",
  "audit.summary.exec.started": "O comando começou.",
  "audit.summary.exec.finished": "O comando terminou.",
  "audit.summary.file.written": "O arquivo foi escrito.",
  "audit.summary.grant.created": "A permissão foi lembrada. Revogue em Ajustes.",
  "audit.summary.grant.revoked": "A permissão lembrada foi revogada.",
  "audit.summary.policy.denied": "A ferramenta foi bloqueada.",
  "audit.summary.stopped": "O comando foi parado.",
  "audit.summary.timedOut": "O comando expirou.",
  "tool.run_command": "Executar comando",
  "tool.read_file": "Ler arquivo",
  "tool.reveal_in_folder": "Mostrar na pasta",
  "tool.write_file": "Escrever arquivo",
  "tool.edit_file": "Editar arquivo",
  "tool.list_dir": "Listar pasta",
  "tool.website.scope": "Alcance da permissão",
  "tool.group.separator": ",",
  "tool.status.running": "Executando",
  "tool.status.done": "Concluído",
  "tool.status.error": "Falhou",
  "tool.status.userDenied": "Negado",
  "tool.status.aborted": "Parado",
  "tool.exit": "Código de saída {code}",
  "tool.openLog": "Abrir saída completa",
  "chat.topicModel.select": "Modelo deste tópico",
  "chat.topicModel.default": "Modelo padrão",
  "chat.topicModel.current": "O tópico usa {model}",
  "chat.topicModel.restore": "Restaurar padrão do Bot",
  "chat.topicModel.failed": "Não foi possível trocar o modelo. Tente de novo.",
  "chat.topicModel.unavailable": "Nenhum modelo disponível, ou o escolhido está indisponível.",
  "chat.topicModel.vision":
    "Este tópico ou etapa tem imagens. Escolha um modelo que aceite imagens.",
  "chat.topicModel.external": "Agentes externos usam o próprio modelo.",
  "chat.taskModel.select": "Modelo da etapa",
  "chat.taskModel.clear": "Limpar modelo da etapa",
  "chat.taskModel.current": "A etapa usa {model}",
  "chat.providerFailure": "Resposta do provedor: {response}",
  "chat.providerStreamFailure": "O fluxo do modelo falhou: {response}",
  "chat.technicalDetails": "Detalhes técnicos",
  "chat.requestNotAllowed": "Esta ação não foi permitida. Veja Atividade para os detalhes.",
  "errors.genericFailure": "Não foi possível terminar; veja os logs",
  "errors.permission_denied": "As permissões atuais não permitem esta ação. Confira Permissões.",
  "errors.action_not_allowed": "Esta ação não foi permitida.",
  "errors.interrupted_restart": "Interrompido porque o b4dRoBot reiniciou",
  "errors.restart": "Interrompido porque o b4dRoBot reiniciou",
  "errors.stalled_step": "Parado porque a etapa não avançou",
  "errors.no_tool_execution": "Parado porque nenhuma ferramenta rodou",
  "errors.user_stopped": "Parado por você",
  "errors.timeout": "Tempo esgotado",
  "errors.shutdown": "Parado porque o app fechou",
  "errors.superseded": "Cancelado porque uma ação mais nova o substituiu",
  "errors.approval_expired": "Parado porque a aprovação expirou",
  "errors.approval_paused": "Pausado esperando aprovação",
  "errors.remote_disconnected": "Parado porque a conexão remota caiu",
  "errors.checkpoint_failed": "Parado porque não foi possível salvar um snapshot de arquivo",
  "errors.compaction_no_progress": "Parado porque a organização do contexto não avançou",
  "errors.park": "Pausado",
  "errors.detached": "Desvinculado da conversa atual",
  "errors.cancelled": "Cancelado",
  "errors.error": "Falhou; veja os logs",
  "errors.workspace_changed": "Parado porque a pasta de trabalho mudou",
  "errors.bot_retired": "Parado porque este Bot foi arquivado ou aposentado",
  "errors.workflow_stopped": "Fluxo do plano parado",
  "errors.background_source_changed":
    "A operação original em segundo plano mudou, então esta continuação nunca começou.",
  "errors.task_source_changed":
    "A tarefa original terminou ou mudou, então esta execução nunca começou.",
  "errors.group_run_unavailable":
    "Os membros ou o tópico do grupo mudaram, então esta execução nunca começou.",
  "errors.group_plan_waits_for_user":
    "O plano do grupo espera sua decisão ou terminou, então esta execução nunca começou.",
  "errors.group_cycle_stale":
    "Uma nova rodada começou no grupo, então esta execução foi cancelada.",
  "errors.group_paused": "O grupo foi pausado, então esta execução foi cancelada.",
  "errors.member_request_source_stopped":
    "A execução que fez a pergunta parou antes de o membro começar.",
  "errors.queue_admission_failed": "Um erro na fila impediu esta execução de começar.",
  "chat.citationsUnread":
    "Nota sobre citações: {count} links não foram lidos com sucesso nesta execução. Confira antes de usar.",
  "chat.citationsIncomplete":
    "Nota sobre citações: os registros de fontes ou a resposta passaram do limite de verificação; a conferência ficou incompleta.",
  "chat.citationsScope":
    "Isto verifica se os links foram lidos; não confere os números ou conclusões citados.",
  "recovery.run.queued": "Na fila",
  "recovery.run.running": "Executando",
  "recovery.run.done": "Terminado",
  "recovery.run.error": "Falhou",
  "recovery.run.aborted": "Interrompido",
  "chat.groupAdditionTarget":
    "Vários membros estão trabalhando. Mencione um para acrescentar à tarefa atual dele. A tarefa original não será despachada de novo.",
  "chat.progress.label": "Notas de progresso",
  "chat.progress.expand": "Expandir notas de progresso",
  "chat.progress.collapse": "Recolher notas de progresso",
  "errors.quota_exhausted":
    "A cota de uso do serviço de modelo atual acabou. Mude para um modelo ou conta com cota, ou continue depois que renovar.",
  "chat.changeModel": "Trocar modelo",
  "chat.adjustModel": "Ajustar modelo ou raciocínio e continuar",
  "errors.output_limit":
    "O modelo atingiu o limite de saída, contando o raciocínio, mesmo depois de 2 continuações automáticas, então a entrega ficou incompleta. Peça ao Bot para trabalhar em passos menores, reduza o raciocínio ou troque de modelo; o que já foi feito está salvo.",
  "chat.recoverModel": "Trocar modelo e continuar",
  "chat.recoverModelHelp":
    "Continua o trabalho incompleto nesta conversa ou subtarefa, preservando o que já foi feito. O modelo escolhido passa a ser o deste Bot nas próximas mensagens; o padrão global não muda.",
  "chat.retryAfterQuota": "Tentar depois que a cota renovar",
  "nextReply.label": "Resposta sugerida",
  "nextReply.hint": "Tab para aceitar, Esc para dispensar. Envie você mesmo depois de aceitar.",
  "nextReply.accept": "Usar a sugestão como rascunho: {text}",
  "nextReply.investigate":
    "Analise esta falha e explique a causa e os possíveis próximos passos antes de tentar de novo ou contornar restrições.",
  "nextReply.clarify":
    "Liste as informações ou decisões específicas que precisa de mim e o impacto de cada opção.",
  "nextReply.review":
    "Resuma as mudanças que esperam revisão, os resultados da verificação e as dúvidas em aberto. Não mescle ainda.",
  "nextReply.children":
    "Verifique o status real das subtarefas e resuma o que foi concluído e o que falta.",
  "nextReply.stopped":
    "Verifique o estado da execução e o trabalho concluído depois de parar. Explique o que precisa de confirmação antes de continuar.",
  "nextReply.nextSteps": "Resuma os resultados atuais e explique os possíveis próximos passos.",
  "nextReply.plan":
    "Revise este plano em busca de lacunas, riscos e critérios de aceite sem começar a executar.",
  "nextReply.continue":
    "Continue os itens incompletos já autorizados do plano. Explique antes qualquer autorização adicional necessária.",
  "nextReply.image": "Ajuste esta imagem assim:",
  "chat.quote": "Citar",
  "chat.revealImage": "Mostrar na pasta",
  "chat.attachmentOverflow": "Mais {count} arquivos não foram anexados. Estão em {folder}",
  "chat.copyImage": "Copiar imagem",
  "chat.copyingImage": "Copiando imagem…",
  "chat.revealingImage": "Abrindo…",
  "chat.revealImageFailed": "Não foi possível localizar o arquivo da imagem. Tente de novo.",
  "chat.quoting": "Respondendo a uma mensagem",
  "chat.cancelQuote": "Cancelar citação",
  "chat.quoteImage": "Imagem",
  "chat.quoteAttachment": "Anexo",
  "chat.quoteImages": "{count} imagens",
  "chat.quoteUnavailable":
    "A mensagem citada não está disponível. Cancele a citação e escolha de novo.",
  "errors.budget_exhausted":
    "Esta execução atingiu o orçamento e parou. Revise o uso e as subtarefas antes de continuar.",
  "errors.repeated_operation":
    "A mesma etapa se repetiu vezes demais, então a execução parou. Veja se as últimas etapas estão travadas.",
  "errors.computer_stalled":
    "A operação no computador não avançou e parou. Confira a última etapa que falhou, a janela e o foco antes de continuar.",
  "chat.readingWindow": "Lendo o conteúdo da janela",
  "chat.startingAgent": "Iniciando {name}… ({seconds} s)",
  "errors.task_unavailable":
    "A subtarefa ou a conversa de origem mudou. Atualize o status antes de continuar.",
  "errors.task_workplace_changed":
    "A pasta de trabalho da subtarefa não é mais a mesma (movida, substituída ou sem como confirmar), então ela não rodou. Confira a pasta e despache de novo.",
  "chat.sendOptions": "Opções de envio",
  "chat.addition.steer": "Acrescentar à tarefa atual",
  "chat.addition.followUp": "Tratar depois da tarefa atual",
  "chat.additionHint.steer":
    "Entra num ponto seguro depois da etapa atual; sem interrupção imediata nem tarefa separada.",
  "chat.additionHint.followUp":
    "Tratada na mesma tarefa depois que a resposta e as ferramentas terminarem.",
  "chat.additionWaiting":
    "Trate a aprovação primeiro; esta mensagem será enviada como um novo pedido depois.",
  "chat.runQueued": "{name} · Na fila",
  "chat.additionState.queued": "Esperando entrar na tarefa atual",
  "chat.additionState.queuedFollowUp": "Esperando a tarefa atual terminar",
  "chat.addition.switchToFollowUp": "Tratar depois da tarefa",
  "chat.addition.switchToSteer": "Acrescentar à tarefa agora",
  "chat.addition.switchLate": "Já entrou na tarefa; tarde demais para trocar",
  "chat.additionState.unsent": "A tarefa parou antes de isto ser acrescentado",
  "chat.addition.restore": "Devolvida à caixa de mensagem",
  "chat.addition.restored": "Devolvida à caixa de mensagem",
  "chat.addition.waitModel": "o modelo está terminando a saída atual",
  "chat.addition.waitTool": "a ferramenta atual ainda está rodando",
  "chat.addition.waitStep": "a etapa atual está terminando",
  "chat.addition.waited": "esperou {seconds} s",
  "chat.addition.waitedMinutes": "esperou {minutes} min",
  "chat.addition.waitingFor": "{state} ({reason}, {waited})",
  "chat.addition.waitingOnly": "{state} ({waited})",
  "chat.additionState.received": "Entregue; o processamento ainda não foi confirmado",
  "chat.additionState.processed": "Mensagem acrescentada processada",
  "chat.additionState.interrupted":
    "Processamento não confirmado; revise os resultados antes de enviar de novo",
  "chat.appendUnavailable":
    "A sessão terminou, está se preparando ou espera aprovação. Seu rascunho foi mantido; revise e tente de novo.",
  "chat.appendFull":
    "Esta execução atingiu o limite de mensagens acrescentadas. Espere terminar; seu rascunho foi mantido.",
  "chat.appendDuplicate":
    "Um acréscimo com o mesmo texto ainda está esperando; não foi enviado duas vezes. Espere ou mude o texto. Seu rascunho e anexos foram mantidos.",
  "chat.appendConfirm": "Verificar mensagem acrescentada",
  "chat.appendUncertain":
    "Aceite não confirmado. O envio fica pausado até você conferir o resultado; seu rascunho foi mantido.",
  "chat.groupAdditionUnsupported":
    "Mensagens de grupo usam a fila de vários Bots já existente. Acrescentar ou dar seguimento a uma sessão ao vivo não é suportado aqui.",
  "chat.compacting": "Organizando o contexto…",
  "chat.compactNow": "Organizar agora",
  "chat.compactMenu": "Organizar contexto",
  "chat.compactNewTopic": "Novo tópico com resumo",
  "chat.compactCancel": "Parar de organizar",
  "chat.compactDone": "Contexto organizado.",
  "chat.compactMechanical":
    "Resumo do modelo indisponível. Um checkpoint mecânico foi mantido; os detalhes omitidos precisam ser conferidos.",
  "chat.compactFailed": "Não foi possível organizar o contexto. Tente mais tarde.",
  "chat.contextHint": "O novo modelo tem contexto menor. Organize este tópico primeiro.",
  "chat.contextHintDismiss": "Agora não",
  "chat.compactNothing": "Este tópico ainda não tem contexto para organizar.",
  "chat.reconnecting":
    "Conexão ou serviço do modelo temporariamente indisponível. Tentando de novo ({attempt}/{maxAttempts}); você pode parar a qualquer momento…",
  "errors.compaction_failed":
    "A organização automática do contexto falhou; nenhum resumo foi salvo. Tente de novo ou troque de modelo para continuar este tópico.",
  "errors.compaction_timeout":
    "A organização do contexto demorou demais. As mensagens e o resumo anterior foram preservados. Tente mais tarde.",
  "errors.context_overflow":
    "Este contexto não pode ser organizado com segurança pelo modelo atual. Troque para um com janela de contexto maior ou comece um novo tópico.",
  "errors.session_event_handler_failed":
    "Ocorreu um erro interno ao processar a resposta do modelo. Exporte os logs e fale com o desenvolvedor.",
  "errors.repeated_tool_failure":
    "A mesma chamada de ferramenta falhou 3 vezes, então a execução parou. Veja o erro antes de tentar de novo.",
  "errors.session_unavailable":
    "A sessão anterior do modelo desta conversa não está na pasta de dados atual (pode ter sido movida ou restaurada), então não dá para continuar. Suas mensagens estão salvas; comece um novo tópico.",
  "errors.context_too_large":
    "Falta contexto: as informações do grupo ou a conversa deste turno são maiores que a janela do modelo, então nada foi enviado. Escolha um modelo com janela maior, comece um novo tópico ou tente mais tarde.",
  "errors.context_unavailable":
    "Não foi possível preparar as informações de referência deste turno (membros, tarefas ou ajustes acabaram de mudar), então nada foi enviado. Tente de novo.",
  "errors.group_workspace_unavailable":
    "O espaço de tarefa paralela está indisponível. Confira a pasta do grupo, as permissões e o status. O trabalho existente foi mantido.",
  "errors.group_workspace_unsupported":
    "Espaços de tarefas paralelas ainda não são suportados nesta plataforma. Nada rodou na pasta compartilhada.",
  "errors.tool_catalog_changed":
    "A definição ou disponibilidade das ferramentas mudou; esta execução parou. Tente de novo com as ferramentas atuais. O trabalho existente foi preservado.",
  "errors.workplace_unavailable":
    "Esta pasta não existe ou não pode ser acessada. Vincule-a de novo.",
  "errors.topic_busy":
    "O grupo ainda tem uma tarefa, comando em segundo plano ou confirmação pendente, então um novo tópico não pode começar. Termine ou pare no tópico atual e envie.",
  "errors.runner_offline":
    "Esta pasta de trabalho está em um destino de execução offline. Espere reconectar ou mova a pasta para este computador.",
  "errors.runner_update_required":
    "Este destino de execução é antigo demais para tarefas paralelas de grupo em espaços separados. Atualize e tente de novo; nada rodou na pasta compartilhada.",
  "errors.runner_revoked":
    "Este destino de execução foi revogado, então seus arquivos e comandos estão indisponíveis. Pareie de novo em Conexões.",
  "errors.runner_disconnected":
    "A conexão com o destino de execução caiu no meio da operação e o resultado é desconhecido. Confira se está online e veja os arquivos antes de tentar de novo.",
  "errors.workplace_mixed_locations":
    "A pasta principal e as somente leitura de um espaço precisam estar no mesmo dispositivo. Mova-as para um só.",
  "chat.openWorkplace": "Abrir pastas de trabalho",
  "attachments.add": "Adicionar anexo",
  "attachments.menu": "Adicionar",
  "attachments.drop": "Solte para anexar",
  "attachments.pending": "Anexos pendentes",
  "attachments.remove": "Remover {name}",
  "attachments.view": "Ampliar {name}",
  "attachments.open": "Abrir {name}",
  "attachments.close": "Fechar",
  "attachments.tooMany": "Uma mensagem aceita no máximo 5 anexos, contando imagens e arquivos.",
  "attachments.unsupported":
    "Este tipo de arquivo ainda não é aceito. Use texto, código, PDF, Word, Excel, PowerPoint, RTF, OpenDocument, imagens ou arquivos comuns de áudio e vídeo.",
  "attachments.imageUnsupported":
    "O modelo atual não aceita imagens. Escolha um com suporte a imagens nos Ajustes.",
  "attachments.imageTooLarge": "Cada imagem deve ter até 10 MB.",
  "attachments.fileTooLarge": "Cada arquivo deve ter até 20 MB.",
  "attachments.invalid":
    "Anexo inválido. Confira nome, tipo e conteúdo. Arquivos de texto precisam ser UTF-8.",
  "attachments.readFailed": "Não foi possível ler este anexo. Selecione de novo.",
  "attachments.reading": "Lendo anexos…",
  "attachments.imageFailed": "A imagem não carregou",
  "attachments.previewReleased": "Prévia liberada; tente de novo para recarregar",
  "attachments.openFailed":
    "Não foi possível abrir este arquivo. Confira a cópia salva e o app padrão.",
  "attachments.pdfPreview.encrypted":
    "“{name}” foi enviado, mas está criptografado e o texto não pôde ser lido automaticamente.",
  "attachments.pdfPreview.scanned":
    "“{name}” foi enviado, mas o escaneamento não tem texto extraível. O Bot pode precisar de outras ferramentas.",
  "attachments.pdfPreview.too_large":
    "“{name}” foi enviado, mas é grande ou complexo demais para extrair o texto automaticamente.",
  "attachments.pdfPreview.timeout":
    "“{name}” foi enviado, mas ler o texto demorou demais. O Bot pode ler quando precisar.",
  "attachments.pdfPreview.unreadable":
    "“{name}” foi enviado, mas o texto não pôde ser lido automaticamente. O Bot pode tentar com ferramentas de arquivo.",
  "attachments.pdfPreview.context_full":
    "“{name}” foi enviado, mas o modelo não tem espaço para a prévia do texto. O Bot pode ler quando precisar.",
  "attachments.truncated": "O arquivo é longo demais. Só os primeiros {percent}% foram enviados.",
  "attachments.truncatedTiny":
    "O arquivo é muito longo. Só o começo (menos de 1%) foi enviado. O arquivo inteiro está salvo e o Bot pode ler quando precisar.",
  "errors.agentImageUnsupported":
    "{agent} não aceita imagens. Salve a imagem como arquivo e peça para ele ler o arquivo.",
  "errors.image_unsupported":
    "O modelo atual não suporta esta função de imagem. Escolha um que suporte o modo atual.",
  "errors.attachment_invalid":
    "Anexo inválido. Confira o tipo, a assinatura do arquivo e a codificação UTF-8.",
  "errors.scanned_pdf_unsupported":
    "Este PDF é escaneado. O modelo atual não consegue lê-lo. Escolha um com suporte a imagens.",
  "errors.attachment_conversion":
    "A conversão do anexo falhou ou demorou demais. Veja se está corrompido, criptografado ou complexo demais.",
  "errors.attachment_context_full":
    "Estes anexos são longos demais para o modelo atual receber de uma vez, então nada foi enviado. Envie menos arquivos por vez ou escolha um modelo com janela maior.",
  "errors.mention_unresolved":
    "Esta @menção não corresponde a exatamente um Bot do grupo. Escolha o Bot na lista do @ e envie de novo.",
  "chat.metadataError": "Não foi possível carregar os dados do Bot e do modelo. Tente de novo.",
  "chat.metadataWaiting": "Ainda carregando os dados do Bot e do modelo…",
  "chat.stopError": "Não foi possível parar a resposta. Aperte Parar de novo.",
  "chat.sendUncertain":
    "Não foi possível confirmar se a mensagem foi enviada. Veja o histórico antes de tentar de novo.",
  "chat.retryNeedsHistory": "Role para cima até a mensagem original antes de tentar de novo.",
  "chat.focus.missing": "Essa mensagem não foi encontrada. Pode ter sido apagada.",
  "chat.focus.failed": "Não foi possível localizar essa mensagem agora. Tente mais tarde.",
  "chat.focus.stepMissing": "Essa etapa não foi encontrada. A mensagem é mostrada no lugar.",
  "chat.jumpLatest": "Ir para o mais recente ({shortcut})",
  "chat.newMessages": "{count} mensagens novas",
  "chat.footnotes": "Notas de rodapé",
  "chat.openTopicReference": "Abrir este tópico da conversa",
  "chat.topicUnavailable": "Não é possível abrir este tópico; ele pode ter sido apagado.",
  "chat.footnoteBack": "Voltar à referência {reference}",
  "capabilities.builtinOverlap":
    "Algumas ferramentas desta conexão repetem as nativas “{capabilities}”. Os Bots usam as nativas; as repetidas não são oferecidas.",
  "setup.discard": "Descartar e sair",
  "setup.close": "Fechar ajustes e voltar à conversa",
  "setup.logsCanceled": "Exportação de logs cancelada",
  "setup.loading": "Carregando…",
  "setup.retry": "Tentar de novo",
  "setup.failed": "A operação falhou. Tente de novo.",
  "setup.disconnected": "O serviço em segundo plano está desconectado. Aguardando reconectar.",
  "setup.saved": "Salvo",
  "workspace.commandLogRetention": "Retenção de logs de comandos",
  "workspace.commandLogRetentionNote":
    "Por Bot. Depois de uma execução, remove os logs mais antigos que passarem do limite de idade ou tamanho. Logs de comandos ativos são mantidos; exclusões são auditadas.",
  "workspace.commandLogDays": "Dias para guardar (1–3650)",
  "workspace.commandLogMegabytes": "Limite de tamanho em MB (1–10000)",
  "workspace.inboxOpenChat": "Abrir conversa",
  "workspace.inboxSystem": "Item do sistema",
  "workspace.inboxNoConversation": "Sem conversa de origem",
  "workspace.inboxYours": "Seu afazer",
  "workspace.inboxAddedByYou": "Adicionado por você",
  "workspace.inboxJustNow": "agora mesmo",
  "workspace.inboxUntitled": "Tópico sem título",
  "workspace.inboxOldQuestion": "Talvez não seja mais necessário",
  "workspace.inboxDismissQuestion": "Não é mais necessário",
  "workspace.inboxDismissed": "Esta espera terminou",
  "workspace.nameRequired": "O nome não pode ficar vazio.",
  "workspace.archived": "Arquivado",
  "workspace.archivedBotsEmpty": "Nenhum Bot arquivado",
  "workspace.archivedCount": "{count} arquivados",
  "workspace.archivedBots": "Bots arquivados",
  "workspace.deletePermanently": "Apagar permanentemente",
  "workspace.dissolveArchived": "Desfazer grupo",
  "workspace.confirmPermanent":
    "Conversas, tarefas e arquivos serão apagados e não podem ser restaurados. Continuar? Pastas vinculadas e seus arquivos não são apagados.",
  "workspace.autoDeleteDays": "Apagado automaticamente em {days} dias",
  "workspace.deleteBotHasGroups":
    "Este Bot ainda faz parte de um grupo. Tire-o dos grupos ou desfaça-os antes de apagar permanentemente.",
  "workspace.restoreBot": "Restaurar Bot",
  "workspace.archiveBot": "Arquivar",
  "workspace.archivedBotsHint":
    "Conversas e anexos são mantidos. Restaure em até 30 dias; arquivos mais antigos são limpos automaticamente.",
  "topic.archive": "Arquivar",
  "topic.archiveHint": "Oculta este tópico; mantém conversas e anexos",
  "topic.active": "Tópicos",
  "topic.archived": "Arquivado",
  "topic.archivedHint":
    "Conversas e anexos são mantidos. Restaure um tópico para continuar conversando.",
  "topic.restore": "Restaurar e abrir",
  "topic.archiveBusy":
    "Este tópico tem trabalho ativo, aprovações ou comandos em segundo plano. Termine ou pare antes de arquivar.",
  "topic.archiveRoutine":
    "Tópicos de rotina são gerenciados em Agendamentos. Gerencie a rotina lá.",
  "topic.unavailable": "Este tópico está indisponível. Reabra a lista de tópicos.",
  "topic.deleteTitle": "Apagar este tópico permanentemente?",
  "topic.deleteBody":
    "As mensagens, anexos e histórico de execuções são removidos deste computador e não podem ser recuperados. O que o Bot lembra é mantido.",
  "topic.deleteNotArchived": "Arquive este tópico antes de apagá-lo permanentemente.",
  "topic.deleteBusy":
    "Este tópico tem trabalho ativo, aprovações ou comandos em segundo plano. Termine ou pare antes de apagar.",
  "topic.deleteRoutine": "Este tópico pertence a uma rotina. Gerencie a rotina em Agendamentos.",
  "topic.auditArchived": "Arquivou um tópico",
  "topic.auditRestored": "Restaurou um tópico",
  "topic.auditDeleted": "Apagou um tópico permanentemente",
  "workspace.recentActivity": "Atividade recente",
  "workspace.allActivity": "Toda a atividade de {name}",
  "workspace.memoryAuto": "Lembrar",
  "workspace.memoryAsk": "Perguntar antes",
  "workspace.panel.details": "Perfil",
  "workspace.panel.topics": "Tópicos",
  "workspace.panel.memory": "Habilidades",
  "workspace.panel.permissions": "Permissões",
  "workspace.panel.agent": "Agente",
  "workspace.dataTitle": "Para onde vão os dados",
  "workspace.dataNoModel": "Nenhum modelo selecionado",
  "workspace.modelUnavailable": "{model} (indisponível)",
  "workspace.dataLocal": "Tudo fica neste computador",
  "workspace.dataUnknown":
    "O endpoint do modelo atual não está confirmado; os dados podem ir para um serviço remoto",
  "workspace.modelLocationUnknown": "Local não confirmado",
  "workspace.dataCloud":
    "O texto da conversa vai para {provider}; os anexos originais ficam neste computador",
  "workspace.advanced": "Avançado",
  "workspace.topicSearch": "Buscar tópicos",
  "workspace.topicGroup.today": "Hoje",
  "workspace.topicGroup.week": "Esta semana",
  "workspace.topicGroup.earlier": "Mais antigos",
  "workspace.topicMessages": "{count} mensagens",
  "workspace.renameTopic": "Renomear “{title}”",
  "workspace.moreTopics": "Mais tópicos",
  "workspace.topicsNote":
    "Cada tópico é salvo separadamente. Um novo é criado quando você envia a primeira mensagem.",
  "workspace.localModel": "Local",
  "workspace.cloudModel": "Nuvem",
  "workspace.category.about_you": "Sobre você",
  "workspace.category.work": "Trabalho",
  "workspace.category.how_to": "Como trabalhar",
  "workspace.category.other": "Outro",
  "workspace.memoryCategory": "Categoria",
  "workspace.memoryPanelNote":
    "Memórias do usuário são compartilhadas por todos os Bots; as outras são deste Bot. Cada escopo guarda até 100 entradas ativas e 8.000 caracteres. Memórias de trabalho ou outras sem uso são arquivadas quando falta espaço; até 100 aparecem aqui.",
  "workspace.memoryNeedsOrganization":
    "Precisa organizar: memórias sem uso foram arquivadas e não entram mais sozinhas nas conversas. O texto foi mantido.",
  "workspace.memorySimilar":
    "Já existe uma memória parecida; nada foi adicionado. Edite a existente.",
  "workspace.memoryTotal": "{count} entradas · Até 100",
  "workspace.clearAll": "Limpar as memórias deste Bot",
  "workspace.userMemory": "Memória do usuário · compartilhada por todos os Bots",
  "workspace.memoryScope.user":
    "Memória do usuário · compartilhada por todos os Bots, inclusive em grupos",
  "workspace.memoryScope.bot": "Memória do Bot · usada só por este Bot",
  "workspace.memoryScope.group": "Memória do grupo · usada só por este grupo",
  "workspace.memoryScope.project":
    "Memória do projeto · compartilhada por todo Bot e grupo que trabalha nesta pasta",
  "workspace.memoryProposalConflict":
    "Esta memória mudou; a proposta não foi aplicada. Recuse a antiga e faça uma nova com a memória atual.",
  "workspace.memoryPendingElsewhere": "{name} tem {count} memórias esperando sua confirmação",
  "workspace.memoryPendingOpen": "Revisar na Caixa de entrada",
  "workspace.permissionsNote":
    "Os ajustes globais são o padrão. Siga-os ou escolha por campo. Valores próprios salvos valem sozinhos; limites do espaço de trabalho e do sistema continuam.",
  "workspace.panelGlobal": "Padrão global: {level}",
  "workspace.stricter": "Mais restrito aqui",
  "workspace.networkAll": "Ligado",
  "workspace.networkList": "Desligado",
  "workspace.grantsNote": "Depois de revogar, será perguntado de novo",
  "workspace.reauthDone": "Login feito de novo",
  "workspace.messageToday": "Hoje {time}",
  "workspace.inboxAction.list_dir": "{name} quer listar uma pasta",
  "workspace.inboxAction.read_ai_config": "{name} quer ler configurações de IA",
  "workspace.inboxAction.read_messages": "{name} quer ler mensagens",
  "workspace.inboxAction.send_out": "{name} quer enviar conteúdo",
  "workspace.inboxAction.agent_delegation": "{name} quer passar trabalho a um agente externo",
  "workspace.memoryMode": "Quando ele aprende algo novo",
  "workspace.inboxNote": "Pendências das conversas dos seus Bots, reunidas aqui",
  "workspace.inboxKinds": "Categoria",
  "workspace.inboxPending": "Para tratar",
  "workspace.inboxView": "Ver",
  "workspace.inboxAll": "Todos",
  "workspace.inboxConfirmation": "Precisa confirmar",
  "workspace.inboxActionRequired": "Precisa de ação",
  "workspace.inboxRoutines": "Rotinas",
  "workspace.inboxDone": "Tudo nesta categoria está resolvido",
  "workspace.inboxEmpty": "Tudo em dia",
  "workspace.inboxEmptyNote":
    "Quando um Bot precisar de aprovação, decisão ou login, aparece aqui.",
  "workspace.botUnknown": "Bot",
  "workspace.sourceDm": "Conversa privada",
  "workspace.sourceGroup": "Grupo",
  "workspace.sourceConversation": "Conversa",
  "workspace.inboxProvider": "{name} precisa que você faça login de novo",
  "workspace.backgroundTask": "Tarefa em segundo plano continua falhando",
  "workspace.backgroundTask.task.memory_extraction": "Extração de memória",
  "workspace.backgroundTask.task.memory_organization": "Organização de memória",
  "workspace.backgroundTask.task.routine_run": "Execuções de rotina",
  "workspace.backgroundTask.task.skill_runtime": "Preparação do runtime de habilidades",
  "workspace.backgroundTask.task.builtin_update": "Atualizações de funções nativas",
  "workspace.backgroundTask.reason": "Motivo: {code}",
  "workspace.backgroundTask.streak": "{count} vezes seguidas",
  "workspace.backgroundTask.since": "desde {time}",
  "workspace.backgroundTask.note":
    "Falhas assim costumam ir só para o log. Este cartão some quando voltar a funcionar.",
  "workspace.backgroundTask.memoryRetry": "A manutenção da memória tentará de novo sozinha.",
  "workspace.backgroundTask.memoryCheck": "Verifique os ajustes do modelo e as chaves.",
  "workspace.backgroundTask.action.routine_run":
    "Vincule de novo a pasta de trabalho ou abra as rotinas",
  "workspace.backgroundTask.action.skill_runtime": "Prepare o runtime de novo na habilidade",
  "workspace.backgroundTask.action.builtin_update": "Leia o log e tente de novo",
  "workspace.backgroundTaskModels": "Abrir modelos e chaves",
  "workspace.backgroundTaskDismiss": "Dispensar",
  "workspace.backgroundTaskDismissHint":
    "Oculta este cartão por enquanto; se a tarefa continuar falhando, você será avisado de novo.",
  "workspace.backgroundTaskRoutines": "Abrir rotinas",
  "workspace.memoryRejected": "Proposta de memória recusada",
  "workspace.provider": "Provedor",
  "workspace.state": "Status",
  "workspace.reauthNote": "O login expirou. Entre de novo em Modelos e chaves.",
  "workspace.actionUncertain":
    "O resultado não está confirmado. Veja o estado atual antes de tentar de novo.",
  "workspace.inboxAction.read_file": "{name} quer ler um arquivo",
  "workspace.inboxAction.write_file": "{name} quer editar um arquivo",
  "workspace.inboxAction.memory": "{name} quer mudar a memória",
  "workspace.inboxAction.run_command": "{name} quer executar um comando",
  "workspace.inboxAction.web": "{name} quer visitar um site",
  "workspace.inboxAction.computer": "{name} quer usar o computador",
  "workspace.inboxAction.connector": "{name} quer usar plugins",
  "workspace.inboxAction.apps": "{name} quer conectar um app",
  "workspace.globalPermissions": "Ajustes globais de permissão",
  "workspace.botFolder": "Pasta própria do Bot",
  "workspace.botFolderNote": "Arquivos temporários vão para cá",
  "workspace.noFolder": "Nenhuma pasta vinculada",
  "workspace.acpConnected": "Editor conectado · {name}",
  "workspace.acpDisconnect": "Desconectar",
  "workspace.acpDisconnecting": "Desconectando…",
  "workspace.acpDisconnectFailed": "Não foi possível desconectar o editor. Tente de novo.",
  "workspace.acpDisconnectUncertain":
    "Desconexão não confirmada. Veja o estado da conexão antes de tentar de novo.",
  "workspace.background": "Rodando em segundo plano",
  "workspace.backgroundNever": "Rodando em segundo plano · não impede a suspensão",
  "workspace.backgroundOnAc":
    "Rodando em segundo plano · mantém acordado perto das tarefas, na tomada",
  "workspace.backgroundAlways": "Rodando em segundo plano · mantém acordado perto das tarefas",
  "workspace.backgroundHint":
    "Rodando em segundo plano; mantém o computador acordado enquanto há tarefas",
  "workspace.brainUnavailable": "Serviço em segundo plano indisponível",
  "workspace.brainStarting":
    "O serviço em segundo plano ainda está iniciando (a primeira vez pode levar cerca de um minuto). Você pode ver o histórico; mensagens enviadas agora começam quando estiver pronto.",
  "workspace.connectApps": "Conexões",
  "workspace.connectHint": "Apps · MCP · habilidades · conhecimento",
  "workspace.describeJob": "Diga o que ele deve fazer",
  "workspace.describeHint":
    "Uma frase basta. Ele vai perguntar sobre nome, avatar e permissões na primeira conversa.",
  "workspace.keychainWait": "Se aparecer um aviso do chaveiro, escolha “Permitir sempre”.",
  "workspace.modelNote": "Gerencie os modelos disponíveis em Modelos e chaves",
  "workspace.title": "Conversas",
  "workspace.new": "Novo",
  "workspace.create": "Criar um Bot",
  "workspace.createNote": "Escolha uma função ou descreva o seu",
  "workspace.createStart": "Criar e começar a conversar",
  "workspace.group": "Criar um grupo",
  "workspace.groupNote": "Alguns Bots dividindo o trabalho",
  "workspace.newBot": "Novo Bot",
  "workspace.newGroup": "Novo grupo",
  "workspace.newImportNote": "Pré-visualizar antes de importar",
  "workspace.newSectionItem": "Novo grupo na barra lateral",
  "workspace.newSectionNote": "Organizar a barra lateral",
  "workspace.createSection": "Criar",
  "workspace.memberSearch": "Encontrar um Bot pelo nome…",
  "workspace.membersPicked": "Membros ({count} escolhidos)",
  "workspace.groupName": "Nome do grupo",
  "workspace.coordinator": "Coordenador",
  "workspace.members": "Escolha pelo menos 2 Bots",
  "workspace.addRecipient": "Adicionar outro…",
  "workspace.noBotNamed": "Nenhum Bot chamado “{name}”. Você pode criar um direto.",
  "workspace.existingGroups": "Grupos",
  "workspace.viewMemory": "Ver na memória",
  "workspace.noLoadedBotNamed":
    "Nenhum Bot carregado chamado “{name}”. Carregue mais ou crie um direto.",
  "workspace.groupHint":
    "Escolha pelo menos 2 Bots. O coordenador decide quem assume; Bots mencionados respondem direto.",
  "workspace.groupExample": "Por exemplo: Resumos de entrevistas com clientes",
  "workspace.createGroupCount": "Criar grupo ({count})",
  "workspace.jobExample":
    "Por exemplo: Revisar o feedback de clientes no Lark às 9h e separar as mensagens que preciso responder",
  "workspace.profile": "Perfil do Bot",
  "workspace.name": "Nome",
  "workspace.description": "O trabalho dele",
  "workspace.persona": "Personalidade",
};

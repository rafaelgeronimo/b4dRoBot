import type { TranslationKey } from "../zh.ts";

export const part09: Partial<Record<TranslationKey, string>> = {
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
  "facts.value.outside_sandbox_login":
    "Este programa precisa do seu login ou configuração (aws, gh, kubectl, ssh e afins) e não funciona isolado, então pede para rodar direto fora do isolamento",
  "facts.value.outside_sandbox":
    "O comando roda direto com suas permissões. Pode ler e escrever o que você acessa e usar a rede, sem isolamento de arquivos nem de rede.",
  "approval.directRunRemember": "Executar e lembrar",
  "approval.manageDirectRun": "Gerenciar permissões salvas de execução direta",
  "approval.directRunLegacy":
    "O b4dRoBot antigo deste computador pode lembrar sozinho esta permissão de execução direta. Atualize o b4dRoBot no computador para escolher se quer lembrar.",
  "approval.directRunRememberHint":
    "Depois que esta execução terminar, qualquer Bot em conversa direta poderá rodar comandos correspondentes que começam com “{program}” a partir de “{folder}” com permissões comuns, sem pedido separado para pular o isolamento. Comandos futuros podem usar outros argumentos e acessar arquivos fora da pasta e a rede. Remova esta permissão em Ajustes › Permissões › Avançado.",
  "facts.value.acp_editor_terminal_unisolated":
    "O comando roda direto no terminal do editor; o b4dRoBot não verifica o isolamento lá",
  "facts.value.editor_session_rememberable":
    "“Permitir nesta sessão” acaba quando o editor desconecta. Cada comando é conferido contra as pastas da sessão. Comandos só de leitura com o mesmo programa e opções podem usar outros arquivos, termos ou valores. Mudar de pasta pode escolher outra dentro da sessão. Comandos que mudam arquivos precisam dos mesmos argumentos.",
  "facts.value.outside_delete": "Apaga arquivos fora das pastas de trabalho",
  "facts.value.protected_command_path":
    "Referencia dados protegidos fora das pastas graváveis desta execução",
  "facts.value.outside_workplace_write":
    "Escreve fora das pastas de trabalho: permitido só nesta chamada, só os caminhos listados acima; pergunta de novo na próxima",
  "approval.outsideWriteFolderHint":
    "Use o seletor do sistema para adicionar uma pasta gravável a este tópico. Adicionar invalida este pedido para o Bot tentar de novo. Você também pode adicionar pastas pelo menu de pasta do tópico.",
  "approval.addWritableFolder": "Adicionar esta pasta como gravável",
  "facts.value.outside_permissions": "Muda permissões de arquivos fora das pastas de trabalho",
  "facts.value.remove_workplace_root": "Apaga uma pasta de trabalho inteira",
  "facts.value.system_settings": "Pode mudar ajustes do sistema",
  "facts.value.force_push": "Faz force push no histórico do Git",
  "facts.value.hard_remote_reset": "Descarta mudanças locais e reinicia o histórico do Git",
  "facts.value.shutdown": "Desliga ou reinicia o computador",
  "facts.value.kill_init": "Encerra um processo crítico do sistema",
  "facts.value.killall_without_target": "Encerra vários processos",
  "facts.value.download_and_execute": "Baixa e executa código externo",
  "facts.value.readableConversations": "Conversas e grupos acessíveis a este Bot",
  "facts.value.scriptByContent": "Um script verificado pelo conteúdo (pergunta de novo se mudar)",
  "facts.value.currentChatHistory":
    "Tópicos antigos nas conversas privadas deste Bot ou no grupo atual",
  "facts.value.unknownWarning": "O impacto não pode ser totalmente determinado; revise com cuidado",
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
  "isolation.warning": "Comandos rodam sem isolamento no dispositivo de execução.",
  "isolation.deviceBlocked":
    "Comandos que precisam de proteção ficam bloqueados em {name} até ela funcionar lá.",
  "isolation.deviceInstall": "Peça a um administrador para instalar {dependency} em {name}.",
  "isolation.reason.windows_unisolated":
    "Comandos no Windows rodam com suas permissões. Comandos só de leitura suportados rodam direto quando permitido. Os demais exigem confirmação, a menos que você ligue a aprovação automática na conversa e aceite rodar sem proteção do sistema.",
  "isolation.warning.device": "O isolamento de comandos está indisponível neste dispositivo.",
  "isolation.warning.device.blocked":
    "O isolamento de comandos está indisponível neste dispositivo. Comandos comuns que precisam dele são bloqueados.",
  "isolation.reason.windows_unisolated_consented":
    "O Windows não tem isolamento de comandos. Comandos só de leitura suportados rodam quando permitido. Você consentiu a execução sem isolamento, então comandos comuns rodam em conversas com YOLO ligado. Comandos perigosos e os que o RoBot não entende ainda perguntam.",
  "isolation.reason.acp_editor_terminal_unisolated":
    "O comando roda direto no terminal do editor; o b4dRoBot não verifica o isolamento lá.",
  "isolation.reason.platform_unsupported": "Este sistema não suporta isolamento de comandos.",
  "isolation.reason.sandbox_dependencies_or_runtime_unavailable":
    "Os componentes de isolamento estão faltando ou não iniciaram.",
  "isolation.reason.linux_bubblewrap_missing":
    "O b4dRoBot precisa do bubblewrap para limitar quais arquivos os comandos acessam.",
  "isolation.reason.linux_socat_missing":
    "O b4dRoBot precisa do socat para encaminhar o tráfego dos comandos conforme os ajustes de rede.",
  "isolation.reason.linux_userns_disabled":
    "Este computador desativou um recurso do sistema necessário para proteger comandos. Rode o b4dRoBot num computador que o suporte.",
  "isolation.reason.linux_ripgrep_unavailable":
    "O b4dRoBot não achou um componente incluído necessário para rodar comandos. Reinstale e reabra.",
  "isolation.reason.linux_sandbox_host_unavailable":
    "Um componente de proteção de comandos não iniciou. Reinstale e reabra o b4dRoBot.",
  "isolation.reason.linux_userns_limit_zero":
    "Este computador desativou um recurso do sistema necessário para proteger comandos. Rode o b4dRoBot num computador que o suporte.",
  "isolation.reason.linux_seccomp_helper_unavailable":
    "O b4dRoBot não iniciou um componente que limita o que os comandos fazem. Reinstale e reabra.",
  "isolation.reason.linux_userns_restricted":
    "O sistema não conseguiu configurar a proteção necessária. Peça a um administrador para verificar o AppArmor no computador afetado.",
  "isolation.reason.isolation_check_unfinished":
    "A autoverificação do isolamento não terminou (computador ocupado); é verificada de novo quando um comando rodar.",
  "isolation.available": "Ativada",
  "isolation.unavailable": "Indisponível",
  "workplaces.unavailable": "Indisponível",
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
  "tool.website.global": "Padrão global",
  "tool.group.separator": ",",
  "tool.status.pending": "Aguardando aprovação",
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
  "recovery.title": "Revisar estado de recuperação",
  "recovery.help":
    "Revise os resultados existentes antes de continuar o trabalho. Continuar confere modelo, permissões, pasta e orçamento atuais. Não repete o pedido original nem restaura arquivos sozinho. Um resultado de ferramenta ausente não prova que a operação não rodou; confira os efeitos antes.",
  "recovery.readFailed": "Estado de recuperação indisponível. Atualize para verificar.",
  "recovery.run": "Execução original",
  "recovery.task": "Subtarefa de grupo",
  "recovery.session": "Registro da sessão",
  "recovery.entries":
    "O ramo atual da sessão tem {count} entradas, inclusive o histórico compactado.",
  "recovery.checkpoint":
    "Último checkpoint de contexto: {time} (cerca de {tokens} tokens antes da compactação)",
  "recovery.noCheckpoint":
    "Nenhum checkpoint de contexto ainda; continuar usa o registro existente.",
  "recovery.filesRetained":
    "Um checkpoint de arquivos foi guardado. Veja a disponibilidade em Alterações. Continuar não restaura arquivos.",
  "recovery.filesUnavailable":
    "Sem recibo de checkpoint de arquivos nesta execução. Checkpoints de contexto não restauram arquivos.",
  "recovery.openFiles": "Revisar arquivos do turno e histórico",
  "recovery.refresh": "Atualizar estado",
  "recovery.run.queued": "Na fila",
  "recovery.run.running": "Executando",
  "recovery.run.waiting": "Aguardando aprovação",
  "recovery.run.done": "Terminado",
  "recovery.run.error": "Falhou",
  "recovery.run.aborted": "Interrompido",
  "recovery.session.available": "Legível",
  "recovery.session.missing": "Sem registro de sessão",
  "recovery.session.unavailable": "Não dá para ler com segurança; estado desconhecido",
  "recovery.session.busy": "Em uso; inspeção adiada",
  "recovery.continuation.ready": "Continue com o modelo atual ou escolha outro.",
  "recovery.continuation.busy":
    "Esta conversa ainda está rodando ou finalizando. Atualize quando terminar.",
  "recovery.continuation.newer_run":
    "Há uma execução posterior. Revise a última que falhou ou foi interrompida.",
  "recovery.continuation.unavailable":
    "Não dá para continuar aqui. Confira tópico, participação, subtarefas e registro.",
  "recovery.continuation.already_requested":
    "A continuação já foi pedida. Confirmar de novo confere o pedido original sem disparar outra execução.",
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
  "externalImage.title": "Imagem externa",
  "externalImage.from": "De {domain}",
  "externalImage.load": "Clique para carregar",
  "externalImage.denied": "O acesso a sites está desativado",
  "externalImage.network": "Falha ao carregar (rede indisponível)",
  "externalImage.not_image": "Não é uma imagem",
  "externalImage.too_large": "Imagem grande demais",
  "externalImage.unsupported": "Carregar imagens não é suportado neste host",
  "externalImage.cancelled": "Carregamento cancelado",
  "externalImage.audit": "Carregou uma imagem externa · {domain}",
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
};

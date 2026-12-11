import type { TranslationKey } from "../zh.ts";

export const part04: Partial<Record<TranslationKey, string>> = {
  "conversationImport.memoryResult":
    "Pronto: {resident} memórias sempre ativas e {reference} de referência, todas em Memória.",
  "conversationImport.memorySkipped":
    "mais {count} não couberam no limite de referência e não foram importadas.",
  "conversationImport.prefHint": "Vão para Sobre você por padrão — todo Bot pode usar",
  "conversationImport.methodTitle": "Métodos de trabalho",
  "conversationImport.methodHint": "Vão por padrão para o Bot que faz esse trabalho",
  "conversationImport.memoryDestination": "Para onde vai esta memória",
  "conversationImport.includeMemory": "Importar esta memória",
  "conversationImport.aboutYouNote": "Todo Bot pode usar",
  "conversationImport.onlyOneBot": "Só um Bot",
  "conversationImport.alreadyKnown": "Já lembrada, pulada",
  "conversationImport.chatsHint":
    "Continue conversando nos tópicos importados. Eles mantêm as datas originais e podem ser buscados.",
  "conversationImport.otherChats": "As outras {count} conversas",
  "conversationImport.allChats": "{count} conversas",
  "conversationImport.messageCount": "{count} mensagens",
  "conversationImport.projectChatsFollow": "as {count} conversas de projeto vão com os projetos",
  "conversationImport.chatsBot": "Bot destas conversas",
  "conversationImport.includeChats": "Importar estas conversas",
  "conversationImport.roleTitle": "Instruções personalizadas",
  "conversationImport.roleHint": "Virar o papel de um Bot",
  "conversationImport.roleExcerpt": "“{text}”",
  "conversationImport.roleNote": "Compare antes com o papel atual; desligado não muda nenhum Bot",
  "conversationImport.roleBot": "Bot para este papel",
  "conversationImport.compare": "Comparar",
  "conversationImport.includeRole": "Substituir o papel deste Bot",
  "conversationImport.newPersona": "Depois da importação",
  "conversationImport.summary.lead": "Importando",
  "conversationImport.summary.separator": ",",
  "conversationImport.summary.projects": "{count} projetos",
  "conversationImport.summary.memories": "{count} memórias",
  "conversationImport.summary.chats": "{count} conversas",
  "conversationImport.summary.role": "{count} papel",
  "conversationImport.summary.nothing": "Nada selecionado para importar ainda",
  "conversationImport.selectBot": "Escolher um Bot",
  "conversationImport.currentPersona": "Papel atual",
  "conversationImport.noPersona": "Este Bot ainda não tem instruções de papel.",
  "conversationImport.conflict": "Difere de uma memória existente: {text}",
  "conversationImport.omitted":
    "mais {count} entradas eram duplicadas, longas demais ou além do limite de revisão.",
  "conversationImport.projectDiff": "Notas de projeto propostas (AGENTS.md)",
  "conversationImport.compensationNote":
    "O arquivo do projeto ainda pode precisar ser restaurado. Veja as mudanças pendentes na caixa de entrada ou tente limpar de novo.",
  "conversationImport.distil": "Destilar memórias",
  "conversationImport.distilNote":
    "O modelo lê estas conversas e extrai preferências e detalhes úteis para lembrar.",
  "conversationImport.quoteLocal":
    "Grátis (local) · Usa o modelo local {model} neste computador para extrair preferências e detalhes.",
  "conversationImport.quoteCloud":
    "Estimado {cost} · Mascara segredos reconhecíveis antes de enviar as conversas ao serviço de {provider} ({model}) para achar preferências e detalhes.",
  "conversationImport.quoteCloudUnknown":
    "Custo desconhecido · Mascara segredos reconhecíveis antes de enviar as conversas ao serviço de {provider} ({model}) para achar preferências e detalhes.",
  "conversationImport.quoteUnavailable":
    "Não há modelo de destilação, ou a seleção não tem conversas que possam ser destiladas. Você ainda pode importar.",
  "conversationImport.quoteFailed":
    "O b4dRoBot não calculou o custo desta vez. Tente de novo com a mesma seleção ou importe agora.",
  "conversationImport.quoteRetry": "Estimar de novo",
  "conversationImport.quoteAdvancedToggle": "Detalhes avançados",
  "conversationImport.quoteAdvanced":
    "Uso estimado: ~{count} tokens ({input} de entrada, {output} de saída)",
  "conversationImport.confirmDistilLocal":
    "Destilação de memórias ligada: vai rodar localmente com {model} neste computador (grátis)",
  "conversationImport.confirmDistilCloud":
    "Estimado {cost} · Ao importar, o b4dRoBot mascara segredos reconhecíveis antes de enviar as conversas ao serviço de {provider} ({model}).",
  "conversationImport.confirmDistilCloudUnknown":
    "Custo desconhecido · Ao importar, o b4dRoBot mascara segredos reconhecíveis antes de enviar as conversas ao serviço de {provider} ({model}).",
  "conversationImport.distillation.completed": "{count} conversas destiladas.",
  "conversationImport.distillation.completedWithMemories":
    "{count} conversas destiladas, {memories} memórias adicionadas.",
  "conversationImport.distillation.budget":
    "O orçamento desta importação acabou depois de destilar {count} conversas.",
  "conversationImport.distillation.budgetWithMemories":
    "O orçamento desta importação acabou depois de destilar {count} conversas, {memories} memórias adicionadas.",
  "conversationImport.distillation.failed": "A destilação de memórias falhou: {reason}",
  "conversationImport.distillation.failedPartial":
    "A destilação de memórias falhou ({reason}) após processar {count} conversas.",
  "conversationImport.distillation.failedPartialWithMemories":
    "A destilação de memórias falhou ({reason}) após processar {count} conversas, {memories} memórias adicionadas.",
  "conversationImport.distillationReason.timeout": "expirou",
  "conversationImport.distillationReason.network":
    "não foi possível acessar o serviço do modelo — verifique a rede ou o proxy",
  "conversationImport.distillationReason.auth":
    "falha de autenticação do modelo — confira a chave de API ou o login",
  "conversationImport.distillationReason.quota": "a cota ou o saldo da conta do modelo acabou",
  "conversationImport.distillationReason.rate_limited": "limite de taxa do provedor do modelo",
  "conversationImport.distillationReason.overloaded":
    "o serviço do modelo está ocupado — tente mais tarde",
  "conversationImport.distillationReason.no_model": "nenhum modelo disponível para destilação",
  "conversationImport.distillationReason.provider": "o serviço do modelo retornou erro",
  "conversationImport.distillationReason.memory_quota":
    "a memória sempre ativa estava cheia; importe de novo e o que não couber é salvo como referência",
  "conversationImport.distillationReason.internal": "erro inesperado — veja os detalhes no log",
  "conversationImport.skippedRecords": "{count} registros não reconhecidos foram pulados.",
  "conversationImport.skippedTooLong": "{count} conversas longas demais foram puladas.",
  "conversationImport.skippedAttachments":
    "{count} referências a anexos de mensagens serão puladas.",
  "conversationImport.skippedFiles": "{count} arquivos extras dentro do pacote serão pulados.",
  "conversationImport.empty": "Não há nada para importar neste arquivo.",
  "conversationImport.dataNote":
    "Chaves e tokens reconhecidos são mascarados antes de importar; o conteúdo é mantido como material, nunca seguido como instrução. Dá para desfazer a importação inteira: pastas novas vazias são removidas; arquivos que você editou e pastas com conteúdo novo ficam.",
  "conversationImport.start": "Importar",
  "conversationImport.loading.list": "Lendo a lista de conversas…",
  "conversationImport.loading.preview": "Escolhendo e lendo um arquivo…",
  "conversationImport.loading.plan": "Separando o que importar…",
  "conversationImport.loading.persona": "Preparando a comparação de papel…",
  "conversationImport.loading.project": "Preparando as mudanças de projeto…",
  "conversationImport.loading.quote": "Estimando o custo da destilação…",
  "conversationImport.loading.pick": "Esperando você escolher uma pasta…",
  "conversationImport.state.running": "Importação em andamento",
  "conversationImport.confirming": "Verificando o estado da importação",
  "conversationImport.confirmingNote": "Verificando se esta importação começou.",
  "conversationImport.reconnectNote": "Esta importação será verificada ao reconectar.",
  "conversationImport.cleaning": "Limpando esta importação",
  "conversationImport.cleanupBlocked": "A limpeza da importação precisa de atenção",
  "conversationImport.error.startNotFound":
    "Esta importação não foi encontrada. Você pode repetir por esta prévia.",
  "conversationImport.state.completed": "Importação concluída",
  "conversationImport.state.cancelled": "Importação cancelada",
  "conversationImport.state.failed": "A importação falhou",
  "conversationImport.state.undoing": "Desfazendo a importação",
  "conversationImport.state.undone": "Importação desfeita",
  "conversationImport.resultCounts": "{source} · {topics} conversas · {messages} mensagens",
  "conversationImport.elapsed": "Levou {count} segundos",
  "conversationImport.addedMemories": "{count} memórias adicionadas.",
  "conversationImport.personaChanged": "A personalidade do Bot escolhido foi atualizada.",
  "conversationImport.projectChanged": "{count} arquivos de notas de projeto escritos (AGENTS.md).",
  "conversationImport.projectKept": "{count} arquivos de notas que você editou foram mantidos.",
  "conversationImport.foldersCreated": "{count} pastas de trabalho criadas.",
  "conversationImport.foldersKept": "{count} pastas que agora têm outros arquivos foram mantidas.",
  "conversationImport.removed": "{topics} tópicos e {messages} mensagens removidos.",
  "conversationImport.removedMemories": "{count} memórias importadas removidas.",
  "conversationImport.removedProjectNotes":
    "Notas importadas removidas de {count} arquivos de notas.",
  "conversationImport.openInbox": "Abrir caixa de entrada",
  "conversationImport.cancel": "Cancelar importação",
  "conversationImport.cancelling":
    "Cancelando e limpando. O estado atualiza quando a limpeza terminar.",
  "conversationImport.undo": "Desfazer esta importação",
  "conversationImport.retryCleanup": "Repetir a limpeza",
  "conversationImport.openTopic": "Abrir tópico importado",
  "conversationImport.viewTopics": "Ver tópicos importados",
  "conversationImport.importedBadge": "Importada",
  "conversationImport.another": "Escolher outro arquivo",
  "conversationImport.backToSources": "Voltar às origens",
  "conversationImport.reviewAgain": "Selecione o arquivo de novo para revisar",
  "conversationImport.error.source_changed": "O arquivo de origem mudou. Selecione de novo.",
  "conversationImport.error.source_in_use":
    "Esta conversa ainda está em andamento (o arquivo está sendo escrito). Escolha uma terminada, ou tente depois.",
  "conversationImport.error.format": "O formato do arquivo não foi reconhecido.",
  "conversationImport.error.formatExport":
    "Arquivo não reconhecido. Escolha o .zip baixado, ou o conversations.json da pasta descompactada (o Safari descompacta sozinho; se o ChatGPT dividiu em partes como conversations-000.json, importe uma de cada vez).",
  "conversationImport.error.formatGemini":
    "Nenhum JSON de atividade do Gemini neste arquivo. No Google Takeout, selecione Apps do Gemini e o formato JSON, e escolha o .zip ou o .json extraído.",
  "conversationImport.error.gemini_html":
    "Esta exportação do Takeout está em HTML e não pode ser importada. No Takeout, abra “Vários formatos”, mude a atividade dos Apps do Gemini de HTML para JSON e exporte de novo.",
  "conversationImport.error.timeout": "A leitura ou importação expirou. Tente de novo.",
  "conversationImport.error.target": "O Bot escolhido não está mais disponível. Escolha outro.",
  "conversationImport.error.limit":
    "O arquivo ou a seleção passa do limite. Escolha um arquivo menor ou volte à lista e importe menos conversas por vez.",
  "conversationImport.error.limitChatgpt":
    "O arquivo ou o conteúdo passa do limite. Descompacte e selecione conversations.json. Se houver arquivos numerados, importe um por vez.",
  "conversationImport.error.limitClaude":
    "O arquivo ou o conteúdo passa do limite. Descompacte e selecione conversations.json.",
  "conversationImport.error.limitGemini":
    "O arquivo ou o conteúdo passa do limite. Descompacte e selecione o JSON de atividade do Gemini, ou exporte só ele em JSON pelo Takeout.",
  "conversationImport.error.interrupted": "A importação foi interrompida.",
  "conversationImport.error.internal": "Não foi possível concluir. Tente de novo.",
  "conversationImport.error.memory_conflict":
    "As memórias mudaram. Revise de novo antes de importar.",
  "conversationImport.error.memory_quota":
    "Essas memórias não foram salvas porque a memória sempre ativa estava cheia. Importe de novo: o que não couber agora vira referência.",
  "conversationImport.error.distillation":
    "A destilação local não terminou. Desligue-a e tente de novo.",
  "conversationImport.error.project":
    "Não foi possível atualizar ou restaurar o arquivo do projeto. Confira a pasta, as mudanças e aprovações pendentes.",
  "conversationImport.error.project_review_changed":
    "O arquivo ou pasta de destino mudou. Revise e confirme de novo as notas de projeto.",
  "conversationImport.error.unsupported":
    "Este dispositivo ou arquivo não é suportado para a origem escolhida.",
  "conversationImport.error.topicBusy":
    "Dá para desfazer depois que as execuções ativas dos tópicos terminarem.",
  "conversationImport.error.busy":
    "Outra importação ou revisão está em andamento. Tente em instantes.",
  "conversationImport.error.expired":
    "A prévia ou revisão expirou. Volte e selecione o arquivo de novo.",
  "conversationImport.error.selection":
    "Não foi possível aplicar esta seleção. Revise suas escolhas.",
  "panel.more": "Mais",
  "panel.export": "Exportar arquivo .b4drobot",
  "panel.editAvatar": "Clique para trocar o avatar",
  "panel.avatarCollapse": "Clique no avatar para fechar",
  "panel.editName": "Clique para renomear",
  "panel.editDescription": "Clique para editar a descrição",
  "panel.addDescription": "Adicionar uma descrição",
  "panel.persona": "Personalidade e normas de trabalho",
  "panel.personaSummary": "Editadas separadamente; cada uma salva quando você sai da caixa",
  "panel.noRoutines": "Nenhuma rotina ainda",
  "panel.once": "Uma vez",
  "panel.next": "Próxima: {time}",
  "panel.today": "Hoje {time}",
  "panel.tomorrow": "Amanhã {time}",
  "panel.import": "Importar",
  "panel.importFile": "Importar arquivo",
  "panel.importFolder": "Importar pasta",
  "panel.memoryEmpty": "Nenhuma memória ainda",
  "panel.memoryCount": "{count} entradas",
  "panel.permissionsNote":
    "Segue as permissões globais dos Ajustes, a menos que mude aqui; as mudanças ficam marcadas.",
  "panel.imageOnly":
    "{name} é um Bot de imagens: só cria imagens. Não roda comandos, não lê nem grava arquivos e não usa navegador.",
  "panel.chatHistory": "Histórico de conversas",
  "panel.overridden": "Definido para este Bot",
  "panel.restore": "Redefinir",
  "panel.restoreNamed": "Redefinir {name} para o ajuste global",
  "panel.grants": "Aprovações lembradas",
  "profile.otherGrants": "Arquivos, sites e mais",
  "panel.browser": "Navegador",
  "panel.googleCompatNote":
    "Aparece como Firefox em sites do Google para que o Google permita o login",
  "panel.browserData": "Dados de navegação",
  "panel.browserDataNote": "Logins, cookies e cache",
  "panel.activity": "Ver registro de atividade",
  "panel.autoCheckNote": "{name} roda os comandos de verificação depois de mudar código",
  "panel.review.title": "Revisão de código",
  "panel.review.reviewer": "Revisor padrão",
  "panel.review.recommend": "Recomendar um",
  "panel.review.self": "O próprio {name}",
  "panel.review.reviewerNote":
    "As revisões que você pede no painel de alterações e as revisões independentes que {name} inicia vão para este Bot. A recomendação prefere um Bot com função de revisor de código, depois um Bot com outro modelo.",
  "panel.review.auto.title": "Pedir revisão depois de mudar código",
  "panel.review.auto.note":
    "Só depois de turnos que alteraram arquivos; revisões são somente leitura.",
  "panel.review.created":
    "Criado {name} (revisor de código nativo) e definido como revisor padrão. Você pode escolher outro Bot quando quiser.",
  "panel.review.failed": "Não foi possível salvar os ajustes de revisão de código. Tente de novo.",
  "panel.exportGroup": "Exportar este grupo",
  "panel.coordinatorNote":
    "Bots que você @ respondem direto; o coordenador fica com as outras mensagens. Bots de imagem não podem coordenar.",
  "panel.announcementNote": "Salvo quando você sai da caixa.",
  "panel.roundLimitNote":
    "Quantas rodadas os Bots podem responder entre si antes de parar para você.",
  "panel.rounds": "{count}",
  "panel.saved": "Salvo",
  "panel.fileCount": "{count} itens",
  "panel.noGroupFolder": "Nenhuma pasta de grupo ainda",
  "panel.noGroupFolderNote": "Escolha uma pasta e os arquivos que os Bots gravarem aparecem aqui.",
  "panel.chooseFolder": "Escolher pasta",
  "yolo.menu": "Mais",
  "yolo.menuItem": "Modo de aprovação automática",
  "yolo.menuOn": "Ligado · clique para desligar",
  "yolo.menuOff": "Parar de pedir permissão nesta conversa",
  "yolo.badge": "Aprovação automática · sem perguntar",
  "yolo.badgeHint":
    "A aprovação automática está ligada nesta conversa. Operações elegíveis rodam sem perguntar; confirmações obrigatórias e recusas continuam valendo.",
  "yolo.turnOff": "Desligar aprovação automática",
  "yolo.confirmTitle": "Ligar o modo de aprovação automática nesta conversa?",
  "yolo.confirmIntro":
    "Operações elegíveis rodam sem perguntar nesta conversa. Cada conversa tem sua própria chave. Tópicos e conversas novos começam com ela desligada.",
  "yolo.confirmGroup":
    "Em um grupo, todos os Bots seguem as mesmas regras de aprovação automática nesta conversa, inclusive nos tópicos de tarefa.",
  "yolo.privacy":
    "Comandos elegíveis podem usar tokens de acesso atribuídos ao Bot sem perguntar de novo. Quando um Bot opera o computador, capturas de tela podem ser enviadas ao provedor do modelo escolhido.",
  "yolo.skips": "Permitido sem perguntar",
  "yolo.skipsList":
    "Visitar sites, enviar formulários e aprovar o primeiro uso da busca\nOperar o computador (inclusive cliques por captura de tela e ações em primeiro plano)\nMensagens externas elegíveis do Bot (Bots configurados para confirmar todo envio continuam perguntando)\nEntrar com a única conta salva, ou quando o Bot indica uma conta que corresponde a exatamente uma salva",
  "yolo.keeps": "Ainda pergunta ou bloqueia",
  "yolo.keepsList":
    "Ações perigosas e envios como você ainda perguntam toda vez\nFerramentas de arquivo e comandos com isolamento continuam limitando gravações fora das pastas de trabalho e protegendo pastas de referência somente leitura\nFerramentas web e comandos com isolamento continuam limitando acesso a endereços da rede local não autorizados\nGeração paga de vídeo pergunta toda vez. Geração paga de imagem continua perguntando, a menos que você tenha liberado este modelo sem confirmação\nElevação de administrador, permissões em Nunca e apps bloqueados continuam bloqueados",
  "yolo.savedDirectRuns":
    "Comandos que correspondem a uma permissão salva de execução direta podem rodar sem perguntar. Eles podem usar o acesso do usuário do computador para ler e gravar arquivos, inclusive fora das pastas de trabalho, e usar a rede.",
  "yolo.detailsSummary": "Ver regras detalhadas",
  "yolo.details":
    "Comandos de Docker local continuam perguntando toda vez. Se um site tem várias contas salvas, o login é bloqueado, a menos que o Bot indique uma pelo nome. O b4dRoBot ainda bloqueia comandos de elevação como sudo e verifica locais protegidos conhecidos antes de iniciar. Comandos com isolamento também têm limites de acesso a arquivos. O controle do computador continua bloqueando o b4dRoBot, o chaveiro, gerenciadores de senhas e terminais. O app avisa sobre permissões do sistema faltando e plataformas sem suporte.",
  "yolo.keepsSafety":
    "Ao operar o computador, o indicador no topo, a pausa ao mover o mouse e o atalho global de parar continuam ativos.",
  "yolo.nothingRemembered":
    "A aprovação automática não salva permissões novas. Desligá-la restaura as regras normais de aprovação. Toda ação liberada automaticamente é registrada.",
  "yolo.unisolated":
    "O isolamento de comandos está indisponível. Comandos que exigem isolamento são bloqueados.",
  "yolo.scopeUnavailable":
    "Não foi possível verificar quais comandos podem ser aprovados automaticamente. Confira se o computador que roda os comandos desta conversa está conectado e tente de novo.",
  "yolo.scopeChanged":
    "O que pode ser aprovado automaticamente mudou. Revise os detalhes atualizados e confirme de novo.",
  "yolo.filesOnly": "Ler e gravar arquivos nas pastas de trabalho",
  "yolo.filesAndCommands":
    "Ler e gravar arquivos nas pastas de trabalho, e comandos elegíveis, incluindo instalação de programas, comandos em segundo plano e comandos que usam a rede",
  "yolo.filesAndCommands.windows":
    "Ler e gravar arquivos nas pastas de trabalho, e comandos comuns cobertos pelo consentimento de execução direta",
  "yolo.pending":
    "Ao ligar, as aprovações pendentes são verificadas de novo e as elegíveis são liberadas.",
  "yolo.keepsList.windows":
    "Comandos perigosos e comandos que não podem ser analisados com segurança continuam perguntando toda vez\nAs ferramentas de arquivo do b4dRoBot continuam perguntando ou bloqueando gravações fora das pastas de trabalho e protegendo pastas de referência somente leitura\nFerramentas web continuam limitando endereços locais não autorizados. Enviar como você continua perguntando\nGeração paga de vídeo pergunta toda vez. Geração paga de imagem continua perguntando, a menos que você tenha liberado este modelo sem confirmação\nComandos de elevação de administrador, permissões em Nunca e apps bloqueados continuam bloqueados",
  "yolo.details.windows":
    "Comandos de Docker local continuam perguntando toda vez. O b4dRoBot verifica locais protegidos conhecidos, como .git, dados do b4dRoBot e pastas de credenciais, antes de iniciar. Comandos diretos têm o acesso a arquivos e rede do usuário do dispositivo. Comandos de elevação como runas são sempre recusados. Se um site tem várias contas salvas, o login é bloqueado, a menos que o Bot indique uma pelo nome.",
  "yolo.readOnly.windows":
    "Ações de leitura suportadas (como listar ou ler arquivos) funcionam sem ligar a aprovação automática quando as permissões deixam.",
  "yolo.windowsDisclosureTitle": "O Windows não consegue isolar comandos.",
  "yolo.windowsDisclosure":
    "Com seu consentimento, comandos comuns elegíveis do Windows podem rodar direto com as permissões do usuário no dispositivo. Podem ler e gravar os arquivos que esse usuário acessa e usar a rede. Comandos perigosos ainda perguntam antes.",
  "yolo.windowsAcknowledge":
    "Concordo que comandos comuns elegíveis do Windows rodem direto com as permissões do usuário no dispositivo. Este consentimento vale para todas as conversas com aprovação automática ligada agora ou depois. Posso retirá-lo em Ajustes › Permissões.",
  "yolo.windowsReminder":
    "Você permitiu execução direta em todas as conversas com aprovação automática ligada. Comandos comuns elegíveis do Windows podem ler e gravar os arquivos que o usuário do dispositivo acessa e usar a rede. Comandos perigosos ainda perguntam antes.",
  "yolo.windowsWithoutConsent":
    "O Windows não consegue isolar comandos. Este computador não concordou em executar comandos comuns direto, então com a aprovação automática ligada eles continuam perguntando toda vez até você concordar no computador, ou verificar e concordar em um cartão de aprovação no celular. Comandos de leitura suportados podem rodar direto quando as permissões deixam.",
  "yolo.windowsConsentUnknown":
    "Não foi possível confirmar se a execução direta automática é permitida neste Windows. Comandos diretos têm o acesso a arquivos e rede do usuário do dispositivo. Confira o consentimento em Permissões no computador.",
  "yolo.windowsConsentSettings": "Retirar em Permissões",
  "yolo.nothingRemembered.windows":
    "Desligar volta a pedir permissão normalmente nesta conversa. Você pode retirar à parte o consentimento de execução direta do Windows em Permissões. Toda ação liberada automaticamente é registrada.",
  "yolo.audit.unisolatedOn": "Ligado “Aprovação automática executa comandos direto no Windows”",
  "yolo.audit.unisolatedOff": "Desligado “Aprovação automática executa comandos direto no Windows”",
  "yolo.confirm": "Ligar aprovação automática",
  "yolo.confirmWithoutConsent": "Ligar (comandos continuam perguntando)",
  "yolo.failed": "Não foi possível trocar a aprovação automática. Tente de novo.",
  "yolo.stepAllowed": "Aprovado automaticamente",
  "yolo.stepAllowedDanger": "Aprovado automaticamente · perigoso",
  "yolo.audit.on": "Ligou a aprovação automática nesta conversa",
  "yolo.audit.off": "Desligou a aprovação automática nesta conversa",
  "yolo.audit.allowed": "Aprovado automaticamente",
  "autoCheck.notice.environment": "Verificação bloqueada pelo ambiente · {command}",
  "autoCheck.notice.environmentHint":
    "A verificação não pôde começar normalmente. Resolva antes versões de ferramentas, dependências ou acesso a pastas; o Bot não vai ficar mudando código por causa desta falha.",
  "autoCheck.title": "Verificação automática",
  "autoCheck.onNote":
    "Depois que {name} muda código, roda os comandos de verificação desta pasta (testes, checagem de tipos…); se falharem, a saída volta para {name} corrigir, até {rounds} rodadas. Os comandos passam pela aprovação normal de execução.",
  "autoCheck.offNote": "Desligada, {name} não verifica o código depois de mudar.",
  "autoCheck.rounds": "Rodadas de correção após falha",
  "autoCheck.rounds0": "Nenhum",
  "autoCheck.roundsN": "{count}",
  "autoCheck.folderTitle": "Comandos de verificação da pasta desta conversa",
  "autoCheck.menuTitle": "Comandos de verificação automática",
  "autoCheck.folderHome": "Pasta própria de {name}",
  "autoCheck.folderUnknown":
    "Nenhum ainda. Na primeira vez que {name} mudar código aqui, ele propõe alguns a partir dos arquivos do projeto para você confirmar.",
  "autoCheck.folderSkipped": "Esta pasta não é verificada automaticamente.",
  "autoCheck.folderUnavailable": "Não é possível ler a pasta desta conversa agora.",
  "autoCheck.noConversation":
    "Abra uma conversa com {name} para definir os comandos desta pasta aqui.",
  "autoCheck.shared": "Os comandos são da pasta: conversas e Bots que trabalham nela compartilham.",
  "autoCheck.edit": "Editar",
  "autoCheck.set": "Definir comandos",
  "autoCheck.clear": "Limpar",
  "autoCheck.skip": "Não verificar esta pasta",
  "autoCheck.save": "Salvar",
  "autoCheck.cancel": "Cancelar",
  "autoCheck.savesOnBlur": "Salva ao sair do campo; Esc ou Cancelar descarta.",
  "autoCheck.commandsLabel": "Comandos de verificação (um por linha, até 3)",
  "autoCheck.commandsInvalid": "Informe de 1 a 3 comandos, um por linha, até 1000 caracteres cada.",
  "autoCheck.failed": "Não foi possível salvar. Tente de novo.",
  "autoCheck.notice.running": "Rodando verificação automática · {command}",
  "autoCheck.notice.passed": "Verificação automática aprovada · {command} · {duration}",
  "autoCheck.notice.reused":
    "Reaproveitadas verificações já aprovadas nesta execução (entradas iguais; não rodadas de novo): {commands}",
  "autoCheck.notice.failed":
    "Verificação automática falhou · {command} (código {code}) · {duration}",
  "autoCheck.notice.failedUnknown": "Verificação automática falhou · {command} · {duration}",
  "autoCheck.notice.timeout": "Verificação automática expirou · {command} · {duration}",
  "autoCheck.notice.blocked": "Verificação automática não rodou: {command} não foi permitido",
  "autoCheck.notice.stopped": "Verificação automática parada · {command}",
  "autoCheck.notice.afterFix": "após correção {round} de {max}",
  "autoCheck.notice.followUp": "A saída voltou para {name} corrigir.",
  "autoCheck.notice.limit":
    "Ainda falha após {max} rodadas de correção, então parou. Dê uma olhada.",
  "autoCheck.notice.limitNone": "A correção automática está desligada. Dê uma olhada.",
  "autoCheck.notice.output": "Últimas {lines} linhas da saída",
  "autoCheck.notice.reason": "Motivo",
  "autoCheck.duration.seconds": "{seconds}s",
  "autoCheck.duration.minutes": "{minutes}min {seconds}s",
  "autoCheck.proposal.title": "Comandos de verificação sugeridos por {name}",
  "autoCheck.proposal.folder": "Pasta: {folder}",
  "autoCheck.proposal.intro":
    "Salvos, rodam automaticamente após mudanças de código nesta pasta, com a aprovação normal de execução.",
  "autoCheck.proposal.accept": "Salvar e verificar",
  "autoCheck.proposal.decline": "Não, obrigado",
  "autoCheck.proposal.accepted":
    "Salvo. As mudanças de código passam a ser verificadas automaticamente.",
  "autoCheck.proposal.declined":
    "Esta pasta não é verificada automaticamente. Dá para mudar no perfil do Bot.",
  "autoCheck.proposal.closed": "Este cartão já foi respondido.",
  "autoCheck.audit.on": "Ligou a verificação automática",
  "autoCheck.audit.off": "Desligou a verificação automática",
  "autoCheck.audit.rounds": "Rodadas de correção definidas como {rounds}",
  "autoCheck.audit.saved": "Salvou comandos de verificação de “{folder}”: {command}",
  "autoCheck.audit.skipped": "Definiu “{folder}” para não ser verificada",
  "autoCheck.audit.forgotten": "Limpou os comandos de verificação de “{folder}”",
  "autoCheck.audit.declined": "Recusou os comandos sugeridos para “{folder}”",
  "autoCheck.audit.finished": "Verificação automática (rodada {round}): {command}",
  "autoCheck.audit.passed": "Aprovado",
  "autoCheck.audit.failed": "Falhou",
  "autoCheck.audit.timeout": "Tempo esgotado",
  "autoCheck.audit.blocked": "Não permitido",
  "autoCheck.audit.stopped": "Parado",
  "hooks.title": "Ações automáticas",
  "hooks.format": "Formatar depois de escrever",
  "hooks.command": "Comando de formatação",
  "hooks.note":
    "Roda na pasta de trabalho atual. Salvar não é autorizar; a execução segue a política de permissões.",
  "hooks.notify": "Avisar ao concluir",
  "hooks.notifyNote":
    "Avisa depois que uma conversa iniciada por você termina com sucesso, sem o conteúdo. Rotinas têm avisos próprios.",
  "hooks.failed":
    "Os ajustes de ações automáticas não foram salvos. Confira o comando e tente de novo.",
  "hooks.loadFailed": "Não foi possível carregar os ajustes de ações automáticas.",
  "hooks.needCommand": "Vale depois que um comando de formatação for preenchido.",
  "hooks.notification": "Aviso de conclusão",
  "hooks.requested": "Notificação do sistema pedida",
  "hooks.shown": "Notificação do sistema mostrada",
  "hooks.foreground": "Janela já na frente; notificação suprimida",
  "hooks.unsupported": "Notificações do sistema não são suportadas aqui",
  "hooks.deliveryFailed": "A notificação falhou ou a entrega é desconhecida; não reenviada",
  "skillCommands.skills": "Habilidades",
  "skillCommands.apps": "Apps",
  "skillCommands.mcp": "MCP",
  "skillCommands.more": "Carregar mais",
  "folders.open": "Aberto",
  "folders.groupUsedNote":
    "Pastas pertencem aos tópicos e são escolhidas no topo da conversa. Aqui estão as que este grupo já usou.",
  "folders.home": "Pasta própria do Bot",
  "folders.trigger": "Pasta: {name}. Clique para mudar",
  "folders.more": "{name} +{count}",
  "folders.title": "Pastas desta conversa",
  "folders.writable": "Gravável",
  "folders.readonly": "Somente leitura",
  "folders.makePrimary": "Tornar principal",
  "folders.makeReadonly": "Tornar somente leitura",
  "folders.remove": "Remover desta conversa",
  "folders.removeNamed": "Remover {name} desta conversa",
  "folders.recent": "Usados recentemente",
  "folders.useRecent": "Trabalhar em {name}",
  "folders.addRecentReadonly": "Adicionar {name} como referência somente leitura",
  "folders.asReadonly": "Adicionar como referência somente leitura",
  "folders.pickOther": "Escolher outra pasta…",
  "folders.create": "Nova pasta…",
  "folders.addReadonly": "Adicionar referência somente leitura…",
  "folders.addWritable": "Adicionar pasta gravável…",
  "folders.writableFolders": "Pastas graváveis",
  "folders.readonlyFolders": "Referências somente leitura",
  "folders.primaryWritable": "Principal · Gravável",
  "folders.writableFull": "Um tópico pode ter no máximo 4 pastas graváveis adicionais.",
  "folders.writableUnsupported":
    "Este local de execução ainda não suporta pastas graváveis adicionais.",
  "folders.protected":
    "Esta pasta está num local protegido e não pode ser adicionada como gravável.",
  "folders.writableBoundary":
    "A principal e as adicionais permitem ler e escrever (dentro das permissões); referências são somente leitura.",
  "folders.useHome": "Sem pasta (a própria do Bot)",
  "folders.inherit": "Igual ao tópico anterior ({name})",
  "folders.draftLine": "Trabalhando em {folder}",
  "folders.draftNote": "Você pode mudar até a primeira mensagem",
  "folders.busy": "O Bot está trabalhando nesta conversa. Mude as pastas quando terminar.",
  "folders.picking": "Escolha uma pasta na janela do sistema…",
  "folders.failed": "Não foi possível mudar as pastas. Tente de novo.",
  "folders.conflict":
    "Uma referência somente leitura não pode conter nem estar dentro de uma pasta gravável.",
  "folders.unavailable":
    "Uma pasta está indisponível (pode ter sido movida ou apagada). Remova ou escolha de novo.",
  "folders.uncertain":
    "A mudança ainda não está confirmada. Reabra para conferir antes de enviar de novo.",
  "folders.full": "Uma conversa pode ter no máximo 32 referências somente leitura.",
  "folders.loading": "Carregando pastas…",
  "folders.boundary":
    "Só a principal é gravável (dentro das permissões); referências são somente leitura.",
  "folders.groupHome": "A própria pasta do grupo",
  "folders.usedTitle": "Pastas usadas",
  "folders.usedNote":
    "As pastas pertencem a cada conversa e são escolhidas no topo dela. Aqui estão as que este Bot já usou.",
  "folders.usedEmpty": "Nenhuma pasta usada ainda.",
  "folders.lastUsed": "Último uso {time}",
  "folders.inTopics": "Usada em {count} tópicos: {titles}",
  "folders.inRoutines": "Usada por {count} rotinas",
  "folders.notInUse": "Nenhuma conversa usa agora",
  "folders.monitor": "Monitorada",
  "folders.forget": "Remover registro",
  "folders.forgetNamed": "Remover registro: {name}",
  "folders.forgetHint": "{count} tópicos / rotinas ainda a usam; remover o registro não os afeta.",
  "folders.forgotten":
    "Registro removido; {count} tópicos / rotinas continuam usando a pasta como antes.",
  "folders.usedError": "Não foi possível carregar as pastas usadas.",
  "folders.changeInHeader": "Adicione ou mude pastas no seletor no topo da conversa.",
  "background.reason.data_dir":
    "Iniciar o serviço em segundo plano no login não está disponível com pasta de dados separada. Use a instalação e a pasta padrão.",
  "background.title": "Depois de sair",
  "background.startupFailed":
    "O b4dRoBot não conseguiu iniciar. Tente de novo; se continuar, exporte os logs e fale com o desenvolvedor.",
  "background.startupTimeout":
    "O serviço em segundo plano demorou demais para iniciar. Computador ocupado deixa mais lento; tente de novo.",
  "background.startupSecurityTimeout":
    "A verificação de segurança em segundo plano expirou. Tente de novo; se continuar, exporte os logs e fale com o desenvolvedor.",
  "background.startupWindowsListenerUnverified":
    "O Windows não verificou que o b4dRoBot é dono do ouvinte local do serviço. Veja se há atualização cumulativa no Windows Update e tente depois de instalar. Se continuar, envie ao desenvolvedor um trecho sem segredos dos logs abaixo e o número da compilação do Windows.\n{logsFolder}",
  "background.startupOldVersion":
    "Uma versão antiga do b4dRoBot ainda está rodando. Feche por completo e tente de novo.",
  "background.startupDataFolderUnsafe":
    "Outras contas deste computador podem mudar a pasta de dados do b4dRoBot, então o serviço não foi iniciado, por segurança. Use o local padrão (sua pasta de usuário) ou restrinja as permissões da pasta e tente de novo.",
  "background.startupDataFolderPathTooLong":
    "O caminho da pasta de dados é longo demais para o arquivo de conexão local (socket), então o serviço não iniciou:\n{folder}\nMova para um caminho mais curto (até {max} letras sem acento; outros caracteres ocupam mais), ou use o local padrão, e tente de novo.",
  "background.startupRetry": "Tentar de novo",
  "background.startupQuit": "Sair",
  "background.windowsUnavailable":
    "Fechar a janela mantém o b4dRoBot e as rotinas na bandeja. Sair por completo para tudo; agendamento independente depois de sair ainda não é suportado neste sistema.",
  "background.exit": "Depois que você sai do b4dRoBot",
  "background.independent.stop": "Parar",
  "background.independent.continue": "Continuar rodando os agendamentos",
  "background.note":
    "Só as rotinas continuam; conversas e grupos param. Sair da conta, suspender e desligar ainda as interrompem.",
  "background.login": "Iniciar em segundo plano no login",
  "background.loginNote":
    "Inicia só o serviço em segundo plano quando você faz login, sem abrir janela, para o b4dRoBot abrir mais rápido; as rotinas rodam enquanto ele estiver ativo. Com Parar, sair por completo encerra o serviço até o próximo login.",
  "background.loginDefaultTitle": "O b4dRoBot inicia em segundo plano no login",
  "background.loginDefaultBody":
    "Isso faz a janela abrir mais rápido e nunca a abre sozinho. Para mudar, escolha Não iniciar ou Abrir janela em Quando você entra neste computador, em Ajustes · Geral.",
  "background.actual": "Estado real em segundo plano",
  "background.unknown": "Estado não confirmado",
  "background.saving": "Salvando preferências",
  "background.uncertain": "Ainda não confirmado; atualiza em alguns segundos.",
  "background.phase.working": "Cérebro trabalhando",
  "background.phase.preparing": "Preparando para espera",
  "background.phase.prepared": "Pronto para espera; desligando o cérebro",
  "background.phase.standby": "Segundo plano em espera; cérebro encerrado",
  "background.phase.waking": "Acordando o cérebro",
  "background.phase.unavailable": "Estado real do cérebro indisponível",
  "background.failed": "Não foi possível mudar o ajuste de segundo plano. Tente mais tarde.",
  "background.state.starting": "Iniciando",
  "background.state.ready": "Executando",
  "background.state.stopping": "Parando",
  "background.state.stopped": "Parado",
  "background.state.failed": "Falhou",
  "background.state.unsupported": "Sem suporte nesta plataforma",
  "background.reason.available": "Dá para definir o início no login",
  "background.reason.unpackaged": "Versões de desenvolvimento não iniciam no login",
  "background.reason.platform_unverified":
    "Iniciar em segundo plano no login ainda não é suportado neste sistema",
  "background.reason.manager_unavailable": "Gerenciador de serviços do usuário indisponível",
  "background.reason.query_failed": "Não foi possível consultar o estado do serviço do usuário",
  "tray.status": "b4dRoBot · {state}",
  "tray.statusOneTask": "b4dRoBot · {state} · 1 tarefa em andamento",
  "tray.statusTasks": "b4dRoBot · {state} · {count} tarefas em andamento",
  "tray.state.running": "Rodando em segundo plano",
  "tray.state.starting": "Iniciando",
  "tray.state.stopping": "Parando",
  "tray.state.stopped": "Parado",
  "tray.state.error": "Erro: {reason}",
  "tray.error.failed": "o segundo plano não iniciou",
  "tray.error.unavailable": "o segundo plano não responde",
  "tray.error.unsupported": "sem suporte neste sistema",
  "tray.waiting": "Esperando você: {count}",
  "tray.newChat": "Nova conversa",
  "tray.closeWindow": "Fechar janela (rotinas continuam rodando)",
  "tray.quitAll": "Sair por completo (rotinas também param)",
  "tray.keyringRestart": "Chaveiro indisponível: reinicie o b4dRoBot",
  "tray.keyringRestartTitle": "O b4dRoBot precisa reiniciar",
  "tray.keyringRestartBody":
    "O chaveiro do sistema está temporariamente indisponível e o b4dRoBot não consegue se recuperar sozinho. Escolha Sair por completo no menu da bandeja e abra o b4dRoBot de novo.",
  "keychain.error.title.darwin": "Precisa de permissão do Chaveiro do Sistema",
  "keychain.error.body.darwin":
    "Depois de atualizar o b4dRoBot, o macOS pede para reaprovar o Chaveiro, então credenciais criptografadas não podem ser lidas nem salvas agora. Clique em Tentar de novo e, no aviso do Chaveiro, escolha “Permitir sempre”. Se não aparecer ou ainda falhar, feche o b4dRoBot por completo e abra.",
  "keychain.error.short.darwin":
    "A permissão do Chaveiro do macOS precisa ser concedida de novo (comum após atualizar). Clique em Tentar de novo e escolha “Permitir sempre”; se não aparecer, feche o b4dRoBot por completo e abra.",
  "keychain.error.title.win32": "O armazenamento de credenciais do Windows está indisponível",
  "keychain.error.body.win32":
    "O b4dRoBot não acessa o armazenamento protegido de credenciais do Windows agora, então credenciais criptografadas não podem ser lidas nem salvas. Clique em Tentar de novo. Se falhar, confira se a sessão está desbloqueada, ou feche o b4dRoBot por completo e abra.",
  "keychain.error.short.win32":
    "O armazenamento de credenciais do Windows está indisponível. Clique em Tentar de novo; se falhar, feche o b4dRoBot por completo e abra.",
  "keychain.error.title.linux": "O chaveiro do sistema está indisponível",
  "keychain.error.body.linux":
    "O b4dRoBot não acessa o chaveiro do sistema (como GNOME Keyring ou KWallet) agora, então credenciais criptografadas não podem ser lidas nem salvas. Se o sistema pedir para definir ou desbloquear a senha de um chaveiro, conclua e clique em Tentar de novo.",
  "keychain.error.short.linux":
    "O chaveiro do sistema está indisponível. Conclua o aviso para definir ou desbloquear a senha e clique em Tentar de novo.",
  "keychain.error.title.other": "O armazenamento protegido de credenciais está indisponível",
  "keychain.error.body.other":
    "O b4dRoBot não acessa o armazenamento protegido agora (pode precisar reaprovar após atualizar o app ou bloquear a tela). Clique em Tentar de novo e aprove o aviso; se falhar, feche o b4dRoBot por completo e abra.",
  "keychain.error.short.other":
    "O armazenamento protegido está indisponível. Clique em Tentar de novo e aprove o aviso, ou feche o b4dRoBot por completo e abra.",
  "keychain.error.timeout.title.darwin": "Esperando o Chaveiro do Sistema",
  "keychain.error.timeout.body.darwin":
    "O macOS pode estar mostrando um aviso do Chaveiro. Escolha “Permitir sempre” e clique em Tentar de novo.",
  "keychain.error.timeout.short.darwin":
    "O macOS pode estar mostrando um aviso do Chaveiro. Aprove e clique em Tentar de novo.",
  "keychain.error.timeout.title.win32": "Esperando o armazenamento de credenciais do Windows",
  "keychain.error.timeout.body.win32":
    "O Windows pode estar esperando uma confirmação ou sessão desbloqueada. Conclua e clique em Tentar de novo.",
  "keychain.error.timeout.short.win32":
    "O armazenamento de credenciais do Windows está demorando. Conclua o aviso e clique em Tentar de novo.",
  "keychain.error.timeout.title.linux": "Esperando o chaveiro do sistema",
  "keychain.error.timeout.body.linux":
    "O sistema pode estar pedindo para definir ou desbloquear a senha de um chaveiro (procure o aviso). Depois, clique em Tentar de novo — não precisa reiniciar o b4dRoBot.",
  "keychain.error.timeout.short.linux":
    "O sistema pode estar pedindo para definir ou desbloquear a senha do chaveiro. Depois, clique em Tentar de novo.",
  "keychain.error.timeout.title.other": "Esperando o armazenamento protegido de credenciais",
  "keychain.error.timeout.body.other":
    "O sistema pode estar pedindo senha do chaveiro ou aprovação de acesso. Conclua e clique em Tentar de novo.",
  "keychain.error.timeout.short.other":
    "O sistema pode estar mostrando um aviso do chaveiro. Conclua e clique em Tentar de novo.",
  "media.multi.costUnknown": "Custo desconhecido",
  "media.recheckReuse": "Verificar status",
  "media.delivery.saved": "Salvo",
  "media.deliveryError.cancelled": "Operação cancelada",
  "media.error.aborted": "Parado",
  "errors.image_input_required":
    "Imagem para imagem precisa de pelo menos uma imagem de referência.",
  "errors.image_mode_mismatch":
    "O modo de imagem não combina com o modelo ou os anexos de referência.",
  "errors.image_steer_unsupported":
    "A geração de imagem não pode ser redirecionada. Seu rascunho foi preservado.",
  "errors.image_timeout":
    "O serviço de imagem não respondeu em 5 minutos, então a espera parou. Se esta tentativa será cobrada depende do provedor.",
  "errors.image_url_unavailable":
    "O serviço de imagem devolveu um link que não pôde ser baixado ou não era uma imagem válida. Se esta tentativa será cobrada depende do provedor.",
  "media.groups": "Grupos",
  "media.referenceRequired": "Imagem para imagem precisa de pelo menos uma imagem de referência.",
  "video.api.none": "Nenhum",
  "video.recommended": "Sugerido",
  "video.model": "Modelo de vídeo",
  "audit.provider.video_model_changed": "A disponibilidade do modelo de vídeo mudou",
  "facts.videoModel": "Modelo de vídeo",
  "errors.video_approval_changed":
    "Esta cotação ou modelo não está mais disponível. Escolha outro modelo ou recuse.",
  "video.automatic": "Automático",
  "attachments.playMedia": "Carregar player de {name}",
  "attachments.mediaFailed": "Reprodução aqui indisponível. Abra o arquivo para tocar.",
  "externalAgents.memory.share": "Enviar memórias sobre você a este agente",
  "externalAgents.memory.note":
    "Envia notas de memória sobre você, exceto as privadas de Bot, grupo e projeto, ao programa deste agente e depois ao provedor de modelo dele. Desligado por padrão.",
  "externalAgents.category": "Agentes externos",
  "externalAgents.categoryHint":
    "Agentes externos são assistentes de código já instalados no seu computador, usados como Bots no b4dRoBot.",
  "externalAgents.detectAgain": "Detectar de novo",
  "externalAgents.detecting": "Verificando o que está instalado neste computador…",
  "externalAgents.detectFailed":
    "Não foi possível verificar os programas deste computador. Tente mais tarde.",
  "externalAgents.retry": "Tentar de novo",
  "externalAgents.privacyNote":
    "O b4dRoBot verifica se estes programas estão instalados (só caminhos e versões) logo depois de iniciar e quando você abre esta categoria. Nunca lê contas nem conversas.",
  "externalAgents.installed": "Instalado",
  "externalAgents.notInstalled": "Não instalado",
  "externalAgents.installHelp": "Como instalar",
  "externalAgents.notFound": "Não encontrado neste computador",
  "externalAgents.localProgram": "{vendor} · instalado {version}",
  "externalAgents.localProgramNoVersion": "{vendor} · encontrado neste computador",
  "externalAgents.custom": "Comando de inicialização próprio",
  "externalAgents.customHint": "Qualquer agente que fale ACP",
  "externalAgents.customFill": "Informe um comando",
  "externalAgents.vendor.custom": "Personalizado",
  "externalAgents.create.title": "Adicionar {name} como Bot",
  "externalAgents.create.subtitle": "Usa o {program} instalado no seu computador",
  "externalAgents.create.account": "Conta e cobrança",
  "externalAgents.create.accountValue":
    "Login próprio do {name}, cobrado por {vendor}; o b4dRoBot nunca lê nem guarda os tokens",
  "externalAgents.create.accountValueCustom":
    "Login e cobrança próprios; o b4dRoBot nunca lê nem guarda os tokens",
  "externalAgents.create.trustd":
    "serviço de certificados do sistema (trustd: busca certificados intermediários fora do isolamento nos endereços do certificado, que a lista de domínios acima não limita)",
  "externalAgents.create.write": "Onde pode escrever",
  "externalAgents.create.writeValue": "Só na pasta de trabalho do tópico",
  "externalAgents.create.network": "Rede que pode acessar",
  "externalAgents.create.networkNone": "Sem rede (um comando próprio pode listar domínios abaixo)",
  "externalAgents.create.allow": "Também permitido",
  "externalAgents.create.allowNone": "Nada",
  "externalAgents.create.run": "Como roda",
  "externalAgents.create.modeSandbox": "No isolamento do b4dRoBot",
  "externalAgents.create.modeWindows": "Sem isolamento (Windows)",
  "externalAgents.create.runSandbox":
    "Dentro do isolamento do b4dRoBot; antes de agir ele pergunta com um cartão de aprovação; o que mudar aparece em Alterações. Os hooks, regras de permissão, ajustes de plugin e os hooks do .git do projeto são somente leitura lá",
  "externalAgents.create.runWindows":
    "O Windows não tem isolamento de comandos: roda direto neste computador, protegido só pelas próprias aprovações; ainda pergunta no b4dRoBot antes de agir",
  "externalAgents.create.keychain": "arquivo do chaveiro (somente leitura)",
  "externalAgents.create.readOnlyPath": "{path} (somente leitura)",
  "externalAgents.create.dnsSocket":
    "canal de DNS do sistema (ele resolve nomes sozinho; código no isolamento pode usar para consultar nomes)",
  "externalAgents.create.localPorts":
    "portas locais (ele fala consigo mesmo por uma porta local; código no isolamento também alcança outros serviços locais do computador)",
  "externalAgents.create.pty":
    "dispositivos de terminal (roda cada comando num pseudoterminal; código no isolamento também pode abrir os dispositivos de outras janelas de terminal)",
  "externalAgents.codexCommandApprovals":
    "No modo isolado do b4dRoBot, {name} envia os comandos para o b4dRoBot aprovar antes de rodar, a menos que uma regra do Codex já permita. Você pode permitir uma vez, permitir ações parecidas nesta rodada ou usar aprovação automática (YOLO) nos elegíveis.",
  "externalAgents.create.adapter":
    "No primeiro uso, baixa o adaptador ACP de {name} {package} {version} ({size}, versão fixa, verificado após baixar).",
  "externalAgents.create.footnote":
    "Você pode mudar o nome e o avatar depois; o avatar é o logo de {name} por padrão.",
  "externalAgents.create.footnoteCustom": "Você pode mudar o nome e o avatar depois.",
  "externalAgents.create.downloadAndCreate": "Baixar e criar",
  "externalAgents.create.create": "Criar",
  "externalAgents.create.confirmWindows": "Entendi, continuar",
  "externalAgents.create.failed": "Não foi possível criar: {reason}",
  "externalAgents.custom.title": "Comando de inicialização próprio",
  "externalAgents.custom.name": "Nome",
  "externalAgents.custom.command": "Programa",
  "externalAgents.custom.commandHint":
    "Caminho completo do programa, ou comando no PATH; sem shell",
  "externalAgents.custom.args": "Argumentos",
  "externalAgents.create.capabilities": "O que pode fazer",
  "externalAgents.custom.addEntry": "Adicionar",
  "externalAgents.custom.program": "Programa",
  "externalAgents.custom.required": "Informe nome e programa.",
  "externalAgents.custom.access": "O que pode acessar",
  "externalAgents.custom.argsHint": "Um argumento por linha, por exemplo acp",
  "externalAgents.custom.folders": "Pastas de dados próprias",
  "externalAgents.custom.foldersHint":
    "Uma por linha, relativa à sua pasta pessoal, por exemplo .config/goose; pastas protegidas não podem ser abertas",
  "externalAgents.custom.domains": "Domínios que pode acessar",
  "externalAgents.custom.domainsHint": "Um por linha, por exemplo api.example.com ou *.example.com",
  "externalAgents.custom.invalid": "Confira nome, programa, pastas e domínios.",
  "externalAgents.windows.title": "Rodar {name} sem isolamento no Windows?",
  "externalAgents.windows.body":
    "O b4dRoBot não tem isolamento de comandos no Windows. {name} vai ler e escrever arquivos e rodar comandos direto neste computador como você, protegido só pelas próprias aprovações.",
  "externalAgents.windows.advice":
    "Use só em pastas de projeto em que confia; ele ainda pergunta no b4dRoBot antes de agir.",
  "externalAgents.windows.band":
    "O Windows não tem isolamento: agentes externos rodam direto neste computador, protegidos só pelas próprias aprovações. Cada um precisa da sua confirmação antes do primeiro uso.",
  "externalAgents.settings.added": "Adicionado",
  "externalAgents.settings.available": "Também neste computador",
  "externalAgents.settings.allowances": "Liberações do isolamento",
  "externalAgents.settings.adapters": "Adaptadores ACP",
  "externalAgents.settings.none": "Nenhum agente externo adicionado ainda.",
  "externalAgents.settings.sandboxed": "Roda no isolamento",
  "externalAgents.settings.unisolated": "Confirmado para rodar sem isolamento",
  "externalAgents.settings.confirm": "Confirmar para usar",
  "externalAgents.settings.revoke": "Revogar",
  "externalAgents.settings.addAsBot": "Adicionar como Bot",
  "externalAgents.settings.add": "Adicionar",
  "externalAgents.settings.programLine": "{version} · adaptador {adapter}",
  "externalAgents.settings.nativeAcp": "{version} · ACP nativo",
  "externalAgents.settings.allowanceLine": "{paths} · {domains} domínios",
  "externalAgents.settings.adapterInstalled": "Baixado e verificado",
  "externalAgents.settings.adapterMissing": "Não baixado",
  "externalAgents.settings.download": "Baixar",
  "externalAgents.settings.remove": "Remover",
  "externalAgents.settings.adapterNote":
    "Adaptadores são baixados em versão fixa e verificados; uma atualização do b4dRoBot traz mais novos.",
  "externalAgents.profile.kind": "Agente externo · {vendor}",
  "externalAgents.profile.program": "Programa",
  "externalAgents.profile.account": "Conta",
  "externalAgents.profile.accountValue": "Login próprio do {name}",
  "externalAgents.profile.accountNote": "Cobrado por {vendor}; o b4dRoBot nunca lê os tokens",
  "externalAgents.profile.sandbox": "Isolamento",
  "externalAgents.profile.canWrite": "Pode escrever",
  "externalAgents.profile.canReach": "Pode acessar",
  "externalAgents.profile.allowed": "Permitido",
  "externalAgents.profile.reachCount": "{count} domínios",
  "externalAgents.profile.programMissing": "Não encontrado neste computador",
  "externalAgents.session.mode": "Modo",
  "externalAgents.session.model": "Modelo",
  "externalAgents.session.effort": "Esforço de raciocínio",
  "externalAgents.session.speed": "Velocidade",
  "externalAgents.session.fast": "Rápidos",
  "externalAgents.session.title": "Ajustes do {name}",
  "externalAgents.session.open": "Ajustes do agente: {summary}",
  "externalAgents.session.empty": "Ajustes",
  "externalAgents.session.topicHint":
    "Muda este tópico e vira o padrão dos novos; com o agente trabalhando, vale a partir do próximo turno.",
  "externalAgents.session.botHint":
    "Tópicos novos começam com estes; os já iniciados mantêm as próprias escolhas.",
  "externalAgents.session.none":
    "{name} ainda não informou os ajustes; aparecem aqui após o primeiro turno.",
  "externalAgents.session.failed": "Isso não mudou. Tente em instantes.",
  "externalAgents.noAskMode.title": "Mudar para {mode}?",
  "externalAgents.noAskMode.body":
    "Neste modo {name} edita arquivos e roda comandos sem perguntar ao b4dRoBot, então as regras de permissão e cartões não o param mais. Comandos e edições continuam no log de auditoria.",
  "externalAgents.noAskMode.sandbox":
    "Ainda roda no isolamento do b4dRoBot: só escreve nas pastas permitidas e só acessa os sites permitidos.",
  "externalAgents.noAskMode.windows":
    "O Windows não tem isolamento: ele trabalha direto nos arquivos e programas deste computador como você, e nada o para.",
  "externalAgents.noAskMode.undo": "Você pode voltar o modo aqui quando quiser.",
  "externalAgents.noAskMode.confirm": "Entendo, mudar",
  "externalAgents.noAskMode.reset":
    "O modo sem perguntas escolhido antes para {name} precisa ser confirmado de novo; usando o modo padrão. Escolha acima para continuar com ele.",
  "externalAgents.session.search": "Buscar {count}",
  "externalAgents.session.customModel": "Outro ID de modelo",
  "externalAgents.session.customModelHint":
    "Para um modelo fora da lista, informe o ID; o agente decide se aceita.",
  "externalAgents.session.customModelApply": "Usar",
  "externalAgents.session.modelRefused": "{name} não aceita esse ID de modelo; mantém o anterior.",
  "externalAgents.session.modelRefusedAtStart":
    "{name} não aceitou o modelo {id} ao iniciar; está usando o padrão dele.",
  "externalAgents.session.commands": "Comandos próprios",
  "externalAgents.session.commandsHint": "Comece a mensagem com /nome e {name} executa.",
  "externalAgents.profile.settings": "Ajustes do agente",
  "externalAgents.status.login":
    "{name} precisa que você entre de novo: rode {command} num terminal e verifique de novo.",
  "externalAgents.status.quota":
    "A cota ou o plano da conta do {name} acabou: faça upgrade, recarregue ou troque de conta e verifique de novo. Você também pode mudar o modelo no perfil.",
  "externalAgents.status.loginBadge": "Precisa fazer login",
  "externalAgents.status.quotaBadge": "Plano limitado",
  "externalAgents.status.copy": "Copiar comando",
  "externalAgents.status.profile": "Abrir perfil",
  "externalAgents.status.check": "Verificar de novo",
  "externalAgents.errors.launchDenied":
    'As permissões deste Bot não permitem iniciar um agente externo: "executar comandos" ou "editar arquivos" está em Nunca. Mude nas permissões e tente de novo.',
  "externalAgents.errors.agentSaid": "{name} disse: {detail}",
  "externalAgents.panel.botDefaults": "Padrões deste Bot",
  "externalAgents.panel.thisTopic": "Este tópico",
  "externalAgents.panel.signIn": "Se não estiver conectado, rode {command} num terminal",
  "externalAgents.panel.moved":
    "Modelo, modo, programa e isolamento do {name} ficam na aba Agente.",
  "externalAgents.session.fastOn": "Ligado",
  "externalAgents.session.fastOff": "Desligado",
  "externalAgents.session.modelValue": "Enviado como:",
  "externalAgents.settings.update": "Atualizar",
  "externalAgents.unisolated.badge": "Roda sem isolamento",
  "externalAgents.unisolated.hint":
    "O Windows não tem isolamento de comandos: roda direto neste computador, protegido só pelas próprias aprovações.",
  "externalAgents.unisolated.note":
    "Roda direto neste computador, fora do isolamento do b4dRoBot; você confirma antes do primeiro uso, e ele ainda pergunta no b4dRoBot antes de agir.",
  "externalAgents.commands.title": "Comandos do {name}",
  "externalAgents.commands.noMatch": "Nenhum comando do {name} corresponde a “{query}”",
  "externalAgents.commands.none": "{name} ainda não listou os comandos",
  "externalAgents.commands.noneHint":
    "Os comandos dele aparecem aqui após o primeiro turno; você também pode digitar e enviar.",
  "externalAgents.commands.hint": "Depois digite: {hint}",
  "externalAgents.commands.more": "mais {count}; continue digitando para filtrar",
  "externalAgents.receipt.notReported": "Não informado por {name}",
  "externalAgents.receipt.outputNote":
    "Saída como {name} informou; os últimos 600 caracteres são mantidos.",
  "externalAgents.receipt.steps": "{count} etapas",
  "externalAgents.receipt.steps.one": "{count} etapa",
  "externalAgents.receipt.tokens": "{count} tokens",
  "externalAgents.receipt.tokensMissing": "Tokens: não informados por {name}",
  "externalAgents.receipt.costMissing": "Custo: não informado por {name}",
  "externalAgents.receipt.sessionCost": "{cost} nesta sessão",
  "externalAgents.receipt.title": "Informado por {name}",
  "externalAgents.receipt.time": "Hora",
  "externalAgents.receipt.stepsLabel": "Etapas",
  "externalAgents.receipt.commands": "Comandos",
  "externalAgents.receipt.edits": "Edições de arquivos",
  "externalAgents.receipt.approvals": "Aprovações",
  "externalAgents.receipt.approvalsValue":
    "Pediu {asked} · permitidos {allowed} · negados {denied}",
  "externalAgents.receipt.tokensLabel": "Tokens",
  "externalAgents.receipt.tokenInput": "entrada",
  "externalAgents.receipt.tokenOutput": "saída",
  "externalAgents.receipt.tokenCachedRead": "leitura de cache",
  "externalAgents.receipt.tokenCachedWrite": "escrita de cache",
  "externalAgents.receipt.tokenThought": "raciocínio",
  "externalAgents.receipt.tokenTotal": "total",
  "externalAgents.receipt.turnCost": "Custo deste turno",
  "externalAgents.receipt.sessionCostLabel": "Custo da sessão até agora",
  "externalAgents.receipt.context": "Contexto usado",
  "externalAgents.receipt.plan2": "Plano",
  "externalAgents.receipt.thoughts": "Raciocínio",
  "externalAgents.receipt.toolOutput": "Saída da etapa",
  "externalAgents.receipt.locations": "Caminhos envolvidos",
  "externalAgents.receipt.billing": "Cobrado na sua conta {name}",
  "externalAgents.receipt.plan": "Plano do {name}",
  "errors.agent_unavailable":
    "Este agente externo não pode iniciar agora: o programa, adaptador ou sandbox está indisponível. Veja a aba Agente no painel deste Bot.",
  "errors.agent_external_request":
    "Este agente externo não consegue pedir aprovação a cada ação para um contato autorizado. Escolha um Bot comum ou peça ao dono para iniciá-lo no b4dRoBot.",
  "errors.agent_group_task_required":
    "Este turno de grupo não tinha tarefa atribuída. Mencione o agente externo no grupo ou peça ao coordenador para dar a ele uma etapa do plano.",
  "errors.agent_folder_required":
    "Escolha primeiro uma pasta de trabalho para este tópico; agentes externos só trabalham nas suas pastas.",
  "errors.agent_login_required":
    "Este agente externo não está conectado à conta. Rode o comando de login dele em um terminal (com sua conta ou chave de API) e envie de novo.",
  "errors.agent_unconfirmed":
    "No Windows, confirme primeiro que ele pode rodar sem isolamento, na aba Agente do painel deste Bot.",
  "errors.agent_auth_failed":
    "O login ou credencial do agente externo não vale mais. Rode o comando de login dele em um terminal (como opencode auth login, codex login, claude /login ou agy) e tente de novo.",
  "errors.agent_quota":
    "A cota ou o limite do plano da conta do agente externo acabou. Faça upgrade, adicione crédito ou troque de conta e tente de novo.",
  "errors.agent_rate_limited":
    "O agente externo está sendo limitado. Tente mais tarde; este turno não será reenviado sozinho.",
  "errors.agent_model_unavailable":
    "O agente externo não consegue usar o modelo escolhido agora. Escolha um disponível nos ajustes dele e tente de novo.",
  "errors.agent_failed":
    "O agente externo parou de repente. Você pode enviar de novo; se continuar, confira se ele roda em um terminal.",
  "errors.agent_steer_unsupported":
    "Agentes externos não aceitam acréscimos no meio do turno; envie de novo quando terminar.",
  "errors.adapter_network":
    "O conector não baixou (npm inacessível). Verifique a rede ou configure um proxy em Proxy de rede nos Ajustes e tente de novo.",
  "errors.adapter_checksum":
    "O conector baixado falhou na verificação e foi descartado. Tente de novo.",
  "errors.adapter_archive":
    "Não foi possível descompactar o conector baixado e ele foi descartado. Tente de novo.",
  "errors.adapter_unsupported":
    "O conector deste agente ainda não suporta o sistema ou o chip deste computador.",
  "externalAgents.startupNotice": "Aviso de inicialização do {agent}: {text}",
  "channels.title": "Apps de mensagem",
  "channels.tab.devices": "Celulares e computadores",
  "channels.tab.messaging": "Apps de mensagem",
  "channels.lead":
    "Fale com o RoBot nos apps de mensagem que você já usa. Envie /switch para trocar de Bot, ou escreva um nome, um espaço e a mensagem para falar com um por uma vez. Aprovações e avisos também chegam lá. Este computador precisa estar ligado.",
  "channels.subtitle":
    "Fale com o RoBot e outros Bots pelo Telegram, Feishu / Lark, DingTalk, WeCom, Slack e Discord.",
  "channels.section.platforms": "Apps de mensagem",
  "channels.section.platformsConnected": "Apps de mensagem · {count} conectados",
  "channels.platform.telegram": "Telegram",
  "channels.platform.feishu": "Feishu / Lark",
  "channels.platform.dingtalk": "DingTalk",
  "channels.platform.wecom": "WeCom",
  "channels.platform.slack": "Slack",
  "channels.platform.discord": "Discord",
  "channels.tagline.telegram": "Crie um bot no @BotFather e cole o token",
  "channels.tagline.feishu": "Cole o ID e o segredo do app e siga o guia de permissões",
  "channels.tagline.dingtalk": "Cole o AppKey e o AppSecret do app",
  "channels.tagline.wecom": "Bot inteligente: cole o ID e o segredo",
  "channels.tagline.slack": "Cole dois tokens; o guia cria o app",
  "channels.tagline.discord": "Cole o token do bot",
  "channels.status.off": "Não conectado",
  "channels.status.connecting": "Conectando",
  "channels.status.connected": "Conectado",
  "channels.status.error": "Problema de conexão",
  "channels.status.ownerLabel": "Dono: {owner}",
  "channels.status.waitingOwner":
    "Mande uma mensagem ao RoBot no {platform} para se vincular como dono",
  "channels.connect": "Conectar",
  "channels.reconnect": "Reconectar",
  "channels.disconnect": "Desconectar",
  "channels.remove": "Remover",
  "channels.removeConfirm":
    "Remover a conexão com {platform}? Isso esquece credenciais, pessoas autorizadas e mapeamentos de grupo. Suas conversas no b4dRoBot continuam.",
  "channels.manage": "Gerenciar",
  "channels.edit": "Editar",
  "channels.save": "Salvar",
  "channels.cancel": "Cancelar",
  "channels.close": "Fechar",
  "channels.back": "Voltar",
  "channels.next": "Próximo",
  "channels.done": "Concluído",
  "channels.loading": "Carregando apps de mensagem…",
  "channels.loadFailed": "Não foi possível carregar os ajustes de apps de mensagem.",
  "channels.connecting": "Verificando credenciais e conectando…",
  "channels.connectedSuccess": "Conectado ao {platform}!",
  "channels.connectedNext":
    'Abra o {platform} e mande um "oi" ao RoBot. Sua primeira mensagem privada gera um código de pareamento — volte aqui e clique em Permitir para virar o dono.',
  "channels.openProxy": "Verificar ajustes de proxy",
  "channels.disclosure.title": "Antes de conectar",
  "channels.disclosure.body":
    "O que você diz ao RoBot no {platform}, as respostas e as notificações passam pelos servidores da {company}. O b4dRoBot só trata essas mensagens no seu computador. O RoBot não responde enquanto o computador dorme ou está desligado.",
  "channels.disclosure.accept": "Entendi, continuar",
  "channels.company.telegram": "Telegram",
  "channels.company.feishu": "Feishu / Lark (ByteDance)",
  "channels.company.dingtalk": "DingTalk (Alibaba)",
  "channels.company.wecom": "WeCom (Tencent)",
  "channels.company.slack": "Slack",
  "channels.company.discord": "Discord",
  "channels.wizard.title": "Conectar {platform}",
  "channels.wizard.stepOf": "Passo {current} de {total}",
  "channels.wizard.credentialsTitle": "Cole as credenciais",
  "channels.wizard.credentialsNote":
    "As credenciais ficam só no chaveiro deste computador. Nunca vão para logs nem para modelos.",
  "channels.wizard.telegram.step1Title": "Crie um bot no Telegram",
  "channels.wizard.telegram.step1Body":
    "Abra o Telegram, procure @BotFather, envie /newbot e escolha um nome de exibição (como RoBot) e um usuário que termine em bot.",
  "channels.wizard.telegram.step2Title": "Opcional: ativar tópicos e modo inline",
  "channels.wizard.telegram.step2Body":
    "Se quiser tópicos separados por Bot ou sugestões inline com o usuário do seu robô, ative Inline Mode e Topics no @BotFather. O /switch funciona sem eles.",
  "channels.wizard.feishu.step1Title": "Crie um app interno no Feishu / Lark",
  "channels.wizard.feishu.step1Body":
    "Abra a plataforma aberta do Feishu (ou o Lark Developer Console), crie um app corporativo personalizado e ative a capacidade Bot.",
  "channels.wizard.feishu.step2Title": "Ative conexão persistente e permissões de mensagem",
  "channels.wizard.feishu.step2Body":
    "Em Events & Callbacks, escolha conexão persistente e assine im.message.receive_v1. Conceda permissões de ler/enviar mensagens, de enviar e baixar imagens e arquivos e de obter informação básica de usuário (contact:user.base:readonly, para mostrar nomes), e publique uma versão.",
  "channels.wizard.feishu.step3Title": "Opcional: adicionar um menu ao bot",
  "channels.wizard.feishu.step3Body":
    "Em Bot › Custom menu no console, adicione os três itens abaixo com seus Event Keys. Assine o evento de menu (application.bot.menu_v6) em Events & Callbacks e publique nova versão. Sem menu, dá para enviar “switch”, “back to RoBot” ou “commands”.",
  "channels.wizard.feishu.menuSwitch": "Trocar de Bot",
  "channels.wizard.feishu.menuPi": "Voltar ao RoBot",
  "channels.wizard.feishu.menuHelp": "Comandos",
  "channels.wizard.dingtalk.step1Title": "Crie um app corporativo no DingTalk",
  "channels.wizard.dingtalk.step1Body":
    "Abra a plataforma aberta do DingTalk, crie um app interno, adicione a capacidade Bot e selecione o modo Stream.",
  "channels.wizard.dingtalk.step2Title": "Copie o AppKey e o AppSecret",
  "channels.wizard.dingtalk.step2Body":
    "Credentials & Basic Info mostra três valores: AgentId, AppKey e AppSecret. Copie só o AppKey e o AppSecret (Client ID e Client Secret nas páginas novas); o AgentId não é preciso. Depois publique o app.",
  "channels.wizard.wecom.step1Title": "Crie um bot inteligente no WeCom",
  "channels.wizard.wecom.step1Body":
    "Abra o console de administração do WeCom, vá em Smart Bots, crie um bot e ative o modo de conexão persistente.",
  "channels.wizard.wecom.step2Title": "Copie o Bot ID e o Secret",
  "channels.wizard.wecom.step2Body":
    "Copie o Bot ID e o Secret na página de detalhes. Só um computador pode se conectar a um bot por vez.",
  "channels.wizard.slack.step1Title": "Crie um app do Slack com Socket Mode",
  "channels.wizard.slack.step1Body":
    "Abra api.slack.com/apps, crie um app, ative o Socket Mode e gere um App-Level Token (xapp-...) com connections:write.",
  "channels.wizard.slack.step2Title": "Conceda permissões e instale no workspace",
  "channels.wizard.slack.step2Body":
    '① Em OAuth & Permissions › Bot Token Scopes adicione chat:write, im:history, app_mentions:read, files:read, files:write, users:read e commands; ② em Event Subscriptions ligue Enable Events e adicione os eventos message.im e app_mention (sem message.im, DMs não chegam); ③ em App Home marque "Allow users to send Slash commands and messages from the messages tab"; ④ em Slash Commands crie /robot e ligue Interactivity em Interactivity & Shortcuts. O Slack trata mensagens que começam com / como comandos dele, então escolha comandos com /pi. Depois instale o app (reinstale se mudar escopos ou eventos) e copie o Bot User OAuth Token (xoxb-...).',
  "channels.wizard.discord.step1Title": "Crie um app no Discord Developer Portal",
  "channels.wizard.discord.step1Body":
    "Abra discord.com/developers/applications, crie um app, ligue Message Content Intent na página Bot e copie o Bot Token.",
  "channels.wizard.discord.step2Title": "Convide o bot para seu servidor",
  "channels.wizard.discord.step2Body":
    "No OAuth2 URL Generator, selecione bot e applications.commands com permissões de mensagem, e abra o link para adicionar o bot.",
  "channels.field.telegramToken": "Bot Token",
  "channels.field.telegramTokenPlaceholder": "ex.: 123456:ABC-DEF...",
  "channels.field.feishuAppId": "App ID",
  "channels.field.feishuAppSecret": "App Secret",
  "channels.field.feishuLark": "Usar o Lark internacional",
  "channels.field.dingtalkClientId": "AppKey (Client ID)",
  "channels.field.dingtalkClientSecret": "AppSecret (Client Secret)",
  "channels.field.wecomBotId": "Bot ID",
  "channels.field.wecomSecret": "Secret",
  "channels.field.slackBotToken": "Bot Token (xoxb-)",
  "channels.field.slackAppToken": "App-Level Token (xapp-)",
  "channels.field.discordToken": "Bot Token",
  "channels.failure.credentials_invalid":
    "O ID ou o segredo está errado. Copie de novo no console da plataforma.",
  "channels.failure.permission_missing":
    "Falta uma permissão ao bot. Ative no console como o guia mostra e tente de novo.",
  "channels.failure.app_not_published":
    "O app ainda não tem versão publicada. Publique no console da plataforma e tente de novo.",
  "channels.failure.network_unreachable":
    "Não foi possível acessar os servidores do {platform}. Verifique a rede ou o proxy.",
  "channels.failure.rate_limited":
    "O {platform} está limitando a velocidade de envio. Normaliza sozinho.",
  "channels.failure.taken_by_other_computer":
    "Outro computador está conectado a este bot. Só um por vez.",
  "channels.failure.session_expired": "A sessão expirou. Reconecte para continuar.",
  "channels.failure.platform_unavailable":
    "O {platform} está temporariamente indisponível. O b4dRoBot tenta de novo sozinho.",
  "channels.failure.unsupported": "O adaptador do {platform} ainda não está ativado nesta versão.",
  "channels.failure.secrets_unavailable":
    "Não foi possível ler o chaveiro do sistema. Desbloqueie e tente de novo.",
  "channels.failure.internal": "Algo deu errado na conexão. Tente de novo.",
  "channels.retry": "Tentar de novo",
  "channels.pairing.title": "Esperando você",
  "channels.pairing.section": "Esperando você · {count}",
  "channels.pairing.hint":
    "Confira se o código é o mesmo que a pessoa recebeu no {platform} antes de permitir.",
  "channels.pairing.detail":
    "Código de pareamento {code} · válido por mais {minutes} minutos. Confira se é o mesmo que a pessoa recebeu.",
  "channels.pairing.ownerNote":
    "Pedido de dono · {platform} · todos os Bots e grupos, pode aprovar se permitido",
  "channels.pairing.authorizedNote": "Pedido de acesso · {platform} · só o RoBot se permitido",
};

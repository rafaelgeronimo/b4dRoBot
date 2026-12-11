import type { TranslationKey } from "../zh.ts";

export const part04: Partial<Record<TranslationKey, string>> = {
  "managed.main": "Projeto principal · Só visualização",
  "managed.detached": "Sem branch",
  "managed.review": "Revisar este espaço de forma independente",
  "managed.reviewAction": "Revisar",
  "managed.reviewStarted":
    "Revisão independente iniciada com o escopo fixado no espaço selecionado.",
  "managed.scmHint":
    "Veja mudanças de arquivos nos espaços deste projeto sem trocar a pasta de execução.",
  "managed.otherScope":
    "Espaço de outra conversa: veja e revise aqui; gerencie pela conversa dona.",
  "managed.external":
    "Espaço externo: só ver e revisar; mesclar e apagar não estão disponíveis aqui.",
  "managed.locked": "Este espaço está travado. Libere o uso ativo antes.",
  "managed.unavailable": "A pasta do espaço está indisponível. Veja o estado do worktree do Git.",
  "managed.moreFiles": "Carregar mais arquivos",
  "managed.readError": "Não foi possível ler as mudanças. Tente de novo.",
  "managed.tooManyFiles": "As mudanças passam do limite de leitura. Reduza o escopo antes.",
  "managed.integrateHint":
    "Mescla os commits no projeto original, remove a pasta do espaço e mantém o branch. Conflitos ou uso ativo preservam o espaço.",
  "managed.file.modified": "Modificado",
  "managed.file.added": "Adicionado",
  "managed.file.deleted": "Apagado",
  "managed.file.untracked": "Não rastreado",
  "managed.file.typechange": "Tipo mudou",
  "managed.file.conflicted": "Em conflito",
  "managed.empty": "Nenhum espaço separado ainda.",
  "managed.create": "Criar espaço",
  "managed.bind": "Vincule a pasta principal deste tópico / grupo",
  "managed.view": "Ver alterações",
  "managed.changedFiles": "Mudanças de arquivos",
  "managed.noChanges": "Nenhuma mudança sem commit",
  "managed.allChanges": "Ver todas as mudanças",
  "managed.commitIntegrate": "Commit, mesclar no projeto e limpar",
  "managed.commitIntegrateHint":
    "Faz commit das mudanças atuais desta tarefa com segurança, mescla no projeto principal e remove a pasta do espaço. O branch fica; conflitos preservam os dois.",
  "managed.integrate": "Mesclar na origem e limpar",
  "managed.createdUnbound": "Espaço criado. A pasta de execução continua como estava.",
  "managed.destination": "Destino da integração · Projeto original",
  "managed.current": "Espaço em visualização",
  "managed.commitFirst":
    "Este espaço tem arquivos sem commit ou não tratados. Faça commit ou limpe antes; a integração leva só commits.",
  "managed.sourceDirty":
    "O projeto de origem tem arquivos sem commit ou não tratados. Resolva antes.",
  "managed.returnToSource": "Volte o tópico para o projeto de origem para criar outro espaço.",
  "managed.remove": "Limpar espaço",
  "managed.confirm": "Confirmar",
  "managed.cancel": "Cancelar",
  "managed.refresh": "Atualizar",
  "managed.recover": "Verificar estado interrompido",
  "managed.more": "Carregar mais",
  "managed.hint":
    "Criado em .b4drobot/wt/ do projeto. Veja mudanças de vários espaços sem trocar a pasta de execução. Usa exclusões locais do Git sem mudar o .gitignore. Só arquivos com commit entram.",
  "managed.removeHint":
    "Remove a pasta deste espaço e mantém o branch. Precisa estar sem uso e sem arquivos alterados, não rastreados ou ignorados. Commits não mesclados ficam no branch.",
  "managed.loading": "Carregando…",
  "managed.error":
    "A operação não terminou. Confira se as pastas estão paradas, as revisões atuais e as permissões, e tente de novo.",
  "managed.state.creating": "Criando",
  "managed.state.ready": "Pronto",
  "managed.state.integrating": "Integrando",
  "managed.state.removing": "Removendo",
  "managed.state.removed": "Removido",
  "managed.state.interrupted": "Interrompido; precisa verificar",
  "managed.state.conflict": "Conflito",
  "checkpoint.title": "Checkpoints de arquivos",
  "checkpoint.empty": "Nenhum checkpoint de arquivo ainda.",
  "checkpoint.create": "Manter o checkpoint desta execução",
  "checkpoint.otherRoot": "Este arquivo está em outra pasta. Selecione aquela pasta antes.",
  "checkpoint.chooseRoot":
    "Escolha uma pasta para reverter as mudanças deste turno (restaure cada pasta separadamente)",
  "checkpoint.restore": "Reverter arquivos selecionados",
  "checkpoint.confirmHint":
    "Reverte só quando os arquivos atuais ainda batem com o conteúdo final da execução. Os originais ficam numa pasta de recuperação. Comandos, estado do Git e efeitos externos não são desfeitos.",
  "checkpoint.coverage":
    "Mudanças por comandos, registros antigos e arquivos sem snapshot completo são só visualização.",
  "checkpoint.select": "Selecionar arquivos restauráveis",
  "checkpoint.details": "Ver arquivos",
  "checkpoint.partial": "Restaurável em parte",
  "checkpoint.available": "Restaurável",
  "checkpoint.expired": "Expirado",
  "checkpoint.done": "Revertido",
  "checkpoint.conflict": "Alguns arquivos não foram restaurados",
  "checkpoint.interrupted": "Interrompido; veja o diário de recuperação",
  "checkpoint.recover": "Ver diário de recuperação",
  "checkpoint.resume": "Retomar reversão incompleta",
  "checkpoint.operations": "Histórico de reversões",
  "checkpoint.recoveryPath": "Arquivos originais guardados em",
  "docker.title": "Docker local",
  "docker.disabled": "Desligado",
  "docker.risk":
    "Alto privilégio: o Docker pode montar pastas do computador, ler e escrever fora do espaço de trabalho e usar redes fora da lista de domínios. Desligado por padrão.",
  "docker.mac":
    "Só o socket local escolhido é aberto para este comando em primeiro plano. Exige aprovação toda vez, mesmo com aprovação automática.",
  "docker.linux":
    "O cliente Docker roda direto por um canal dedicado, sem isolamento, sem abrir todos os sockets Unix nem executar um shell no computador. Exige aprovação toda vez. O Docker Engine usa o socket do sistema; endpoints rootless personalizados ainda não são suportados.",
  "docker.windows":
    "Atenção: comandos Docker não são isolados. Exigem aprovação toda vez, mesmo com aprovação automática; Nunca continua negando.",
  "docker.lifecycle":
    "Só um comando docker em primeiro plano com argumentos literais é suportado. Desligar o acesso bloqueia comandos futuros; não para contêineres existentes nem remove volumes.",
  "docker.confirm":
    "Entendo que o Docker pode ultrapassar os limites de isolamento do espaço de trabalho e da rede.",
  "docker.enable": "Confirmar e ativar",
  "facts.value.docker_access":
    "O Docker acessa arquivos e redes do computador fora do espaço de trabalho; revogar não para contêineres nem remove volumes",
  "facts.value.docker_unisolated":
    "Este cliente Docker não é isolado; o canal dedicado roda o Docker direto, não um shell do computador",
  "ssh.refresh": "Atualizar",
  "ssh.status.ready": "Pronto",
  "conversationImport.title": "Importar de outra IA",
  "conversationImport.chooseSource":
    "Escolha uma origem. A prévia e a importação rodam neste computador. Se ligar a destilação de memórias, o modelo mostrado na estimativa processa as conversas escolhidas.",
  "conversationImport.sources": "Origens de importação",
  "conversationImport.group.consumer": "Chats de IA populares",
  "conversationImport.group.coding": "Ferramentas de código locais",
  "conversationImport.group.codingSummary": "Claude Code, Codex, Cursor, OpenCode, Antigravity",
  "conversationImport.source.chatgpt": "ChatGPT",
  "conversationImport.source.claude": "Claude",
  "conversationImport.source.claude-code": "Claude Code",
  "conversationImport.source.codex": "Codex",
  "conversationImport.source.cursor": "Cursor",
  "conversationImport.source.opencode": "OpenCode",
  "conversationImport.source.antigravity": "Antigravity",
  "conversationImport.source.gemini": "Gemini",
  "conversationImport.source.fixture": "Dados de teste",
  "conversationImport.sourceNote.chatgpt":
    "Conversas (.zip ou .json). ZIPs também podem ter memórias e instruções personalizadas.",
  "conversationImport.sourceNote.claude":
    "Conversas (.zip ou .json). ZIPs também podem ter projetos e memórias.",
  "conversationImport.sourceNote.claude-code":
    "Este computador · Conversas, memória, notas de projeto",
  "conversationImport.sourceNote.codex": "Este computador · Conversas, memória, notas de projeto",
  "conversationImport.sourceNote.cursor": "Este computador · Conversas e regras de projeto",
  "conversationImport.sourceNote.opencode": "Este computador · Conversas, notas de projeto",
  "conversationImport.sourceNote.antigravity": "Este computador · Conversas, notas de projeto",
  "conversationImport.sourceNote.gemini": "Google Takeout (.zip ou .json) · Conversas",
  "conversationImport.exportGuide.title": "Como exportar do {source}",
  "conversationImport.exportGuide.chatgpt":
    "1. Abra o ChatGPT na web → clique no seu perfil → Settings → Data controls → Export data.\n2. Baixe o .zip do e-mail (se o Safari descompactou, escolha o conversations.json direto; se a exportação veio em partes numeradas como conversations-000.json, importe uma de cada vez).",
  "conversationImport.exportGuide.claude":
    "1. Abra o Claude na web → clique no seu perfil → Settings → Privacy → Export data.\n2. Baixe o .zip do e-mail (se o Safari descompactou, escolha o conversations.json direto).",
  "conversationImport.exportGuide.gemini":
    "1. Abra o Google Takeout → clique em “Desmarcar tudo”, marque só “Minha atividade” → clique em “Todos os dados de atividade incluídos” e deixe só “Apps do Gemini”.\n2. Clique em “Vários formatos”, mude a atividade de HTML para JSON, depois crie e baixe a exportação.\n3. Escolha abaixo o .zip baixado ou o .json extraído.",
  "conversationImport.exportGuide.openLink.chatgpt": "Abrir ChatGPT",
  "conversationImport.exportGuide.openLink.claude": "Abrir Claude",
  "conversationImport.exportGuide.openLink.gemini": "Abrir Google Takeout",
  "conversationImport.exportGuide.openLinkError":
    "Não foi possível abrir o navegador. Confira o navegador padrão e tente de novo.",
  "conversationImport.localHintPlain":
    "Clique em “Listar conversas” para escolher conversas, memórias ou notas de projeto do {source}, ou escolha um arquivo local.",
  "conversationImport.localHintAdvancedToggle": "Avançado: locais comuns dos arquivos",
  "conversationImport.exportFilter": "Arquivos exportados (ZIP, JSON)",
  "conversationImport.pickExport": "Escolher arquivo exportado…",
  "conversationImport.pickLocal": "Escolher arquivo local…",
  "conversationImport.listConversations": "Listar conversas",
  "conversationImport.listTitle": "Conversas do {source}",
  "conversationImport.listIntro":
    "Selecione conversas para importar (até {max}), ou inclua memória e regras de projeto.",
  "conversationImport.listIntroMemoryOnly":
    "Selecione conversas para importar (até {max}), ou inclua memória.",
  "conversationImport.listIntroRulesOnly":
    "Selecione conversas para importar (até {max}), ou inclua regras de projeto.",
  "conversationImport.listIntroChatsOnly": "Selecione conversas para importar (até {max}).",
  "conversationImport.listClaudePrivacy":
    "Para listar conversas do Claude Code, o b4dRoBot lê o início dos arquivos neste computador. Procura a pasta de trabalho e usa uma linha das suas mensagens como título quando houver. A prévia lê as conversas selecionadas.",
  "conversationImport.listSearch": "Buscar títulos ou projetos…",
  "conversationImport.listEmpty": "Nenhuma conversa encontrada.",
  "conversationImport.listNoMatch": "Nenhuma conversa correspondente.",
  "conversationImport.listCount": "{total} conversas · {selected} / {max} selecionadas",
  "conversationImport.listClear": "Limpar seleção",
  "conversationImport.listInProgress": "Em andamento",
  "conversationImport.listMore": "Carregar mais",
  "conversationImport.listBack": "Voltar",
  "conversationImport.listNext": "Pré-visualizar importação",
  "conversationImport.includeLocalMemory": "Incluir memória do {source}",
  "conversationImport.includeLocalMemoryNote":
    "Revise o destino de cada item antes de importar (Sobre você, um projeto ou um Bot)",
  "conversationImport.includeProjectRules": "Incluir regras de projeto",
  "conversationImport.includeProjectRulesNote":
    "Procura notas de projeto nas pastas de trabalho e mostra o que será escrito antes de importar",
  "conversationImport.cannotExport.no_load_session":
    "Este agente não exporta o conteúdo das conversas",
  "conversationImport.cannotExport.agent_unavailable":
    "O CLI do {source} não foi encontrado, então o conteúdo não pode ser exportado agora (você ainda importa regras de projeto ou escolhe um arquivo).",
  "conversationImport.cannotExport.agent_unconfirmed":
    "Confirme a execução do {source} nos ajustes de Agentes externos antes de exportar o conteúdo.",
  "conversationImport.cannotExport.unsupported":
    "Exportar conversas do {source} não é suportado neste dispositivo.",
  "conversationImport.pickHint.claude-code":
    "Clique em “Listar conversas” para escolher sessões, memória e CLAUDE.md, ou escolha uma sessão em {path}, o CLAUDE.md de um projeto ou {notes}.",
  "conversationImport.pickHint.codex":
    "Clique em “Listar conversas” para escolher sessões, memória e AGENTS.md, ou escolha uma sessão em {path}, ou o AGENTS.md de um projeto.",
  "conversationImport.pickHint.cursor":
    "Clique em “Listar conversas” para escolher chats e regras, ou escolha uma transcrição em {path}, o .cursorrules de um projeto ou {rule}.",
  "conversationImport.pickHint.opencode":
    "Clique em “Listar conversas” para escolher sessões do OpenCode e regras de projeto, ou escolha {path} ou o AGENTS.md de um projeto.",
  "conversationImport.pickHint.antigravity":
    "Clique em “Listar conversas” para escolher sessões do Antigravity e regras de projeto, ou escolha o GEMINI.md de um projeto.",
  "conversationImport.preview": "Prévia da importação",
  "conversationImport.topicSource": "Importado do {source}",
  "conversationImport.importedTopic": "Conversa importada",
  "conversationImport.emptyTopic": "Não há mensagens neste tópico importado.",
  "conversationImport.dateRange": "{from} até {through}",
  "conversationImport.sourceExport": "Exportação de dados do {source}",
  "conversationImport.sourceLocal": "{source} · este computador",
  "conversationImport.readLocally": "Prévia gerada neste computador",
  "conversationImport.tab.projects": "Projetos",
  "conversationImport.tab.memories": "Memórias",
  "conversationImport.tab.chats": "Conversas",
  "conversationImport.tab.role": "Papel",
  "conversationImport.projectsHint": "Cada projeto ganha uma pasta de trabalho e um Bot",
  "conversationImport.projectChats": "{count} conversas",
  "conversationImport.projectKnowledge": "Arquivos de conhecimento: {count}",
  "conversationImport.unnamedProject": "Projeto do ChatGPT {n}",
  "conversationImport.unnamedProjectOther": "Projeto sem nome {n}",
  "conversationImport.longMessages":
    "{count} mensagens longas mantêm o começo no tópico; o texto completo é salvo como anexo.",
  "conversationImport.folderHomeNote": "Nenhuma pasta nova e nenhuma nota de projeto escrita",
  "conversationImport.agentsNeedsFolder": "Escolha uma pasta de trabalho para salvar as notas",
  "conversationImport.history.title": "Importações anteriores",
  "conversationImport.history.hint": "Importações concluídas podem ser desfeitas aqui",
  "conversationImport.history.label": "{source} · {date}",
  "conversationImport.history.files": "Notas de projeto: {count}",
  "conversationImport.history.undo": "Desfazer",
  "conversationImport.history.more": "Carregar mais",
  "conversationImport.undoConfirm.title": "Desfazer importação?",
  "conversationImport.undoConfirm.intro": "Isto vai desfazer o lote importado do {source}.",
  "conversationImport.undoConfirm.chats":
    "Remover {messages} mensagens importadas e anexos, e apagar tópicos importados que nunca foram continuados",
  "conversationImport.undoConfirm.continued":
    "Tópicos continuados mantêm as mensagens enviadas depois da importação.",
  "conversationImport.undoConfirm.memories": "Remover memórias importadas ({count})",
  "conversationImport.undoConfirm.notes":
    "Remover notas importadas de {count} arquivos de notas (AGENTS.md), mantendo os que você editou",
  "conversationImport.undoConfirm.folders":
    "Remover as {count} pastas criadas por esta importação que ainda estiverem vazias",
  "conversationImport.undoConfirm.role": "Restaurar o papel anterior do Bot",
  "conversationImport.includeProject": "Importar o projeto “{name}”",
  "conversationImport.projectBot": "Bot de “{name}”",
  "conversationImport.into": "Para dentro de",
  "conversationImport.to": "Para",
  "conversationImport.folderMenu": "Escolher pasta de trabalho",
  "conversationImport.folderNew": "Nova {path}",
  "conversationImport.folderCreate": "Criada ao importar",
  "conversationImport.folderExists": "Esta pasta já existe",
  "conversationImport.folderSource": "Pasta do próprio projeto",
  "conversationImport.folderUsed": "Pastas de trabalho em uso",
  "conversationImport.folderPick": "Escolher outra pasta…",
  "conversationImport.agentsNew": "Novas notas de projeto (AGENTS.md)",
  "conversationImport.agentsAppend": "Adicionar {count} linhas às notas de projeto (AGENTS.md)",
  "conversationImport.agentsUnchanged":
    "Já está nas notas de projeto (AGENTS.md), nada a adicionar",
  "conversationImport.agentsChecking": "Preparando notas de projeto…",
  "conversationImport.agentsFailed": "Não foi possível preparar notas aqui; tente outra pasta",
  "conversationImport.agentsConfirmed": "Confirmado, escrito ao importar",
  "conversationImport.viewContent": "Ver",
  "conversationImport.viewChanges": "Ver alterações",
  "conversationImport.hideDiff": "Ocultar",
  "conversationImport.create.folder": "pasta nova, criada também",
  "conversationImport.create.file": "arquivo novo",
  "conversationImport.confirmWrite": "Está certo, pode escrever",
  "conversationImport.writeLogged": "A escrita é registrada no log de atividade",
  "conversationImport.prefTitle": "Preferências e hábitos",
  "conversationImport.layerSummary":
    "Sempre ativas {resident} (vão em toda conversa) · Referência {reference} (usadas quando a conversa toca no assunto)",
  "conversationImport.groupAboutYou": "Sobre você (todo Bot pode usar) · {count}",
  "conversationImport.groupBot": "Para {name} · {count}",
  "conversationImport.groupProject": "Projeto · {name} (qualquer Bot nesta pasta) · {count}",
  "conversationImport.projectsMenu": "Projetos",
  "conversationImport.projectMemoryNote":
    "Memória do projeto: qualquer Bot que trabalhe nesta pasta pode usar",
  "conversationImport.moveGroup": "Mover tudo para",
  "conversationImport.moveGroupLabel": "Mover toda memória de “{target}” para outro lugar",
  "conversationImport.groupSpace": "Restam: {resident} · {reference}",
  "conversationImport.spaceResident": "{entries} sempre ativas",
  "conversationImport.spaceResidentChars": "{entries} sempre ativas ({chars} caracteres restantes)",
  "conversationImport.spaceReference": "{entries} de referência",
  "conversationImport.spaceReferenceChars":
    "{entries} de referência ({chars} caracteres restantes)",
  "conversationImport.layerResident": "Sempre ativa",
  "conversationImport.layerReference": "Referência",
  "conversationImport.layerSwitch": "Sempre ativa ou referência",
  "conversationImport.residentNoRoom":
    "Não cabe na memória sempre ativa: {target} tem {entries} notas e {chars} caracteres restantes. Mova antes outra para referência.",
  "conversationImport.movedToReference":
    "Sem espaço em sempre ativas, então será salva como referência",
  "conversationImport.referenceSkipped":
    "A memória de referência também está cheia, então esta não será importada",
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
  "media.batch.title": "Geração de imagens em lote",
  "media.compare.title": "Comparação de modelos de imagem",
  "media.multi.summary": "{images} imagens geradas · {success}/{total} pedidos deram certo",
  "media.multi.item": "Pedido {index}",
  "media.multi.failure": "Falhou: {code}",
  "media.multi.failureGeneric": "A geração falhou; veja os detalhes no log",
  "media.multi.actionModels": "Verificar modelos e chaves",
  "media.multi.actionLogs": "Ver registros de atividade",
  "media.multi.imageCount": "Imagens pedidas",
  "media.multi.workflowCount": "Execuções do fluxo (a quantidade de imagens é definida pelo fluxo)",
  "media.multi.size": "Tamanho pedido",
  "media.multi.ratio": "Proporção pedida",
  "media.multi.cost": "Custo estimado",
  "media.multi.costUnknown": "Custo desconhecido",
  "media.multi.send":
    "Os prompts e imagens de referência serão enviados aos serviços de modelo listados.",
  "media.attachmentRetained": "Imagem original mantida como anexo.",
  "media.deliveryUnknown": "Salvamento na pasta de trabalho não confirmado.",
  "media.retrySaveOnly": "Tentar só salvar",
  "media.resendExisting": "Reenviar imagem original",
  "media.noRegeneration":
    "Salvar ou reenviar usa a imagem original, sem gerar de novo nem cobrar de novo.",
  "media.reusePending": "Processando a imagem original. Confirme no cartão de aprovação se pedido.",
  "media.reuseUnconfirmed":
    "Conclusão não confirmada. Veja o estado; a imagem não será gerada de novo.",
  "media.recheckReuse": "Verificar status",
  "media.reuseFailed": "Não dá para reusar esta imagem. Confira dono, conexão ou permissões.",
  "media.delivery.saved": "Salvo",
  "media.delivery.failed": "Falha ao salvar",
  "media.delivery.denied": "Salvamento negado",
  "media.delivery.cancelled": "Salvamento cancelado",
  "media.delivery.needs_verification": "O salvamento precisa de verificação",
  "media.deliveryError.permission_denied": "Permissão de escrita negada",
  "media.deliveryError.cancelled": "Operação cancelada",
  "media.deliveryError.workspace_changed":
    "A pasta de trabalho foi movida, substituída ou não pôde ser verificada",
  "media.deliveryError.file_conflict": "O destino já existe ou mudou",
  "media.deliveryError.file_failed": "A escrita do arquivo falhou",
  "media.deliveryError.attachment_invalid": "O anexo gerenciado não pode ser lido com segurança",
  "media.deliveryError.receipt_failed": "Não foi possível confirmar o recibo de escrita",
  "media.deliveryError.internal": "Não foi possível confirmar o estado do salvamento",
  "media.autoMode":
    "Use primeiro as imagens anexadas ou citadas; senão, edita a última imagem do tópico, ou gera uma nova se não houver.",
  "media.routineReferencesUnsupported":
    "Este modelo não roda rotinas sem referências. Escolha um com texto para imagem.",
  "media.audit.operation": "Gerar imagem",
  "media.audit.started": "Geração de imagem iniciada · {provider} · {model}",
  "media.audit.finished": "Geração de imagem concluída · {provider} · {model}",
  "media.audit.replacementDeclined": "Pedido de imagem pago recusado · {provider} · {model}",
  "media.audit.unknownModel": "Modelo de geração desconhecido",
  "media.audit.references": "Imagens de referência",
  "media.audit.outputs": "Imagens geradas",
  "media.audit.unknownResult": "Resultado não confirmado",
  "media.duplicateModelId":
    "Modelos de texto e de imagem precisam de IDs diferentes. Remova os só de imagem do catálogo de texto.",
  "media.error.permission_denied":
    "Este pedido de imagem não pôde ser concluído. Veja os detalhes em Atividade.",
  "media.error.approvalDeclined":
    "Você recusou este pedido de imagem pago. Nenhum pedido de geração foi enviado.",
  "media.error.replacementApprovalDeclined":
    "O b4dRoBot tentou outro modelo antes. Você recusou o pedido pago para o modelo substituto, então nada foi enviado a ele.",
  "media.error.replacementApprovalDetails":
    "O b4dRoBot tentou enviar o pedido a {attemptedModel}. Você recusou o pedido pago para {replacementModel}, então nada foi enviado a ele.",
  "media.error.auth_failed": "A chave é inválida ou expirou",
  "media.error.billing": "Crédito insuficiente",
  "media.error.network": "Não foi possível conectar ao serviço de imagem",
  "media.error.rate_limited": "Pedidos demais. Tente mais tarde",
  "media.error.quota_exhausted": "A cota de uso do modelo foi atingida",
  "media.error.provider_error": "O serviço de imagem não concluiu o pedido",
  "media.error.provider_overloaded": "O serviço de imagem está sobrecarregado",
  "media.error.provider_rejected": "O serviço de imagem recusou o pedido",
  "media.error.aborted": "Parado",
  "media.error.image_timeout": "O serviço de imagem demorou demais",
  "media.error.image_url_unavailable": "O link da imagem é inválido ou não pôde ser baixado",
  "media.error.image_unsupported": "O modelo não suporta este modo de imagem",
  "media.error.no_model": "Nenhum modelo de imagem disponível",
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
  "media.category": "Categoria do Bot",
  "media.category.chat": "Bot de texto",
  "media.category.image": "Bot de imagem",
  "media.textBots": "Bots de texto",
  "media.imageBots": "Bots de imagem",
  "media.groups": "Grupos",
  "media.noGroups": "Nenhum grupo encontrado",
  "media.categoryFixed":
    "A categoria é fixa depois de criar. Cada pedido escolhe o modo conforme as imagens de referência.",
  "media.mode": "Modo de imagem",
  "media.mode.text-to-image": "Texto para imagem",
  "media.mode.image-to-image": "Imagem para imagem",
  "media.model": "Modelo de geração",
  "media.noModels":
    "Nenhum modelo configurado suporta este modo. Configure modelos e credenciais antes. Assinaturas ChatGPT mostram modelos de imagem só quando a conta tem a ferramenta de imagem da Responses; senão use a API OpenAI, Google AI ou Vertex AI.",
  "media.defaults": "Uma imagem por padrão; os outros parâmetros usam o padrão do serviço.",
  "media.experimental": "Compatibilidade experimental · disponibilidade não verificada",
  "media.modeMismatch":
    "O modelo atual não suporta esta entrada. Escolha um compatível; modelos nunca são trocados sozinhos.",
  "media.coordinator":
    "Bots de imagem podem ser membros. O coordenador precisa ser um Bot de texto.",
  "media.imageOnly": "Pedidos de imagem aceitam só imagens de referência. Remova os outros anexos.",
  "media.referenceRequired": "Imagem para imagem precisa de pelo menos uma imagem de referência.",
  "media.switchEdit":
    "Texto para imagem não aceita anexos de referência. Mude para imagem para imagem no perfil.",
  "media.steerUnsupported":
    "A geração de imagem não pode ser redirecionada. Seu rascunho foi mantido; coloque outra geração na fila.",
  "media.next": "Próxima geração independente",
  "media.nextHint": "Gera separadamente deste rascunho depois que a geração atual terminar.",
  "media.imageApi": "API de imagem",
  "media.imageApi.none": "Geração de imagem desativada",
  "media.imageApi.openai-images": "Compatível com OpenAI Images",
  "media.imageApi.google-images": "Compatível com Google Images",
  "media.imageApi.openrouter-images": "Compatível com OpenRouter Images",
  "media.imageApi.codex-images": "ChatGPT Images (assinatura)",
  "media.imageApi.seedream-images": "Volcengine Ark Seedream",
  "media.imageApi.dashscope-images": "Alibaba Cloud DashScope Images",
  "media.imageApi.xai-images": "xAI Grok Imagine",
  "media.imageApi.comfyui-images": "Fluxo ComfyUI",
  "media.provider.seedream": "Volcengine Ark Seedream",
  "media.provider.dashscope": "Alibaba Cloud DashScope Images",
  "media.provider.xai": "xAI Grok Imagine",
  "media.provider.comfyui": "Fluxos locais do ComfyUI",
  "media.comfyHint":
    "Importe um JSON confiável no formato API. As entradas dos nós podem usar {{prompt}}, {{seed}}, {{width}}, {{height}} e {{image}}. Fluxos com {{image}} exigem uma imagem de referência. Remova credenciais do fluxo antes de importar.",
  "media.xaiEditHint":
    "Grok Imagine Image 2.0 aceita até 5 imagens de referência. Modelos Imagine antigos editam uma só imagem. Edição com máscara não está disponível.",
};

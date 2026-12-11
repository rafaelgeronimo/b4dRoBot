import type { TranslationKey } from "../zh.ts";

export const part04: Partial<Record<TranslationKey, string>> = {
  "execution.append": "Enviar atualização",
  "execution.stopTask": "Parar",
  "execution.stoppingHint": "Parando; esperando o comando atual terminar…",
  "execution.verifySideEffects": "Conferi; pode continuar",
  "execution.resumeTask": "Continuar",
  "execution.taskHistory": "Histórico interno de execução",
  "execution.noHistory": "Nenhum histórico de conversa ainda.",
  "execution.taskRequest": "Entrada da tarefa",
  "execution.taskReply": "Resposta da execução",
  "execution.resultTruncated": "Resumo cortado. Leia a conversa de execução.",
  "execution.limit.activeSeconds": "Segundos ativos",
  "execution.limit.toolCalls": "Chamadas de ferramenta",
  "execution.limit.modelRequests": "Pedidos ao modelo",
  "execution.limit.childTasks": "Total de subtarefas",
  "execution.limit.childConcurrency": "Subtarefas simultâneas",
  "execution.limit.childDepth": "Profundidade das subtarefas",
  "execution.limit.tokens": "Limite de tokens",
  "execution.limit.costUsd": "Teto de custo (USD)",
  "execution.task.queued": "Na fila",
  "execution.task.running": "Executando",
  "execution.task.stopping": "Parando",
  "execution.task.done": "Concluído",
  "execution.task.error": "Falhou",
  "execution.task.aborted": "Parado",
  "execution.task.interrupted": "Interrompido",
  "execution.mode": "Modo de trabalho",
  "execution.owner": "Dono do plano",
  "execution.unknown": "Desconhecido",
  "execution.execute": "Executar",
  "execution.plan": "Só planejar",
  "execution.planHint":
    "Analisa e mantém o plano sem agir. A aprovação automática não passa por cima deste limite.",
  "execution.progress": "Plano · {done}/{total}",
  "execution.progressRunning": "Plano · {current}/{total} em andamento",
  "execution.stepActions": "Ações para {title}",
  "execution.expandStep": "Mostrar etapa completa",
  "execution.collapseStep": "Mostrar menos",
  "execution.empty": "Nenhum plano ainda. Peça ao Bot para listar as etapas.",
  "execution.error": "Status do plano indisponível. Tente de novo.",
  "execution.conflict":
    "Os ajustes ou o plano mudaram em outro lugar. Tente de novo para carregar a versão atual.",
  "execution.pending": "A fazer",
  "execution.in_progress": "Em andamento",
  "execution.done": "Concluído",
  "execution.cancelled": "Cancelado",
  "execution.stepStatus": "Status de {title}",
  "execution.auditMode": "Modo de trabalho do tópico alterado",
  "execution.auditTodo": "Plano do tópico atualizado",
  "execution.auditPause": "Execução do plano pausada; etapas incompletas mantidas",
  "execution.auditContinuationLimited": "Continuação automática parou depois de {used} rodadas",
  "execution.auditTask": "Status da subtarefa mudou",
  "personalTodos.allDay": "Dia inteiro",
  "personalTodos.from": "De {name}",
  "personalTodos.actions": "Ações de afazeres",
  "personalTodos.list": "Lista",
  "personalTodos.calendar": "Agenda",
  "personalTodos.previous": "Mês anterior",
  "personalTodos.next": "Próximo mês",
  "personalTodos.today": "Hoje",
  "personalTodos.monthStats": "{open} abertos neste mês · {late} atrasados",
  "personalTodos.monthDone": "{count} feitos",
  "personalTodos.show": "Mostrar",
  "personalTodos.doneSection": "Concluídos {count}",
  "personalTodos.emptyDay": "Nenhum afazer neste dia.",
  "personalTodos.newDay": "Adicionar um afazer neste dia",
  "personalTodos.upcoming": "Próximos 7 dias",
  "personalTodos.undated": "{count} sem data · Veja a lista",
  "personalTodos.time": "Hora (opcional)",
  "personalTodos.end": "Data final (opcional)",
  "personalTodos.invalidEnd": "Escolha um prazo e uma data final no mesmo dia ou depois.",
  "personalTodos.color": "Cor",
  "personalTodos.sticker": "Adesivo (opcional)",
  "personalTodos.none": "Nenhum",
  "personalTodos.color.coral": "Coral",
  "personalTodos.color.apricot": "Damasco",
  "personalTodos.color.lemon": "Limão",
  "personalTodos.color.mint": "Menta",
  "personalTodos.color.sky": "Céu",
  "personalTodos.color.lavender": "Lavanda",
  "personalTodos.color.blossom": "Flor",
  "personalTodos.color.stone": "Pedra",
  "personalTodos.sticker.phone": "Celular",
  "personalTodos.sticker.cake": "Bolo",
  "personalTodos.sticker.plane": "Avião",
  "personalTodos.sticker.pill": "Remédio",
  "personalTodos.sticker.work": "Trabalho",
  "personalTodos.sticker.home": "Casa",
  "personalTodos.sticker.money": "Dinheiro",
  "personalTodos.sticker.book": "Livro",
  "personalTodos.sticker.run": "Corrida",
  "personalTodos.sticker.heart": "Coração",
  "personalTodos.sticker.star": "Estrela",
  "personalTodos.sticker.meeting": "Reunião",
  "personalTodos.open": "Aberto",
  "personalTodos.empty": "Nenhum afazer pessoal ainda.",
  "personalTodos.new": "Novo afazer",
  "personalTodos.edit": "Editar afazer",
  "personalTodos.title": "Título do afazer",
  "personalTodos.date": "Prazo (opcional)",
  "personalTodos.delete": "Apagar afazer",
  "personalTodos.deleteConfirm": "Apagar este afazer pessoal? Não dá para desfazer.",
  "personalTodos.audit": "Afazer atualizado",
  "personalTodos.tab": "Afazeres pessoais",
  "personalTodos.complete": "Marcar como concluída",
  "personalTodos.reopen": "Reabrir",
  "personalTodos.done": "Concluído",
  "personalTodos.due": "Para {date}",
  "personalTodos.note": "Afazer pessoal do b4dRoBot · Datas não criam notificações de agenda",
  "agentWork.ownFolder": "Pasta própria",
  "agentWork.folderUnavailable": "Pasta indisponível",
  "agentWork.waiting": "Esperando você",
  "agentWork.running": "Executando",
  "agentWork.queued": "Na fila",
  "agentWork.restoreFile": "Selecionar {path} para restaurar",
  "agentWork.restoreRunning": "Restaurando…",
  "agentWork.limitOf": "limite {limit}",
  "agentWork.restoreIntent": "Intenção de restaurar guardada; verificação pendente",
  "agentWork.readPlan": "Ler plano",
  "agentWork.updatePlan": "Atualizar plano",
  "agentWork.spawnTask": "Delegar subtarefa",
  "agentWork.messageTask": "Atualizar subtarefa",
  "agentWork.waitTask": "Ver progresso da subtarefa",
  "agentWork.cancelTask": "Parar subtarefa",
  "agentWork.startReview": "Iniciar revisão somente leitura",
  "agentWork.planBlocked": "Pulado no modo Só planejar",
  "agentWork.backToChanges": "Voltar às Alterações",
  "agentWork.workspaceUnavailable":
    "É preciso um repositório Git com um commit para um espaço separado.",
  "agentWork.namedPlan": "Plano de {name}",
  "agentWork.local": "Neste computador",
  "agentWork.remote": "Modelo online",
  "agentWork.locationUnknown": "Local do modelo não confirmado",
  "agentWork.integrateHint":
    "Mesclar só revisões com commit, voltar à origem e remover este espaço, mantendo o branch. Arquivos sem commit, histórico divergente ou outras referências preservam o espaço com explicação.",
  "agentWork.planHint": "Só planejar: ler e analisar sem mudar arquivos nem rodar comandos",
  "agentWork.executeInstead": "Mudar para execução",
  "agentWork.runningChildren": "{count} subtarefas ativas",
  "agentWork.planTitle": "Plano",
  "agentWork.tasks": "Tarefas",
  "agentWork.sidePane": "Barra lateral da conversa",
  "agentWork.backToTasks": "Voltar às tarefas",
  "agentWork.skipStep": "Pular esta etapa",
  "agentWork.inSidePane": "Ver na barra lateral",
  "agentWork.minutes": "Tempo de execução (minutos)",
  "agentWork.invalidRange": "Informe um número válido entre {min} e {max}.",
  "agentWork.invalidField": "Informe um número válido dentro do intervalo.",
  "agentWork.defaults": "Restaurar padrões",
  "agentWork.tools": "Ferramentas",
  "agentWork.requests": "Pedidos ao modelo",
  "agentWork.time": "Tempo de execução",
  "agentWork.duration": "{minutes}min {seconds}s",
  "agentWork.knownCost": "Custo conhecido: USD {cost}",
  "agentWork.unknownCost": "Preço desconhecido em {count} pedidos",
  "agentWork.unknownUsage": "Uso desconhecido em {count} pedidos",
  "agentWork.messageMode": "Como tratar mensagens",
  "agentWork.whileBusy": "Enquanto o Bot está ocupado",
  "agentWork.planDescription": "Ler, analisar e planejar sem mudar nada",
  "agentWork.executeDescription": "Ler e gravar arquivos e rodar comandos dentro das permissões",
  "agentWork.result": "Resultado",
  "agentWork.expandAll": "Mostrar tudo",
  "agentWork.collapse": "Recolher",
  "agentWork.interrupted":
    "Pode ter mudado arquivos ou rodado comandos antes de parar. Veja o histórico e as Alterações antes de continuar.",
  "agentWork.delivered": "Entregue · será visto antes da próxima etapa",
  "agentWork.reviewed": "Revisado",
  "agentWork.reviewStale": "Revisão desatualizada",
  "agentWork.notReviewed": "Ainda não revisado",
  "agentWork.reviewRunning": "Revisão somente leitura em andamento",
  "agentWork.reviewFailed": "Revisão não concluída",
  "agentWork.proofNote": "Estes são resultados observados; o que não foi rodado não passou.",
  "agentWork.reviewAction": "Pedir revisão",
  "agentWork.commandPassed": "Aprovado",
  "agentWork.exitCode": "Código de saída {code}",
  "agentWork.workspaces": "Espaços separados",
  "agentWork.restoreRecords": "Histórico de restauração",
  "agentWork.newWorkspace": "Novo",
  "agentWork.bindQuestion": "Trabalhar neste espaço neste tópico?",
  "agentWork.restoreSelected": "Restaurar {count} arquivos selecionados",
  "agentWork.fileRestored": "Restaurado",
  "agentWork.fileConflict": "O arquivo mudou depois que o Bot o editou, então não foi restaurado.",
  "agentWork.fileInterrupted": "A restauração foi interrompida. Veja o histórico antes.",
  "agentWork.filePending": "Ainda não restaurado",
  "agentWork.selectedElement": "Selecionado: {element}",
  "agentWork.elementFeedback": "Página: {url}\nElemento: {element}\nPosição: {position}",
  "agentWork.debugFeedback": "Página: {url}\nProblemas da página:\n{issues}",
  "agentWork.debugAddAll": "Adicionar à caixa de mensagem",
  "agentWork.unavailable": "Indisponível. Tente de novo.",
  "agentReview.workspaceReviews": "Revisões independentes deste espaço",
  "agentReview.topicReviews": "Revisões independentes neste tópico",
  "agentReview.topicHistory": "Registros de execução neste tópico",
  "agentReview.metadataNotProof":
    "Expanda um registro para ver versão, cobertura e achados. Revisão terminada não é aceite do código atual.",
  "agentReview.historyNotWorkspaceProof":
    "Estes registros antigos do tópico não comprovam execução neste espaço nem no código atual, e não provam que o espaço passou.",
  "agentReview.noWorkspaceReviews": "Nenhuma revisão independente neste escopo ainda.",
  "agentReview.noTopicRecords": "Nenhum outro registro de execução ainda.",
  "agentReview.moreReviews": "Carregar revisões anteriores",
  "agentReview.findingsCount": "{count} achados",
  "agentReview.pageBound": "Mostrando 200 registros.",
  "agentReview.record.screenshot": "Registro de captura de tela",
  "agentReview.record.unverified": "Afirmação não verificada",
  "agentReview.record.review": "Revisão independente antiga",
  "agentReview.findings": "Ver achados deste snapshot (somente leitura)",
  "agentReview.noFindings":
    "Nenhum achado registrado. Isso não garante cobertura completa nem ausência de problemas.",
  "agentReview.historicalFindings": "Comentários de revisão antigos",
  "agentReview.historyCount": "{count} comentários antigos",
  "agentReview.historyExplanation":
    "Estes comentários são de uma versão antiga ou não vinculada. Não provam problemas no código atual. O estado da versão atualiza após commits; peça nova revisão se precisar.",
  "agentReview.legacy": "Comentário de revisão",
  "agentReview.legacyCount": "{count} comentários de revisão",
  "agentReview.legacyClean": "A revisão comum não relatou achados",
  "agentReview.by": "por {name}",
  "agentReview.legacyFix":
    "A seguir há sugestões antigas, não uma revisão da versão atual. Verifique se cada problema ainda existe antes de agir; não trate comentários antigos como fatos verificados.",
  "agentReview.status.commandDone": "Comando encerrado",
  "agentReview.status.commandOther": "O comando não terminou normalmente",
  "agentReview.title": "Evidências de revisão e entrega",
  "agentReview.request":
    "Inicie uma revisão independente somente leitura do código e diff congelados. Relate achados concretos e cobertura omitida; não substitua por autorrevisão.",
  "agentReview.requested":
    "Revisão independente pedida. A evidência aparece quando começar de fato.",
  "agentReview.empty":
    "Nenhuma revisão independente nem evidência de entrega ainda. Comentários comuns não verificam a versão atual.",
  "agentReview.error": "A evidência está temporariamente indisponível. Tente de novo.",
  "agentReview.refresh": "Atualizar evidências",
  "agentReview.check": "Verificar versão atual e disponibilidade",
  "agentReview.independent": "Revisão independente somente leitura",
  "agentReview.version": "Snapshot {hash}",
  "agentReview.coverage": "{files} arquivos capturados · {findings} achados",
  "agentReview.partial":
    "A cobertura está incompleta. Nenhum achado relatado não significa sem problemas.",
  "agentReview.noPass": "A evidência registra observações, não um veredito geral de aceite.",
  "agentReview.unbound": "A versão do código na execução não foi vinculada",
  "agentReview.command": "Comando · código de saída {code}",
  "agentReview.unknown": "desconhecido",
  "agentReview.screenshot": "Ver captura de tela real",
  "agentReview.screenshotAlt": "Captura feita durante a execução",
  "agentReview.redactScreenshot": "Tarjar e exportar",
  "agentReview.redactInstructions":
    "Arraste sobre áreas sensíveis para cobri-las. Revise a captura inteira. O b4dRoBot não identifica todo conteúdo sensível sozinho.",
  "agentReview.redactConfirm": "Revisei a captura inteira e cobri o que quero esconder.",
  "agentReview.redactUndo": "Desfazer a última máscara",
  "agentReview.redactActualSize": "Ver em tamanho real",
  "agentReview.redactFit": "Ajustar ao visualizador",
  "agentReview.redactSave": "Salvar PNG com máscaras",
  "agentReview.redactUnavailable":
    "A exportação falhou. A captura pode ter mudado, expirado ou estar ilegível.",
  "agentReview.unavailable": "A origem está indisponível ou expirou",
  "agentReview.unverified": "Não verificado: {label}",
  "agentReview.more": "Carregar evidências anteriores",
  "agentReview.status.capturing": "Congelando snapshot",
  "agentReview.status.queued": "Esperando subtarefa",
  "agentReview.status.running": "Revisando",
  "agentReview.status.done": "Revisão terminada",
  "agentReview.status.error": "A revisão falhou",
  "agentReview.status.aborted": "Parado",
  "agentReview.status.interrupted": "Interrompido",
  "agentReview.freshness.checking": "Versão atual não verificada",
  "agentReview.freshness.current": "Batia com o snapshot na última verificação",
  "agentReview.freshness.stale": "O código mudou; a revisão está desatualizada",
  "agentReview.freshness.unavailable": "Não foi possível verificar a versão",
  "checkpoint.waitForRun": "Esta execução ainda está ativa. Veja o checkpoint depois que terminar.",
  "checkpoint.noReceipt":
    "Esta execução não tem checkpoint automático. Os arquivos são só para visualização.",
  "checkpoint.noFiles": "Não há arquivos para restaurar nesta execução.",
  "checkpoint.allRestored": "Todas as mudanças de arquivos desta execução foram restauradas.",
  "checkpoint.noRestorable":
    "Esta execução não tem snapshots completos. Os arquivos podem ser vistos, mas não restaurados.",
  "checkpoint.skip.checkpoint_bytes_quota":
    "Nenhum checkpoint guardado: os snapshots passaram de 32 MiB.",
  "checkpoint.skip.project_items_quota":
    "Nenhum checkpoint guardado: os novos snapshots passariam do limite de 500 arquivos do projeto.",
  "checkpoint.skip.snapshot_unavailable":
    "Nenhum checkpoint guardado: os snapshots não estavam disponíveis.",
  "checkpoint.skip.authority_changed":
    "Nenhum checkpoint guardado: a pasta ou as permissões mudaram.",
  "checkpoint.skip.capture_interrupted": "Nenhum checkpoint guardado: a captura foi interrompida.",
  "checkpoint.skip.capture_failed": "Nenhum checkpoint guardado: a captura não terminou.",
  "checkpoint.restoreReason.file_changed":
    "O arquivo mudou depois que o Bot o editou, então não foi restaurado.",
  "checkpoint.restoreReason.file_in_use":
    "O arquivo está aberto em outro programa. Feche e tente de novo, ou salve uma cópia.",
  "checkpoint.restoreReason.unsafe_path":
    "O caminho do arquivo não passou nas verificações de segurança, então não foi restaurado.",
  "checkpoint.restoreReason.recovery_interrupted":
    "A restauração foi interrompida. Veja antes o diário de recuperação.",
  "checkpoint.fileConflictUnknown": "Este arquivo não foi restaurado. Confira o arquivo atual.",
  "checkpoint.reselectConflict":
    "Verifique e resolva os conflitos e selecione os arquivos de novo para uma nova restauração.",
  "checkpoint.noRestores": "Nenhum histórico de restauração ainda.",
  "checkpoint.retryRequest": "Repetir a restauração original",
  "checkpoint.requestUnconfirmed":
    "O resultado da restauração não está confirmado. Tentar de novo reusa o pedido original para não duplicar.",
  "checkpoint.itemReason.snapshot_missing": "Não há snapshot completo para restaurar.",
  "checkpoint.itemReason.command": "Arquivos mudados por comandos são só visualização.",
  "checkpoint.itemReason.unsafe_path":
    "O caminho do arquivo não passou nas verificações de segurança e não pode ser restaurado.",
  "checkpoint.itemReason.quota":
    "O snapshot passou do limite de retenção e não pode ser restaurado.",
  "errors.managed_git_config_unsafe":
    "O repositório tem filtros ou configurações de Git sem suporte, então a operação não pode ser concluída com segurança.",
  "errors.managed_git_layout_unsupported": "Este formato de repositório Git ainda não é suportado.",
  "errors.managed_git_config_unavailable":
    "Não foi possível ler a configuração do Git com segurança. Confira se o repositório está acessível e tente de novo.",
  "errors.managed_exclude_unsafe":
    "Não é possível atualizar com segurança as exclusões locais do Git. Veja se .git/info/exclude tem links, mudanças simultâneas ou é grande demais.",
  "errors.worktree_creation_missing":
    "A criação não terminou e a pasta do espaço de trabalho sumiu. Crie um novo; o projeto original e o branch existente foram mantidos.",
  "errors.worktree_dirty":
    "O espaço de trabalho ou o projeto de origem tem arquivos alterados, não rastreados ou ignorados. Faça commit ou trate antes de integrar.",
  "errors.worktree_diverged":
    "O projeto principal tem commits mais novos que não estão neste espaço separado, então não dá para mesclar automaticamente. Sincronize ou mescle à mão primeiro.",
  "errors.worktree_stale":
    "A pasta, o commit ou a revisão do espaço de trabalho mudou. Confira e tente de novo.",
  "errors.worktree_source_scope":
    "Integre a partir do projeto original ou de um espaço vinculado a esta conversa.",
  "errors.worktree_bound":
    "O espaço de trabalho ainda está em uso. Desvincule e pare as tarefas relacionadas primeiro.",
  "errors.worktree_integrated_binding_pending":
    "O código foi mesclado na origem, mas a volta não terminou. O espaço foi mantido; pare as tarefas relacionadas e tente mesclar de novo.",
  "errors.worktree_integrated_cleanup_pending":
    "O código foi mesclado e a pasta de origem está ativa, mas a limpeza não terminou. Resolva referências ativas ou arquivos sem commit e tente limpar de novo.",
  "errors.worktree_unmerged_or_dirty":
    "O espaço tem commits não mesclados ou arquivos alterados, não rastreados ou ignorados. Ele foi mantido.",
  "errors.managed_plan_readonly": "O modo só planejar está ativo. Mude para Executar primeiro.",
  "errors.managed_plan_step_merge":
    "Este é o espaço de uma etapa do plano; o b4dRoBot o mescla quando passar nas verificações.",
  "errors.managed_permission_never":
    "As permissões atuais negam esta operação. Confira as permissões de arquivos e comandos deste Bot.",
  "errors.managed_invalid_operation":
    "Operação inválida ou indisponível no momento. Confira e tente de novo.",
  "errors.managed_path_changed": "O estado da pasta mudou. Confira antes de tentar de novo.",
  "errors.managed_platform_unsupported":
    "Esta operação de espaço de trabalho ainda não é suportada neste sistema.",
  "errors.managed_resource_busy":
    "O espaço de trabalho ou um recurso relacionado está em uso. Tente mais tarde.",
  "errors.managed_background_running":
    "Há um comando em segundo plano rodando nesta pasta (um servidor de prévia, por exemplo). Pare-o na conversa e tente de novo.",
  "errors.managed_files_changed":
    "O conteúdo ou estado dos arquivos mudou. Confira os arquivos atuais antes de tentar de novo.",
  "errors.managed_git_unavailable":
    "O Git não está disponível. Confira se está instalado e acessível ao app.",
  "errors.managed_git_failed":
    "A operação do Git não terminou. Confira o estado do repositório e tente de novo.",
  "errors.managed_path_unavailable":
    "Uma pasta necessária está indisponível. Confira se existe e está acessível e tente de novo.",
  "errors.checkpoint_hardlink_unsupported":
    "Não foi possível preparar uma restauração segura neste disco. O arquivo original continua no lugar. Confira espaço livre e acesso de escrita e tente de novo.",
  "errors.checkpoint_cross_device":
    "O projeto e a pasta de recuperação estão em discos diferentes, então não dá para restaurar com segurança.",
  "errors.checkpoint_automatic_only":
    "O checkpoint automático de arquivos ainda não está disponível para esta execução.",
  "managed.resources": "Espaços de trabalho e checkpoints",
  "managed.title": "Espaços separados",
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
  "paths.importNote":
    "Comandos, comandos em segundo plano, Docker e verificações automáticas dividem os caminhos de busca. Só caminhos são importados, sem segredos nem outras variáveis; nenhuma permissão de escrita é dada. Prepare antes a versão do gerenciador de pacotes; as verificações não a instalam.",
  "paths.process": "Ler os caminhos do app",
  "paths.terminal": "Importar do ambiente do terminal…",
  "paths.shellWarning":
    "Isto inicia um shell de login interativo e executa seus arquivos de inicialização (como .zshrc) fora do isolamento. Esses scripts podem ter efeitos. Só o PATH volta, sem outras variáveis; o limite é 5 segundos. Nada roda antes da confirmação.",
  "paths.read": "Confirmar e ler",
  "paths.loading": "Lendo caminhos de comandos…",
  "paths.error":
    "A descoberta falhou ou expirou. Adicione as pastas de ferramentas à mão; as permissões do isolamento não aumentam.",
  "paths.sourceTerminal": "Origem: shell do terminal {shell}. Revise estas pastas antes de salvar.",
  "paths.sourceProcess": "Origem: ambiente de inicialização do app. Revise antes de salvar.",
  "paths.apply": "Confirmar importação dos caminhos",
  "paths.tooMany": "A lista combinada passa de 200 caminhos. Remova antes o que não precisa.",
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
};

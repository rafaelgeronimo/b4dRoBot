import type { TranslationKey } from "../zh.ts";

export const part01: Partial<Record<TranslationKey, string>> = {
  "linuxStartup.advanced": "Avançado",
  "linuxStartup.close": "Fechar",
  "linuxStartup.apparmorDetails":
    'Um administrador pode salvar o perfil abaixo como arquivo novo em /etc/apparmor.d/b4drobot-appimage, rodar sudo apparmor_parser -r /etc/apparmor.d/b4drobot-appimage e reabrir o b4dRoBot do mesmo local. Não sobrescreva arquivos existentes. Se o nome do arquivo ou perfil já estiver em uso, escolha um nome único e use o novo caminho no comando.\n\nabi <abi/4.0>,\ninclude <tunables/global>\nprofile b4drobot-appimage "{appImagePath}" flags=(unconfined) {\n  userns,\n}',
  "linuxStartup.apparmorDebDetails":
    "Peça a um administrador para rodar sudo apparmor_parser -r /etc/apparmor.d/b4drobot. Se o perfil não existir, confira se o AppArmor está instalado, reinstale o b4dRoBot e reabra.",
  "linuxStartup.flagsDetails":
    "Remova opções de inicialização que desligam a proteção do sistema (como --no-sandbox) e a variável ELECTRON_DISABLE_SANDBOX, e reabra o b4dRoBot.",
  "linuxStartup.title": "O b4dRoBot não pode iniciar com segurança",
  "linuxStartup.intro":
    "O b4dRoBot precisa da proteção do sistema para limitar o que os processos do app acessam.",
  "linuxStartup.flags":
    "Os ajustes de inicialização desligam a proteção obrigatória. Reabra o b4dRoBot com os ajustes padrão.",
  "linuxStartup.root": "Saia da sessão de administrador e abra o b4dRoBot com uma conta comum.",
  "linuxStartup.clone":
    "Este computador impede usuários comuns de iniciar a proteção de que o b4dRoBot precisa. Peça a um administrador para ver as instruções avançadas.",
  "linuxStartup.cloneDetails":
    "Peça ao administrador para verificar kernel.unprivileged_userns_clone. Está em 0, o que impede usuários comuns de criar os user namespaces usados para isolar processos. Reabra o b4dRoBot depois que ele resolver conforme as regras de segurança.",
  "linuxStartup.max":
    "O limite do sistema para criar ambientes isolados está em zero. Peça a um administrador para ver as instruções avançadas.",
  "linuxStartup.maxDetails":
    "Peça ao administrador para verificar user.max_user_namespaces. Está em 0, o que impede o sistema de criar os user namespaces usados para isolar processos. Reabra o b4dRoBot depois que ele resolver.",
  "linuxStartup.apparmor":
    "Os ajustes do AppArmor deste computador podem estar impedindo o b4dRoBot de iniciar. Peça ao administrador para ver as instruções avançadas.",
  "linuxStartup.useDeb":
    "No Ubuntu 24.04 ou mais novo, gere o pacote .deb a partir do código e instale. Ele inclui a configuração de segurança deste app.",
  "linuxStartup.apparmorDeb":
    "A configuração de segurança incluída no b4dRoBot pode não estar ativa. Peça ao administrador para ver as instruções avançadas.",
  "linuxStartup.runtime":
    "A proteção do sistema não iniciou. Reabra o b4dRoBot numa sessão de área de trabalho de um usuário comum. Se falhar, peça a um administrador para verificar a segurança do sistema.",
  "memoryGraph.title": "Grafo de memória",
  "memoryGraph.list": "Lista",
  "memoryGraph.all": "Todos os Bots",
  "memoryGraph.aboutYou": "Sobre você",
  "memoryGraph.count": "{notes} notas · {groups} grupos",
  "memoryGraph.empty": "Há poucas notas para mostrar conexões.",
  "memoryGraph.filteredEmpty": "Nenhuma nota neste escopo corresponde aos filtros.",
  "memoryGraph.failed": "O grafo de memória não abriu. Tente de novo ou volte à lista.",
  "memoryGraph.detailFailed": "Não foi possível abrir esta nota.",
  "memoryGraph.noSemantic":
    "Ative Achar memórias pelo sentido para ver conexões entre notas parecidas.",
  "memoryGraph.revision": "Revisão",
  "memoryGraph.source": "Mesma origem",
  "memoryGraph.co_used": "Usadas juntas",
  "memoryGraph.ownership": "Mesmo escopo",
  "memoryGraph.lexical": "Texto parecido",
  "memoryGraph.semantic": "Sentido parecido",
  "memoryGraph.conflict": "Possível conflito",
  "memoryGraph.preference": "Preferência",
  "memoryGraph.episodic": "Experiência",
  "memoryGraph.fact": "Fato",
  "memoryGraph.procedural": "Procedimento",
  "memoryGraph.constraint": "Restrição",
  "memoryGraph.reference": "Referência",
  "memoryGraph.referenceHidden":
    "mais {count} memórias de referência não desenhadas; a lista mostra todas.",
  "memoryGraph.type": "Tipo",
  "memoryGraph.used": "Usada",
  "memoryGraph.usedCount": "{count} vezes",
  "memoryGraph.lastUsed": "Último uso {date}",
  "memoryGraph.history": "Histórico de revisões",
  "memoryGraph.review": "Sugestão de revisão",
  "memoryGraph.keep": "Manter as duas",
  "memoryGraph.keepHint":
    "As duas podem valer em situações diferentes. Manter as duas preserva as notas originais.",
  "memoryGraph.merge": "Juntar duplicadas",
  "memoryGraph.mergeHint":
    "Mantém a primeira nota e arquiva a segunda como versão anterior. Dá para desfazer.",
  "memoryGraph.archive": "Arquivar",
  "memoryGraph.archiveHint":
    "Os Bots vão deixar de usar esta nota. Você pode restaurá-la pela lista.",
  "memoryGraph.rename": "Renomear grupo",
  "memoryGraph.groupName": "Nome do grupo",
  "memoryGraph.zoomIn": "Aproximar",
  "memoryGraph.zoomOut": "Afastar",
  "memoryGraph.zoom": "Zoom",
  "memoryGraph.actionFailed": "A mudança não foi salva. Atualize as notas e tente de novo.",
  "memoryGraph.undo": "Desfazer",
  "memoryGraph.saved": "Salvo",
  "memoryLocal.checking": "Procurando um modelo neste computador…",
  "memoryLocal.ready": "Há um modelo local pronto",
  "memoryLocal.readyNote":
    "A organização de memória vai usar {model}. Suas memórias ficam neste computador.",
  "memoryLocal.configure": "Achou um modelo local para memória",
  "memoryLocal.configureNote":
    "Usar {model} para organizar memórias. Seus ajustes de modelo de conversa não mudam.",
  "memoryLocal.stopped": "O Ollama está instalado e fechado",
  "memoryLocal.stoppedNote": "O b4dRoBot procura um modelo local quando o Ollama abrir.",
  "memoryLocal.no_model": "O Ollama está pronto para baixar um modelo",
  "memoryLocal.no_modelNote":
    "Recomendamos {model}, cerca de {size}. O Ollama baixa quando você concordar. Suas memórias ficam neste computador.",
  "memoryLocal.missing": "O Ollama não está instalado",
  "memoryLocal.missingNote":
    "O Ollama roda modelos neste computador. O recomendado precisa de cerca de {size}. Suas memórias ficam aqui. O b4dRoBot continua quando o Ollama abrir.",
  "memoryLocal.downloading": "Baixando um modelo local",
  "memoryLocal.downloadingNote": "{model} · {progress}% · cerca de {size}",
  "memoryLocal.failed": "O download do modelo local parou",
  "memoryLocal.failedNote":
    "Verifique a conexão e o espaço em disco e tente de novo. Você ainda pode organizar memórias.",
  "memoryLocal.action.configure": "Usar este modelo",
  "memoryLocal.action.open": "Abrir o Ollama",
  "memoryLocal.action.help": "Abrir o site do Ollama",
  "memoryLocal.action.download": "Concordar e baixar",
  "memoryLocal.action.cancel": "Cancelar download",
  "memoryLocal.compact":
    "Este computador usa um modelo menor. Organizar memórias pode demorar um pouco mais.",
  "memoryLocal.consent":
    "Deixar o Ollama baixar um modelo de cerca de {size}? O download deixa suas memórias neste computador.",
  "memoryLocal.error": "Não funcionou. Veja se o Ollama está rodando e tente de novo.",
  "memorySettings.semantic.label": "Achar memórias pelo sentido",
  "memorySettings.semantic.source": "Modelo de embeddings local",
  "memorySettings.semantic.builtin": "Modelo incluído",
  "memorySettings.semantic.off":
    "Usa palavras-chave. O modelo incluído tem cerca de 45 MB e fica neste computador.",
  "memorySettings.semantic.ready": "{model} · {count} memórias indexadas",
  "memorySettings.semantic.inviteTitle": "Deixar seu Bot achar memórias pelo sentido?",
  "memorySettings.semantic.inviteBody":
    "Acha correspondências com palavras diferentes, como “responda em chinês” e “fale em chinês”. Baixa cerca de 45 MB para este computador. Suas memórias ficam aqui.",
  "memorySettings.semantic.dismiss": "Não, obrigado",
  "memorySettings.semantic.accept": "Pode ser",
  "memorySettings.semantic.downloading":
    "Baixando o modelo incluído. A busca por palavra-chave continua disponível.",
  "memorySettings.semantic.indexing": "Indexando memórias ({count}/{total}).",
  "memorySettings.semantic.problem.download":
    "O download não terminou. Verifique a conexão e tente de novo, ou continue com busca por palavra-chave.",
  "memorySettings.semantic.problem.checksum":
    "O arquivo baixado falhou na verificação e não pôde ser usado. Baixe de novo.",
  "memorySettings.semantic.problem.disk_full":
    "Seu disco está cheio. Libere espaço e tente de novo.",
  "memorySettings.semantic.problem.index":
    "O índice de memória não pôde ser lido. Você pode reconstruí-lo e usar a busca por palavra-chave enquanto isso.",
  "memorySettings.semantic.problem.ollama_unavailable":
    "O modelo de embeddings local do Ollama está indisponível. Confira o Ollama e os modelos, ou use o incluído.",
  "memorySettings.semantic.problem.unsupported":
    "Este dispositivo não roda o modelo incluído. Continue com busca por palavra-chave.",
  "memorySettings.semantic.failed": "Não foi possível mudar o ajuste. Tente de novo.",
  "memorySettings.semantic.retry": "Tentar de novo",
  "memorySettings.semantic.rebuild": "Reconstruir índice",
  "memorySettings.semantic.turnOff": "Desligar",
  "memorySettings.maintenance.lastExtraction": "Última tentativa: {time}.",
  "memorySettings.maintenance.healthy": "A memória está saudável · Salva por último {time}.",
  "memorySettings.maintenance.extraction":
    "Tentativas de extração não concluídas ({count}): {reason}",
  "memorySettings.maintenance.organization":
    "Tentativas de organização não concluídas ({count}): {reason}",
  "memorySettings.maintenance.no_model":
    "Nenhum modelo de texto disponível. Defina um em Modelos e chaves.",
  "memorySettings.maintenance.local_only_no_model":
    "Só local está ligado, mas não há modelo local. Desligue ou adicione um em Modelos e chaves e tente de novo.",
  "memorySettings.maintenance.busy": "O serviço do modelo está ocupado.",
  "memorySettings.maintenance.network": "A rede está temporariamente indisponível.",
  "memorySettings.maintenance.configuration":
    "A configuração do modelo ou serviço precisa de atenção.",
  "memorySettings.maintenance.auth_failed": "A chave de API é inválida ou o login expirou.",
  "memorySettings.maintenance.budget_exhausted":
    "Não há orçamento de memória suficiente no limite diário. Zera à meia-noite.",
  "memorySettings.maintenance.draft_invalid": "O modelo devolveu um rascunho de memória ilegível.",
  "memorySettings.maintenance.memory_full":
    "A memória está cheia, então notas novas não são salvas. Abra a memória e apague ou mova o que não precisa.",
  "memorySettings.maintenance.not_saved":
    "As notas encontradas não foram salvas: conflitavam com memórias existentes, ou a nota a mudar sumiu. As conversas não são afetadas; tenta de novo após a próxima.",
  "memorySettings.maintenance.openMemory": "Abrir memória",
  "memorySettings.maintenance.failed": "A manutenção da memória falhou por motivo desconhecido.",
  "memorySettings.maintenance.fallback": "{provider} estava ocupado — terminou com {model}",
  "memorySettings.maintenance.fallbackPartial":
    "{provider} estava ocupado — parte da limpeza foi feita com {model}",
  "memorySettings.maintenance.modelOrder":
    "A manutenção da memória usa o modelo auxiliar de Modelos e chaves, ou o padrão. Com só local desligado, um serviço ocupado pode fazer o conteúdo relevante ir para outro provedor configurado.",
  "memorySettings.maintenance.raiseLimit": "Aumentar limite",
  "memorySettings.dream.heading": "Limpeza de memória",
  "memorySettings.dream.title": "Última limpeza de memória",
  "memorySettings.dream.summary":
    "{merged} juntadas · {retired} aposentadas · {proposed} propostas",
  "memorySettings.dream.lead": "Arrumar memórias salvas",
  "memorySettings.dream.sharedNote": "Aprovar mudanças em memórias compartilhadas.",
  "memorySettings.dream.run": "Limpar agora",
  "memorySettings.dream.undo": "Desfazer",
  "memorySettings.dream.changes": "Ver alterações",
  "memorySettings.dream.waiting": "Revise as propostas em Esperando você.",
  "memorySettings.dream.options": "Avançado",
  "memorySettings.dream.automatic": "Organizar automaticamente",
  "memorySettings.dream.automaticNote":
    "O b4dRoBot decide quanto organizar quando as conversas terminam e o computador está ocioso.",
  "memorySettings.dream.localOnly": "Usar só um modelo local",
  "memorySettings.dream.localOnlyNote":
    "A organização de memória usa só modelos locais. Sem nenhum, o b4dRoBot faz o que não precisa de modelo.",
  "memorySettings.dream.budget": "Orçamento por rodada (USD)",
  "memorySettings.dream.budgetNote": "Custo máximo de uma limpeza",
  "memorySettings.dream.dailyLimit": "Limite diário (USD)",
  "memorySettings.dream.dailyUsage": "Usado hoje: {used} de {limit}",
  "memorySettings.dream.budgetUpdated": "Atualizado. A próxima rodada usa o novo orçamento.",
  "memorySettings.dream.budgetInvalid": "Informe de $0 a $100 em centavos inteiros.",
  "memorySettings.dream.empty": "Nenhuma memória precisava de limpeza desta vez.",
  "memorySettings.dream.busy":
    "A manutenção de conversa ou memória está ocupada. Tente em instantes.",
  "memorySettings.dream.diskFull":
    "O disco está cheio. Libere espaço e escolha Organizar agora para continuar.",
  "memorySettings.dream.failed":
    "Não foi possível concluir. Se as memórias mudaram, revise as mudanças recentes.",
  "memorySettings.dream.runFailed":
    "A limpeza parou. Confira o modelo ou a conexão e escolha Limpar agora. O que foi feito foi mantido.",
  "memorySettings.dream.noModel":
    "Nenhum modelo de texto disponível. Defina um em Modelos e chaves e escolha Limpar agora.",
  "memorySettings.dream.programOnly":
    "Nenhum modelo local disponível. O b4dRoBot fez a organização que não precisa de modelo.",
  "memorySettings.dream.programOnlyWithoutModel":
    "O b4dRoBot fez a organização que não precisa de modelo. Não havia modelo de texto.",
  "memorySettings.dream.localOnlyNoModel":
    "Só local está ligado, mas não há modelo local. Desligue ou adicione um em Modelos e chaves e escolha Limpar agora.",
  "memorySettings.dream.runStopped": "A limpeza parou. {reason} O que foi feito foi mantido.",
  "memorySettings.dream.limited":
    "Esta rodada atingiu o orçamento. A limpeza continua com o resto na próxima.",
  "memorySettings.dream.dailyLimited":
    "O orçamento de memória de hoje é baixo demais. A limpeza continua quando houver orçamento.",
  "memorySettings.dream.interrupted": "Limpeza pausada. Continua com o resto na próxima.",
  "memorySettings.sortIntoPlace": "Colocar no lugar",
  "memorySettings.sortLead":
    "Usa o modelo para devolver memórias de trabalho ao Bot de origem e manter as preferências pessoais compartilhadas; confirme cada movimento.",
  "memorySettings.sortProgress": "Organizando: {processed} / {total} memórias verificadas…",
  "memorySettings.sortResult":
    "{count} propostas de movimento criadas. Confirme em Esperando você.",
  "memorySettings.sortEmpty": "Nenhuma memória precisa mudar de lugar.",
  "memorySettings.sortBusy":
    "A manutenção de conversa ou memória está ocupada. Tente em instantes.",
  "memorySettings.sort.cancelled":
    "Organização cancelada. As propostas já criadas continuam disponíveis.",
  "memorySettings.sort.limited":
    "Esta rodada atingiu o limite de tempo, conteúdo ou uso. O resto não foi processado; as propostas criadas continuam disponíveis.",
  "memorySettings.sort.failed":
    "A organização não terminou. Confira o modelo e a conexão e tente de novo. As propostas criadas continuam disponíveis.",
  "memorySettings.sort.noModel":
    "Nenhum modelo de texto disponível. Defina um em Modelos e chaves e escolha Colocar no lugar. As propostas continuam disponíveis.",
  "memorySettings.sort.localOnlyNoModel":
    "Só local está ligado, mas não há modelo local. Desligue ou adicione um e escolha Colocar no lugar. As propostas continuam disponíveis.",
  "memorySettings.sort.busyProvider":
    "O serviço do modelo está ocupado — tente em instantes (as sugestões feitas ainda podem ser confirmadas)",
  "memorySettings.sort.network":
    "A rede está indisponível — tente quando conectar (as sugestões feitas ainda podem ser confirmadas)",
  "memorySettings.sort.unknown": "{reason} As propostas criadas continuam disponíveis.",
  "memorySettings.projectFileChanged":
    "O AGENTS.md mudou depois desta proposta, então nada foi escrito. Organize de novo e confirme.",
  "memorySettings.projectTargetInvalid":
    "O AGENTS.md do projeto não é um arquivo comum (pode ser um link), então nada foi escrito.",
  "memorySettings.moveCopyRequired":
    "Confirme antes a adição ou reescrita do Bot e depois apague a cópia de Sobre você. Confira a cópia do Bot se foi mudada ou arquivada.",
  "memorySettings.moveRestoreRequired":
    "Desfaça antes a exclusão de Sobre você para restaurar a cópia compartilhada, depois desfaça a do Bot.",
  "projectMemory.open": "Memória de projeto desta pasta",
  "projectMemory.title": "Memória de projeto · {name}",
  "projectMemory.titleGeneric": "Memória do projeto",
  "projectMemory.lead":
    "Compartilhada por todos os Bots e grupos que trabalham nesta pasta. Fica só neste computador, nunca escrita nos arquivos do projeto.",
  "projectMemory.empty":
    "Nenhuma memória de projeto ainda. Convenções, comandos de build e estrutura que os Bots anotarem aparecem aqui.",
  "memorySettings.panelLead": "Estas memórias são deste Bot ou grupo. Edite quando quiser.",
  "memorySettings.add": "+ Adicionar",
  "memorySettings.addOne": "Adicionar memória",
  "memorySettings.emptyUser": "Nenhuma memória sobre você ainda",
  "memorySettings.emptyArchive": "Nenhuma memória arquivada ainda",
  "memorySettings.emptyGuide": "Diga a um Bot “Lembre que eu prefiro…”, ou adicione aqui.",
  "memorySettings.moreMenu": "Mais ▾",
  "memorySettings.archive": "Mover para o arquivo",
  "memorySettings.restore": "Restaurar",
  "memorySettings.actions": "Ações da memória",
  "memorySettings.rememberedBy": "Lembrado por {name}",
  "memorySettings.addedByYou": "Adicionado por você",
  "memorySettings.edits": "Editada {count} vezes",
  "memorySettings.deleted": "Memória apagada",
  "memorySettings.archiveView": "Ativas ou arquivadas",
  "memorySettings.activeCount": "Ativas {count}",
  "memorySettings.archivedCount": "{count} arquivados",
  "memorySettings.title": "Memória",
  "memorySettings.unusedSummary": "Sem uso inferido há 90 dias: {count}",
  "memorySettings.aboutYouLead":
    "Todos os Bots usam estas memórias. Ficam neste computador; edite quando quiser.",
  "memorySettings.lead":
    "Gerencie as memórias deste dispositivo. Memórias são material de referência e nunca dão permissão.",
  "memorySettings.scope": "Dono da memória",
  "memorySettings.user": "Usuário (todos os Bots)",
  "memorySettings.bot": "Memória do Bot",
  "memorySettings.group": "Memória compartilhada do grupo",
  "memorySettings.archivedOwner": "Arquivado",
  "memorySettings.open": "Gerenciar memórias",
  "memorySettings.collapse": "Recolher memórias",
  "memorySettings.state": "Mostrar",
  "memorySettings.all": "Todas, inclusive arquivadas",
  "memorySettings.active": "Ativo",
  "memorySettings.archived": "Arquivado",
  "memorySettings.reference": "Referência",
  "memorySettings.referenceHint":
    "Memórias de referência não vão toda vez; aparecem quando a conversa toca no assunto.",
  "memorySettings.referenceCount": "Referência {count}",
  "memorySettings.residentCount": "Sempre ativas {count}",
  "memorySettings.makeResident": "Manter em toda conversa",
  "memorySettings.makeReference": "Mover para referência",
  "memorySettings.residentFull":
    "A memória sempre ativa está cheia (100 notas, 8.000 caracteres). Mova algumas para referência e tente de novo.",
  "memorySettings.search": "Buscar memórias",
  "memorySettings.searchEmpty": "Nenhuma memória contém essas palavras.",
  "memorySettings.empty": "Nenhuma memória neste escopo ainda.",
  "memorySettings.more": "Carregar mais",
  "memorySettings.previous": "Página anterior",
  "memorySettings.next": "Próxima página",
  "memorySettings.undoable": "Desfazer mudanças de memória",
  "memorySettings.undoNote":
    "Inclui memórias apagadas. Só aparecem operações com snapshot guardado e sem conflito posterior.",
  "memorySettings.undoEmpty": "Nenhuma operação desta página ainda pode ser desfeita.",
  "memorySettings.undo": "Desfazer esta operação",
  "memorySettings.refresh": "Atualizar",
  "memorySettings.failed": "Não foi possível concluir. Verifique a conexão e tente de novo.",
  "memorySettings.notebookFull":
    "A memória de destino está cheia (sempre ativa e referência). Apague algumas que não precisa e tente de novo.",
  "memorySettings.unavailable":
    "Essa memória ou o Bot dela não existe mais. A lista foi atualizada; confira e tente de novo.",
  "memorySettings.pending": "Memórias pendentes",
  "memorySettings.summary":
    "{active} ativas · {archived} arquivadas · {unused} sem uso há muito tempo",
  "memorySettings.organize":
    "Precisa organizar: algumas memórias estão arquivadas e ainda podem ser lembradas quando fizer sentido.",
  "memorySettings.unused": "Sem uso inferido há 90 dias",
  "memorySettings.recallUsed": "Último uso inferido: {date} · {used}/{injected} execuções",
  "memorySettings.recallUnused": "Incluída em {injected} execuções; nenhum uso inferido ainda",
  "memorySettings.recallUnavailable": "Medições de uso indisponíveis",
  "memorySettings.used": "Último uso: {date} · {count} lotes de uso somados",
  "memorySettings.neverUsed": "Nenhum uso registrado ainda",
  "memorySettings.created": "Criada {date}",
  "memorySettings.updated": "Atualizada {date}",
  "memorySettings.details": "Origens e histórico de edições",
  "memorySettings.source": "Origem: {bot} · {conversation} · {date}",
  "memorySettings.manual": "Adicionada por você, ou a origem sumiu",
  "memorySettings.sourceManual": "Origem: adicionada por você · {date}",
  "memorySettings.sourceManualUndated": "Origem: adicionada por você",
  "memorySettings.baseline":
    "Versão existente na atualização (edições anteriores não foram registradas)",
  "memorySettings.historyNote":
    "Cada mudança está listada abaixo. Apagar esta memória apaga também o histórico.",
  "memorySettings.category": "Categoria",
  "memorySettings.text": "Texto da memória",
  "memorySettings.edit": "Editar",
  "memorySettings.delete": "Apagar",
  "memorySettings.clear": "Limpar tudo…",
  "memorySettings.clearConfirm":
    "Limpar todas as memórias deste escopo, inclusive arquivadas e histórico? Propostas pendentes também. Não dá para desfazer.",
  "memorySettings.deleteConfirm": "Apagar esta memória e o histórico dela?",
  "memorySettings.export": "Exportar Markdown",
  "memorySettings.import": "Importar Markdown…",
  "memorySettings.transferNote":
    "Exporta todas as memórias do escopo, inclusive arquivadas (até 2000 entradas / 1 MiB). A importação só aceita exportações do b4dRoBot e confirma cada entrada antes de salvar; duplicadas são puladas. Origens e histórico não são importados.",
  "memorySettings.invalidImport":
    "Arquivo inválido ou grande demais. Escolha uma exportação Markdown do b4dRoBot (até 1 MiB / 2000 entradas).",
  "memorySettings.importReview": "Importando {current} / {total}: confirme salvar neste escopo",
  "memorySettings.acceptImport": "Confirmar esta entrada",
  "memorySettings.skipImport": "Pular esta entrada",
  "memorySettings.cancelImport": "Terminar importação",
  "memorySettings.importResult":
    "{added} salvas · {duplicate} duplicadas puladas · {skipped} puladas à mão",
  "memorySettings.conflict":
    "A memória mudou em outro lugar. Revise o conteúdo atual e tente de novo.",
  "memorySettings.exportLimit":
    "A exportação passa de 2000 entradas ou 1 MiB; nenhum arquivo gerado. Escolha um escopo menor.",
  "tool.memory_update": "Atualizar memória",
  "tool.contacts_count": "Contar contatos",
  "tool.contacts_search": "Buscar contatos",
  "tool.contacts_create": "Criar contato",
  "audit.topicFolderAdded": "Pasta gravável adicionada ao tópico",
  "audit.topicFolderRemoved": "Pasta gravável removida do tópico",
  "audit.topicFolderMoved": 'Tópico movido para {folder} no executor "{name}"',
  "audit.topicFolderMoveDeclined": 'Recusou mover o tópico para {folder} no executor "{name}"',
  "audit.outputsMigrated":
    "Entregas antigas movidas para .b4drobot/out: {moved} movidas, {skipped} deixadas no lugar (nome em uso)",
  "policy.reason.execution_check_failed": "Uma verificação de execução falhou",
  "policy.reason.execution_busy": "O destino de execução está ocupado",
  "policy.reason.unsupported_platform": "O destino de execução não suporta esta operação",
  "policy.reason.cleanup_unconfirmed":
    "O destino de execução ainda confirma a limpeza do comando anterior",
  "policy.reason.authorization_changed": "A autorização ou o caminho do destino mudou",
  "policy.reason.script_changed": "O script mudou depois de verificado; nada rodou",
  "policy.reason.interpreter_untrusted":
    "O interpretador aponta para uma pasta gravável ou um atalho de gerenciador de versões; nada rodou",
  "policy.reason.process_monitor_failed":
    "O monitoramento falhou no destino; a operação pode ter rodado em parte",
  "policy.reason.path_canonicalization_failed":
    "O destino não conseguiu resolver o caminho com segurança",
  "policy.reason.write_path_alias": "O caminho de escrita é um alias e não passou na verificação",
  "policy.reason.write_path_protected": "O destino da escrita está num local protegido",
  "policy.reason.write_path_hardlink": "O destino da escrita tem outros hard links",
  "policy.reason.write_path_outside_root":
    "O destino da escrita está fora das raízes graváveis aprovadas",
  "policy.reason.workspace_root_alias": "A raiz do espaço de trabalho é um alias",
  "policy.reason.workspace_identity_missing":
    "O destino não tem identidade de espaço para verificar",
  "policy.reason.workspace_identity_changed": "O espaço mudou ou não é uma pasta verificável",
  "policy.reason.tool_not_loaded": "Esta ferramenta não está carregada",
  "policy.reason.background_input_unavailable":
    "Nenhum processo em segundo plano aceita entrada nesta execução",
  "policy.reason.browser_resource_busy": "O recurso de navegador está ocupado",
  "policy.reason.cleanup_failed":
    "A limpeza do comando em segundo plano não está confirmada; comandos novos pausados",
  "policy.reason.path_resolution_failed":
    "Não foi possível resolver o caminho do arquivo com segurança",
  "policy.reason.url_resolution_failed": "O endereço do site é inválido ou sem suporte",
  "policy.reason.target_realpath_unavailable": "O destino não resolve caminhos com segurança",
  "policy.reason.authorization_execution_check_failed":
    "Uma verificação necessária para autorizar não terminou; a chamada não foi autorizada",
  "policy.reason.execution_command_failed":
    "O comando não terminou; a causa exata não foi confirmada",
  "policy.reason.execution_outside_workplace": "O destino recusou o limite de espaço ou caminho",
  "policy.reason.execution_file_sensitive": "O destino recusou o acesso a um arquivo protegido",
  "policy.reason.execution_file_access_denied": "O destino recusou o acesso ao sistema de arquivos",
  "policy.reason.execution_file_not_found": "O destino não achou o arquivo ou pasta necessário",
  "policy.reason.execution_isolation_unavailable": "O destino não confirmou o isolamento exigido",
  "policy.reason.execution_isolation_scan_limit":
    "O destino atingiu o limite de análise de proteção somente leitura",
  "policy.reason.execution_authorization_changed": "A autorização ou o caminho do destino mudou",
  "policy.reason.execution_timeout": "A verificação no destino expirou",
  "policy.reason.process_snapshot_timeout": "A leitura do snapshot de processos expirou",
  "policy.reason.process_snapshot_failed": "A leitura do snapshot de processos falhou",
  "policy.reason.process_snapshot_limit": "O snapshot de processos passou do limite",
  "policy.reason.profile_data_root":
    "O perfil de isolamento recusou a verificação da raiz de dados do app",
  "policy.reason.profile_bot_home": "O perfil de isolamento recusou a verificação da pasta do Bot",
  "policy.reason.profile_bot_skills":
    "O perfil de isolamento recusou a verificação da pasta de habilidades do Bot",
  "policy.reason.profile_bot_attachments":
    "O perfil de isolamento recusou a verificação da pasta de anexos do Bot",
  "policy.reason.profile_group_skills":
    "O perfil de isolamento recusou a verificação da pasta de habilidades do grupo",
  "policy.reason.profile_group_home":
    "O perfil de isolamento recusou a verificação da pasta do grupo",
  "policy.reason.profile_skill_package":
    "O perfil de isolamento recusou a verificação da pasta do pacote de habilidade",
  "policy.reason.profile_skill_env":
    "O perfil de isolamento recusou a verificação do ambiente da habilidade",
  "policy.reason.profile_python_env":
    "O perfil de isolamento recusou a verificação do ambiente Python",
  "policy.reason.profile_managed_python":
    "O perfil de isolamento recusou a verificação do Python gerenciado",
  "policy.reason.profile_uv_cache":
    "O perfil de isolamento recusou a verificação da pasta de cache do uv",
  "policy.reason.profile_uv_binary":
    "O perfil de isolamento recusou a verificação do caminho do uv",
  "policy.reason.profile_write_root":
    "O perfil de isolamento recusou a verificação da pasta gravável",
  "policy.reason.profile_temp_root":
    "O perfil de isolamento recusou a verificação da pasta temporária",
  "policy.reason.profile_read_root":
    "O perfil de isolamento recusou a verificação da pasta somente leitura",
  "policy.reason.profile_temp_namespace":
    "O perfil de isolamento recusou a verificação da pasta temporária privada",
  "facts.value.unknown_command_directory":
    "O local de escrita é desconhecido e este comando não tem isolamento confirmado; aprove esta chamada individualmente",
  "facts.value.unknown_command_directory_sandboxed":
    "O local de escrita é desconhecido; o isolamento restringe a escrita às pastas de trabalho. Esta aprovação não pode ser lembrada nem usada para pré-autorizar rotinas",
  "policy.reason.knowledge_write_confirmation":
    "Esta ação na biblioteca precisa de aprovação individual",
  "policy.reason.dispatch_model_confirmation":
    "Este despacho precisa de aprovação para usar outro provedor de modelo",
  "policy.reason.dispatch_folder_confirmation":
    "Usar a pasta indicada no tópico despachado exige confirmação",
  "policy.reason.project_notes_confirmation":
    "Instruções de projeto exigem confirmação em toda escrita, inclusive na criação",
  "policy.reason.project_notes_reviewed":
    "Este diff de instruções do projeto foi confirmado na prévia de importação",
  "policy.reason.project_notes_review_changed":
    "O destino ou conteúdo das instruções mudou. Revise o diff de novo.",
  "policy.reason.consent_scope_narrowed":
    "O consentimento vale só para esta operação e não amplia acesso lembrado",
  "policy.reason.readonly_isolation_required":
    "Pastas de referência somente leitura exigem isolamento de comandos",
  "policy.reason.skill_script_unverified": "O b4dRoBot não identificou o script da habilidade",
  "policy.reason.skill_runtime_required":
    "Prepare o runtime nos detalhes da habilidade e tente de novo",
  "policy.reason.skill_runtime_invocation_required":
    "Peça ao Bot para rodar esta habilidade separadamente",
  "policy.reason.browser_sensitive_confirmation":
    "Escritas no navegador e revelar segredos exigem confirmação toda vez",
  "policy.reason.read_ai_config_once": "Ler outra configuração de IA exige confirmação toda vez",
  "policy.reason.bot_skill": "Lendo a pasta de habilidades do próprio Bot",
  "policy.reason.bot_attachment": "Lendo um anexo desta mensagem (salvo por este Bot)",
  "policy.reason.category_unavailable":
    "Esta operação não tem categoria de permissão nem alvo disponível",
  "policy.reason.connector_metadata": "Lendo metadados de ferramenta de uma conexão visível",
  "policy.reason.connector_draft_only":
    "Esta escrita só cria um rascunho; enviar ainda exige autorização",
  "policy.reason.routine_preauth_unavailable":
    "Esta operação não pode ter pré-autorização de rotina",
  "policy.reason.permission_never": "Esta operação está em Nunca",
  "policy.reason.permission_ask": "Esta operação exige aprovação",
  "policy.reason.external_request_approval":
    "Um contato autorizado pediu esta ação. Precisa da sua aprovação.",
  "policy.reason.external_request_owner_only":
    "Só o dono pode fazer esta ação. Peça ao dono no b4dRoBot.",
  "policy.reason.yolo_not_covered":
    "A aprovação automática não cobre este tipo; ainda precisa de você",
  "policy.reason.run_allowable": "Este tipo pode ser permitido pelo resto desta rodada",
  "policy.reason.permission_always": "Esta operação está em Sempre permitir",
  "policy.reason.group_output_write":
    "Escritas na pasta de saída do próprio grupo (que tem a de cada etapa) não precisam de aprovação por arquivo",
  "policy.reason.permission_level": "Ler os ajustes de permissão em vigor",
  "policy.reason.outside_workplace":
    "O alvo está fora das pastas de trabalho; a permissão é restringida",
  "policy.reason.inside_workplace": "O alvo está dentro de uma pasta de trabalho vinculada",
  "policy.reason.outside_workplace_write_denied": "Escrever fora das pastas de trabalho é proibido",
  "policy.reason.outside_workplace_write":
    "Escreve fora das pastas de trabalho e só pode ser permitido uma vez",
  "policy.reason.protected_path":
    "A raiz do disco, a pasta pessoal, pastas do sistema, os dados do b4dRoBot e cofres de credenciais nunca podem ser escritos",
  "policy.reason.outside_workplace_send_denied": "O anexo está fora das pastas legíveis",
  "policy.reason.readonly_workplace": "Pastas de referência são somente leitura",
  "policy.reason.workspace_readonly": "O local original de salvamento não é mais gravável",
  "policy.reason.workspace_snapshot": "Verificar a identidade da pasta atual",
  "policy.reason.workplace_roots": "Verificar pastas vinculadas",
  "policy.reason.sensitive_path": "Locais protegidos não podem ser lidos",
  "policy.reason.read_ai_config":
    "Ler a configuração de outra ferramenta de IA exige consentimento separado",
  "policy.reason.ai_config_requires_approval":
    "Esta leitura de configuração de IA precisa de aprovação e não pode ser lembrada",
  "policy.reason.invalid_workplace": "As pastas de trabalho atuais estão indisponíveis",
  "policy.reason.path_or_url_unresolved": "Não foi possível resolver o alvo com segurança",
  "policy.reason.domain_not_allowed": "O site está fora do alcance permitido",
  "policy.reason.local_network_denied": "Acesso não aprovado a rede local ou privada é proibido",
  "policy.reason.cloud_metadata_denied":
    "Por segurança, metadados de nuvem e endereços link-local (como 169.254.169.254, 100.100.100.200 e metadados IPv6) são sempre bloqueados",
  "policy.reason.b4drobot_local_service_denied":
    "Por segurança, os serviços internos locais e de LAN do próprio b4dRoBot são sempre bloqueados",
  "policy.reason.invalid_image_recipient":
    "O alvo do serviço de imagem não bate com a configuração",
  "policy.reason.configured_image_service": "Use o serviço de imagem configurado",
  "policy.reason.paid_generation_confirmation":
    "Toda geração de imagem é cobrada, então precisa da sua confirmação (a aprovação automática não pula); você pode escolher “Não perguntar de novo para este Bot com este modelo”",
  "policy.reason.configured_search_endpoint": "Use o serviço de busca configurado",
  "policy.reason.own_local_service": "Acesse só o serviço local ativo deste Bot",
  "policy.reason.private_network_confirmation":
    "Acessar este endereço privado ou de intranet (inclusive domínios internos que viram IP privado, roteadores ou dispositivos da LAN). No navegador do Bot dá para permitir nesta tarefa ou lembrar o endereço e revogar quando quiser",
  "policy.reason.private_network_run_approved":
    "Você permitiu este endereço de rede local antes nesta tarefa",
  "policy.reason.private_network_only": "ping só alcança dispositivos da rede local",
  "policy.reason.network_state_read":
    "Só lê interfaces, rotas, DNS e Wi-Fi deste computador; não muda ajustes",
  "policy.reason.dangerous_operation": "Esta operação tem passos arriscados e precisa de aprovação",
  "policy.reason.command_network_confirmation":
    "O comando acessa um alvo de rede que não é de pacotes ou é desconhecido e precisa de aprovação nesta chamada",
  "policy.reason.command_install_confirmation":
    "Instalar ou atualizar dependências precisa de aprovação nesta chamada",
  "policy.reason.command_background_confirmation":
    "Iniciar um comando que continua em segundo plano precisa de aprovação nesta chamada",
  "policy.reason.sandboxed_command":
    "O comando roda isolado, com acesso a repositórios de pacotes e os limites de escrita atuais",
  "policy.reason.privilege_escalation_denied": "Elevação de privilégio no sistema é proibida",
  "policy.reason.incomplete_analysis":
    "O comando não pode ser totalmente analisado e precisa de aprovação",
  "policy.reason.windows_requires_approval":
    "Os efeitos deste comando do Windows não podem ser verificados; cada execução precisa de aprovação",
  "policy.reason.windows_consent_missing":
    "Este computador não concordou em rodar comandos comuns direto",
  "policy.reason.windows_ordinary_command":
    "Este comando do Windows precisa de aprovação, a menos que aprovação automática e consentimento a comandos diretos estejam ligados",
  "policy.reason.windows_read_only":
    "Comando do Windows verificado quanto a operações somente leitura e acesso a arquivos",
  "policy.reason.windows_file_read_confirmation":
    "Ler fora das pastas de trabalho precisa da sua aprovação",
  "policy.reason.command_home_unavailable":
    "A pasta pessoal do terminal de destino não foi verificada; use um caminho absoluto",
  "policy.reason.windows_unisolated": "O comando não é isolado e precisa de consentimento separado",
  "policy.reason.outside_sandbox_once":
    "Rodar este comando direto pula o isolamento e exige sua confirmação.",
  "policy.reason.outside_sandbox_strict":
    "O isolamento estrito está ligado; comandos não podem rodar fora dele",
  "policy.reason.sandbox_outside_command":
    "Este comando está na sua lista dos que rodam fora do isolamento; cada execução precisa de confirmação",
  "policy.reason.outside_sandbox_no_block":
    "Rodar fora do isolamento só está disponível logo depois de o mesmo comando ser bloqueado por ele",
  "policy.reason.local_service":
    "É preciso uma conexão de serviço local; só a pasta, o programa e a porta indicados são permitidos",
  "policy.reason.local_service_once":
    "Abre também o endereço de serviço local do cartão para este programa; outros serviços locais continuam bloqueados e a rede existente não muda",
  "policy.reason.outside_sandbox_unsupported":
    "Rodar fora do isolamento não está disponível aqui (remoto, Docker, segundo plano, pastas somente leitura ou receita controlada)",
  "policy.reason.runner_command_protection_unavailable":
    "Informação de proteção de comandos indisponível; verifique a conexão e atualize o executor antes de repetir",
  "policy.reason.acp_editor_terminal_unisolated":
    "O comando roda direto no terminal do editor; o b4dRoBot não verifica o isolamento, então exige consentimento separado",
  "policy.reason.isolation_unavailable": "Isolamento de comandos indisponível; execução recusada",
  "policy.reason.grant_matched": "Uma permissão lembrada válida corresponde",
  "policy.reason.grant_not_matched": "Nenhuma permissão lembrada corresponde",
  "policy.reason.grant_unavailable": "Permissão lembrada indisponível para esta operação",
  "policy.reason.confirmation_required": "Esta operação exige confirmação",
  "policy.reason.current_policy_decision": "Manter a decisão de permissão atual",
  "policy.reason.yolo": "A aprovação automática desta conversa permite sozinha",
  "policy.reason.secret_yolo":
    "A aprovação automática permite este uso de segredo sem lembrar a permissão",
  "policy.reason.secret_grant_required": "Este uso de segredo não foi autorizado",
  "policy.reason.secret_grant_matched": "Uma permissão válida cobre o uso de segredo necessário",
  "policy.reason.secret_connector_config":
    "Tokens da configuração desta conexão são usados com ela, sem permissão separada",
  "policy.reason.secret_write_out": "O conteúdo tem um segredo e não pode ser escrito nem enviado",
  "policy.reason.connector_unavailable": "A conexão está indisponível",
  "policy.reason.connector_tool_denied": "A ferramenta da conexão está indisponível",
  "policy.reason.connector_network_confirmation":
    "Você precisa confirmar o acesso a um site novo para esta conexão",
  "policy.reason.connector_confirmation_required":
    "Esta conexão exige confirmação toda vez; aprovação automática desativada",
  "policy.reason.connector_read_only_mode":
    "Esta conexão é somente leitura; escritas não são executadas",
  "policy.reason.connector_access": "Acesso à conexão autorizado",
  "policy.reason.connector_ask_before_use": "Esta conexão exige aprovação antes de cada uso",
  "policy.reason.connector_read": "Operação somente leitura numa conexão autorizada",
  "policy.reason.connector_write_draft":
    "Isto só cria um rascunho; enviar exige autorização separada",
  "policy.reason.user_send_confirmation": "Enviar como você exige confirmação explícita",
  "policy.reason.bot_send_confirmation":
    "Este Bot pergunta antes de todo envio, e a resposta nunca é lembrada",
  "policy.reason.search_disclosure_required":
    "Enviar consultas ao serviço de busca exige consentimento",
  "policy.reason.search_provider_disclosure_required":
    "O envio de consultas a este provedor de busca não foi aprovado",
  "policy.reason.search_disclosed": "O envio de consultas a este serviço de busca foi aprovado",
  "policy.reason.browser_no_page": "Não há página ativa para operar",
  "policy.reason.browser_local_file_unavailable":
    "Só HTML, imagens e PDF dentro do espaço de trabalho podem ser abertos",
  "policy.reason.browser_login_no_account": "Nenhuma conta salva para este site",
  "policy.reason.browser_login_first": "O primeiro login automático neste site exige aprovação",
  "policy.reason.browser_login_choose": "Há várias contas; você precisa escolher uma",
  "policy.reason.browser_login_run_approved": "O login neste site foi aprovado nesta execução",
  "policy.reason.browser_site_approved": "O acesso a este site foi aprovado nesta execução",
  "policy.reason.browser_submit": "Enviar este formulário exige aprovação separada",
  "policy.reason.computer_coordinates_need_grant":
    "Entrada por coordenadas exige permissão específica da execução",
  "policy.reason.computer_always_list": "Os apps de destino estão na lista Sempre permitir",
  "policy.reason.computer_app_not_in_always_list":
    "Nem todos os apps de destino têm permissão permanente",
  "policy.reason.app_blocked": "Um app de destino está bloqueado",
  "policy.reason.computer_run_grant": "A permissão de computador desta execução continua válida",
  "policy.reason.computer_grant_required":
    "Usar o computador exige escolher apps e o escopo da execução",
  "policy.reason.computer_permission_missing":
    "O uso do computador ainda não é permitido: abra Ajustes › Uso do computador e ative Acessibilidade e Gravação de Tela nos Ajustes do Sistema",
  "policy.reason.routine_preauth": "Esta operação corresponde à pré-autorização da rotina",
  "policy.reason.routine_preauth_eligible": "Esta operação pode ter pré-autorização por escopo",
  "policy.reason.routine_preauth_valid":
    "As permissões e pastas da pré-autorização continuam válidas",
  "policy.reason.routine_preauth_matched": "O escopo pré-autorizado corresponde",
  "policy.reason.routine_preauth_not_matched":
    "A pré-autorização não corresponde; ainda precisa de aprovação",
  "policy.reason.routine_domain_approval":
    "Esta rotina precisa de aprovação para acessar este site público (pode ser lembrado só para esta rotina)",
  "policy.reason.routine_auto_approve":
    "A aprovação automática está ligada nesta rotina e a operação está dentro dos limites",
  "policy.reason.routine_auto_approve_not_covered":
    "Fora do alcance da aprovação automática da rotina; limites rígidos ainda pedem confirmação",
  "policy.reason.routine_blocked_step_rerun": "Você permitiu refazer esta etapa bloqueada",
  "policy.reason.routine_resumed_allowed": "A tarefa retomada usou esta aprovação",
  "policy.reason.routine_resumed_denied": "A tarefa retomada não tem aprovação válida",
  "policy.reason.group_permission_scope": "Usar o escopo de permissões próprio deste grupo",
  "policy.reason.task_frozen_permissions":
    "Uma subtarefa usa a interseção entre permissões congeladas e atuais",
  "policy.reason.plan_readonly": "O modo Plano somente leitura não permite esta operação",
  "policy.reason.task_conversation_scope":
    "Uma subtarefa só lê referências de conversa dadas pela tarefa pai",
  "policy.reason.changed": "O alvo, as permissões ou a execução mudaram",
  "policy.reason.workspace_folder_added":
    "O usuário adicionou uma pasta gravável; o pedido original é inválido. Repita com uma nova chamada",
  "policy.reason.batch_file_consent":
    "Cada anexo é verificado; esta permissão em lote não pode ser lembrada",
  "policy.reason.search_read_list_consent":
    "A busca exige permissões de leitura e listagem de pastas",
  "policy.reason.patch_batch_consent": "Todo alvo de patch é verificado sem ampliar a permissão",
  "policy.reason.managed_image_consent": "A permissão cobre só esta operação de imagem gerenciada",
  "policy.reason.image_single_file_consent":
    "A permissão cobre salvar esta imagem sem lembrar acesso à pasta",
  "policy.reason.draft_automatic_authorized":
    "A permissão de envio automático deste rascunho continua válida",
  "policy.reason.draft_confirmation_required": "Enviar este rascunho exige aprovação separada",
  "policy.reason.derived_consent_required": "A operação derivada exige consentimento separado",
  "policy.reason.approval_user_allowed": "Você aprovou esta operação",
  "policy.reason.approval_task_web_allowed":
    "Leituras públicas da web já estão permitidas nesta tarefa",
  "policy.reason.approval_user_denied": "Você negou esta operação",
  "policy.reason.pi_dispatch_model_unavailable":
    "O modelo escolhido está indisponível ou não roda esta tarefa",
  "policy.reason.approval_expired": "A aprovação expirou; a operação não foi autorizada",
  "policy.reason.approval_cancelled": "A aprovação foi cancelada; a operação não foi autorizada",
  "policy.reason.remember_secret_checked":
    "Versões e escopo dos segredos foram reconferidos antes de lembrar",
  "policy.reason.remember_grant_checked": "O escopo da permissão foi reconferido antes de lembrar",
  "policy.reason.docker_access": "Acesso privilegiado ao Docker local exige consentimento separado",
  "policy.reason.docker_permission_required": "O acesso ao Docker local está desativado",
  "policy.reason.docker_explicit_required":
    "O comando precisa pedir acesso ao Docker explicitamente",
  "policy.reason.docker_unsupported": "Acesso ao Docker sem suporte nesta execução",
  "policy.reason.docker_network_unsupported":
    "A lista de permitidos atual não consegue restringir a rede do Docker",
  "policy.reason.docker_command_invalid": "Argumentos do Docker inválidos para o canal dedicado",
  "policy.reason.docker_endpoint_unavailable": "O endpoint do Docker escolhido está indisponível",
  "policy.reason.docker_secret_unsupported": "Este canal do Docker não suporta injeção de segredos",
  "policy.reason.background_routine":
    "Este processo em segundo plano não está disponível para execuções sem supervisão",
  "policy.reason.background_limit":
    "Este tópico atingiu o limite de processos em segundo plano (3 por tópico)",
  "policy.reason.background_bot_limit":
    "Este Bot atingiu o limite de processos em segundo plano (8 por Bot)",
  "policy.reason.message_scope_unavailable": "O escopo de leitura de mensagens está indisponível",
  "policy.reason.scoped_tool_metadata":
    "Retornar só metadados de ferramentas disponíveis no escopo atual",
  "policy.reason.plugin_install":
    "Instalar um plugin com verificações de segurança de arquivos e configuração",
  "policy.reason.bot_owned_memory": "Operar a memória dentro do escopo permitido",
  "policy.reason.memory_after_untrusted":
    "Esta execução leu uma página, arquivo ou outro conteúdo não confiável. Confirme antes de salvar na memória.",
  "policy.reason.memory_sensitive":
    "Esta memória pode ter credenciais, documento de identidade ou dados de saúde. Precisa da sua confirmação.",
  "policy.reason.memory_inferred_sensitive": "Conteúdo sensível inferido nunca é salvo na memória.",
  "policy.reason.memory_cross_scope_move": "Mover uma memória entre escopos exige sua confirmação.",
  "policy.reason.memory_project_file":
    "Escrever memória de projeto no AGENTS.md da pasta exige sua confirmação.",
  "policy.reason.memory_permanent_delete": "Apagar uma memória para sempre exige sua confirmação.",
  "policy.reason.own_background_commands": "Gerenciar só os comandos em segundo plano deste Bot",
  "policy.reason.readonly_command":
    "Comando somente leitura numa pasta de trabalho: sem rede, sem mudar arquivos",
  "policy.reason.editor_terminal_readonly":
    "Comando somente leitura no terminal do editor, só nas pastas desta sessão; roda sob a permissão de rodar comandos",
  "policy.reason.editor_session_allowed":
    "Você já permitiu este programa e argumentos nesta sessão ACP",
  "policy.reason.editor_session_command": "Você permitiu este tipo de comando nesta sessão",
  "policy.reason.public_web_read": "Este Bot sempre pode ler páginas públicas",
  "policy.reason.run_grant_matched": "Você já permitiu esta pasta nesta resposta",
  "policy.reason.paid_grant_matched":
    "Você permitiu que este Bot gere imagens pagas com este modelo sem perguntar",
  "policy.reason.routine_paid_preapproved":
    "Esta rotina está pré-aprovada para gerar imagens pagas com este modelo",
  "policy.reason.own_browser_tabs": "Só lista ou fecha abas do próprio navegador do Bot",
  "policy.reason.validated_group_collaboration":
    "Identidade e escopo de colaboração em grupo verificados",
  "policy.reason.user_confirmation_required": "Esta operação exige sua confirmação",
  "policy.reason.permission_narrowed":
    "As permissões atuais são mais restritas que a autorização original",
  "policy.reason.invalid_tool_input": "Argumentos inválidos impedem a execução",
  "policy.reason.tool_authorization_refused": "A ferramenta não tem autorização válida",
  "policy.reason.stopped": "A execução foi parada",
  "policy.whyAsk": "Por que precisa de aprovação: {reason}",
  "policy.whyDenied": "Por que foi recusado: {reason}",
  "policy.whyAllowed": "Por que foi permitido: {reason}",
  "policy.details": "Mostrar etapas da decisão",
  "policy.step": "{reason} · {effect}",
  "policy.level": "{source} · {level}",
  "policy.source.default": "Padrão global",
  "policy.source.bot": "Ajustes do Bot",
  "policy.source.group": "Ajustes do grupo",
  "policy.source.routine": "Ajustes da rotina",
  "policy.level.always": "Sempre permitir",
  "policy.level.ask": "Perguntar",
  "policy.level.never": "Nunca",
  "policy.effect.info": "Verificado",
  "policy.effect.narrow": "Escopo reduzido",
  "policy.effect.allow": "Permitido",
  "policy.effect.ask": "Precisa de aprovação",
  "policy.effect.deny": "Recusado",
  "policy.axis.category": "Verificar a categoria da operação",
  "policy.axis.boundary": "Verificar limites de segurança",
  "policy.reason.external_agent_request":
    "O agente externo precisa da sua aprovação antes desta ação.",
  "policy.reason.external_agent_explicit_always_required":
    "Este agente externo só oferece permissão permanente para esta ação. Para continuar, escolha “Sempre permitir” nele.",
  "policy.axis.grant": "Verificar o escopo da permissão",
  "policy.axis.level": "Verificar os ajustes de permissão",
  "policy.axis.danger": "Verificar o risco da operação",
  "policy.axis.connector": "Verificar a permissão da conexão",
  "policy.axis.secret": "Verificar a permissão de segredo",
  "policy.axis.yolo": "Verificar a aprovação automática da conversa",
  "policy.axis.intrinsic": "Verificar recursos próprios",
  "models.magpie.name": "Magpie (gateway local)",
  "models.magpie.discoveryTitle": "Magpie detectado",
  "models.magpie.discoveryNote":
    "Gateway local · {version} · Adicione os modelos dele ao b4dRoBot.",
  "models.magpie.addAction": "Adicionar",
  "models.magpie.notNow": "Agora não",
  "models.magpie.welcomeTitle": "Usar os modelos do Magpie",
  "models.magpie.welcomeNote": "Gateway local detectado. O Magpie repassa os pedidos aos modelos.",
  "models.magpie.checking": "Procurando o Magpie…",
  "models.magpie.detected": "Magpie detectado · {version}",
  "models.magpie.notDetected": "Magpie não detectado. Você pode informar a porta manualmente.",
  "models.magpie.detect": "Detectar Magpie",
  "models.magpie.add": "Adicionar Magpie",
  "models.magpie.refresh": "Atualizar modelos do Magpie",
  "models.magpie.port": "Porta do Magpie",
  "models.magpie.portHint": "Conecta em 127.0.0.1. A porta padrão é 3425.",
  "models.magpie.saved": "{count} modelos do Magpie salvos",
  "models.magpie.savedWithMedia": "{count} modelos do Magpie salvos (incluindo {media})",
  "models.magpie.imageCount": "{count} de imagem",
  "models.magpie.videoCount": "{count} de vídeo",
  "models.magpie.modelsUnavailable":
    "Não foi possível obter os modelos do Magpie. Confira a porta e se o gateway tem modelos disponíveis.",
  "models.health.unavailable": "Este modelo está indisponível agora: {reason}",
  "models.health.change": "Escolher outro",
  "models.health.notFound": "Este modelo não está no catálogo atual.",
  "models.health.signIn": "Entre neste provedor, ou entre de novo e tente outra vez.",
  "models.health.configure": "Ainda não há credenciais utilizáveis para este provedor.",
  "models.regionKeyRequired":
    "Depois de mudar a região da API paga por uso, digite de novo a chave daquela região.",
  "models.defaultUnavailable":
    "O modelo padrão escolhido não está neste catálogo. Volte à lista de provedores para escolher outro.",
  "models.moreModels": "Mostrar mais modelos",
  "models.auth.local": "Serviço local",
  "models.region": "Região",
  "models.region.global": "Global",
  "models.region.china": "China",
  "models.region.europe": "Europa (Amsterdã)",
  "models.region.singapore": "Singapura",
  "models.region.individual": "Plano individual",
  "models.region.individualChina": "Plano individual da China continental",
  "models.region.custom": "URL personalizada",
  "models.regionNote":
    "Cada região guarda as próprias chaves e modelos. Salve ou limpe o que digitou antes de trocar.",
  "models.payAsYouGo": "Pago por uso",
  "models.planKey": "Este endpoint só aceita chave do plano {plan}.",
  "models.endpoint": "URL base: {url}",
  "models.includedModels": "Ver lista de modelos",
  "models.includedNote":
    "Modelos incluídos no app. O OpenRouter pode atualizar o catálogo online; use um endpoint próprio para descobrir modelos atuais de outros provedores.",
  "models.currentDefault": "Modelo padrão atual: {model}",
  "models.notDefault": "Usa outro provedor",
  "models.suggestedModel": "Modelo de teste padrão: {model}",
  "models.noModels":
    "Nenhum modelo disponível. Configure o provedor e descubra modelos, ou adicione um manualmente.",
  "models.planMismatch.zai":
    "Este endpoint só aceita chaves do Z.ai GLM Coding Plan. Para chave paga por uso, use “Z.ai API · Pago por uso”.",
  "models.planMismatch.qwen":
    "Este endpoint só aceita chaves do Qwen Coding Plan. Para chave paga por uso, use “Qwen API · Pago por uso”.",
  "models.planMismatch.xiaomi":
    "Este endpoint só aceita chaves do Xiaomi Token Plan. Confira o plano e a região.",
  "models.planMismatch.kimi":
    "Este endpoint só aceita chaves do Kimi For Coding. Para chave de API comum, use Moonshot AI.",
  "models.groupShort.other": "Outro",
  "models.ollamaUnavailable":
    "Nenhum serviço Ollama em 127.0.0.1:11434. Inicie o Ollama e tente de novo.",
  "audit.kind.oauth.changed": "Autenticação por assinatura",
  "audit.summary.oauth.changed": "O estado da autenticação por assinatura mudou",
  "models.claudePlan.title": "Tem um plano Claude?",
  "models.claudePlan.body":
    "A Anthropic não permite que assinaturas do Claude façam login em apps de terceiros, então aqui o Claude usa chave de API. Planos como Max e Team incluem crédito mensal de API: vincule uma organização do Claude Console nos ajustes de cobrança do claude.ai, crie uma chave no Console e cole abaixo. A página da Anthropic tem os valores atuais.",
  "models.claudePlan.link": "Ler o guia da Anthropic",
  "chatgpt.title": "Plano ChatGPT",
  "chatgpt.intro":
    "Use os modelos da OpenAI no seu plano ChatGPT (Go, Plus, Pro, Business), sem chave de API. Se você tiver uma chave da OpenAI, ela continua utilizável junto.",
  "chatgpt.continue": "Continuar com ChatGPT",
  "chatgpt.codex.title": "ChatGPT (login do Codex)",
  "chatgpt.codex.intro":
    'Também usa seu plano ChatGPT, mas faz login como a ferramenta de linha de comando Codex. Funciona com qualquer conta que use o ChatGPT na web. Tente "Plano ChatGPT" acima primeiro; use este se disser que sua conta não é elegível.',
  "chatgpt.codex.firstUse":
    "Você faz login na página da OpenAI, mas o b4dRoBot entra como a ferramenta Codex. Este não é o caminho da OpenAI para apps de terceiros, e ela pode restringi-lo depois. Em seguida, as conversas dos Bots que o usam vão direto à OpenAI e contam no uso do seu plano; nenhum outro servidor participa. Os tokens ficam criptografados só neste computador, e você pode desconectar quando quiser.",
  "chatgpt.openSource": "Disponível na versão de código aberto",
  "chatgpt.openSourceNote":
    "Esta compilação ainda não faz login com plano ChatGPT; isso vem com a versão de código aberto do b4dRoBot. Você pode usar uma chave de API da OpenAI agora.",
  "chatgpt.firstUse.title": "Você está usando seu plano ChatGPT",
  "chatgpt.firstUse.body":
    "Você faz login na página da OpenAI. Depois, as conversas dos Bots que usam este plano vão direto à OpenAI e contam no uso do seu plano; nenhum outro servidor participa. Os tokens ficam criptografados só neste computador. Você pode definir um limite de uso nos ajustes do ChatGPT ou desconectar quando quiser.",
  "chatgpt.firstUse.confirm": "Entendi, continuar",
  "chatgpt.browser": "Termine o login no navegador.",
  "chatgpt.manual": 'O navegador diz que "não é possível acessar", ou não voltou ao b4dRoBot?',
  "chatgpt.manualHint":
    "Depois do login, o navegador abre um endereço que começa com http://127.0.0.1. Se a página não carregar (por exemplo, o b4dRoBot roda em máquina virtual ou área de trabalho remota e o link abriu no navegador de outro computador), copie o endereço completo da barra e cole aqui.",
  "chatgpt.manualField": "Endereço completo da barra do navegador",
  "chatgpt.manualSubmit": "Concluir login",
  "chatgpt.signedIn": "Conectado como {account}",
  "chatgpt.signedInNoAccount": "Conectado ao ChatGPT",
  "chatgpt.manageUsage": "Gerenciar uso",
  "chatgpt.disconnect": "Desconectar",
  "chatgpt.reauth": "Seu login do ChatGPT expirou. Entre de novo.",
  "chatgpt.limit.title": "Limite de uso atingido",
  "chatgpt.limit.body":
    "O uso do seu plano ChatGPT acabou por enquanto. Gerencie o uso no ChatGPT, ou dê ao Bot um modelo OpenAI (chave de API) nos ajustes para continuar.",
  "chatgpt.error.account_mismatch":
    "Esta conta ChatGPT não é a registrada neste computador. Entre com aquela conta, ou desconecte antes para trocar.",
  "chatgpt.error.verification_failed":
    "A resposta de login da OpenAI não pôde ser verificada, então o login foi recusado.",
  "chatgpt.error.cancelled": "Login cancelado.",
  "chatgpt.error.timeout": "O login expirou. Tente de novo.",
  "chatgpt.error.network": "Não foi possível acessar a OpenAI. Verifique a rede e tente de novo.",
  "chatgpt.error.auth_failed": "A OpenAI não concluiu a autorização. Tente de novo.",
  "chatgpt.error.secrets_unavailable":
    "Não foi possível salvar as credenciais no cofre do sistema (pode precisar aprovar de novo após atualizar o app). Tente de novo e aprove os avisos do sistema.",
  "chatgpt.error.internal": "O login falhou. Tente de novo.",
  "auth.method": "Autenticação",
  "auth.active": "Selecionado",
  "auth.use": "Usar esta autenticação",
  "auth.mode.keys": "Chaves de acesso",
  "auth.mode.profile": "Perfil AWS estático",
  "auth.mode.serviceAccount": "JSON de conta de serviço",
  "auth.mode.adc": "ADC local",
  "auth.region": "Região",
  "auth.profile": "Nome do perfil",
  "auth.accessKeyId": "Access Key ID",
  "auth.secretAccessKey": "Secret Access Key",
  "auth.sessionToken": "Session Token (opcional)",
  "auth.project": "ID do projeto",
  "auth.location": "Local",
  "auth.json": "JSON de conta de serviço",
  "auth.jsonFile": "Escolher arquivo JSON",
  "auth.endpoint": "Endpoint",
  "auth.apiVersion": "Versão da API",
  "auth.deployments": "Mapeamento de implantação (JSON: modelo → implantação)",
  "auth.accountId": "ID da conta",
  "auth.gatewayId": "ID do gateway",
  "auth.apiToken": "Token de API",
  "auth.identityNote":
    "Só uma escolha e salvamento explícitos leem um perfil AWS estático ou ADC service_account / authorized_user. Depois se usa um snapshot criptografado. SSO, roles, metadata e credential_process não são suportados.",
  "auth.cloudNote":
    "Os segredos são criptografados e nunca mais mostrados. Digite todas as credenciais ao substituí-las. O JSON do Vertex é validado e compactado sem arquivos temporários em texto puro.",
  "auth.state.disconnected": "Desconectado",
  "auth.state.notConnected": "Não conectado",
  "auth.state.connecting": "Fazendo login",
  "auth.state.connected": "Conectado",
  "auth.state.reauthRequired": "Entrar de novo",
  "auth.state.error": "O login falhou; tente de novo",
  "models.groupShort.common": "Populares",
  "models.groupShort.cn": "China",
  "models.groupShort.gateway": "Gateways",
  "models.groupShort.cloud": "Nuvem",
  "models.groupShort.fast": "Rápidos",
  "models.groupShort.local": "Local",
  "models.groupShort.all": "Todos",
  "models.groupShort.subscription": "Assinaturas",
  "welcome.model.connect": "Outros provedores",
  "welcome.model.connectNote":
    "Conecte com uma chave de API, credenciais de nuvem ou uma URL própria.",
  "setup.discardProvider":
    "Descartar a configuração não salva e sair? Salvamentos já aceitos não podem ser desfeitos assim.",
  "setup.useLocal": "Configurar este modelo local",
  "setup.onboardingProviderNote":
    "Configure um provedor e depois escolha o modelo de texto que o RoBot vai usar.",
  "setup.retryModelConfirmation": "Tentar confirmar o modelo do RoBot de novo",
  "setup.installHint": "Abra estas instruções de instalação no navegador do sistema:",
  "setup.custom.editNote": "Campos de chave e cabeçalho vazios mantêm as credenciais salvas.",
  "setup.keyUnchanged": "Salvo; deixe vazio para não alterar",
  "setup.savedHeaders": "Cabeçalhos salvos: {names} (valores ocultos)",
  "setup.savedHeadersWithoutNames": "Cabeçalhos salvos (valores ocultos)",
  "setup.replaceHeaders":
    "Digitar cabeçalhos substitui todos os salvos. Informe o conjunto completo de nomes e valores.",
  "setup.saveBeforeDiscovery":
    "A URL, a interface ou alguma credencial mudou. Salve primeiro para buscar modelos com as credenciais salvas, ou informe aqui a chave e os cabeçalhos completos.",
  "setup.headersNote":
    "Os valores dos cabeçalhos nunca aparecem depois de salvos. Campos vazios mantêm os cabeçalhos; escolha limpar para removê-los.",
  "setup.clearHeaders": "Limpar cabeçalhos salvos",
  "setup.remove": "Remover configuração",
  "setup.confirmRemove": "Confirmar remoção",
  "setup.catalogNote":
    "{count} provedores nativos, ou conecte modelos locais e seu próprio gateway.",
  "setup.noModels": "Este provedor não tem modelos disponíveis. Verifique a configuração.",
  "setup.chooseProvider": "Escolha um provedor",
  "setup.chooseModel": "Escolha um modelo",
  "setup.customLabel": "Personalizado (gateway / proxy)",
  "setup.nameRequired": "Informe os dados completos da conexão e selecione pelo menos um modelo.",
  "setup.ollama": "Ollama",
  "setup.lmstudio": "LM Studio",
  "setup.vllm": "vLLM",
  "setup.api": "Chave de API",
  "setup.headerRemove": "Remover cabeçalho",
  "setup.modelRemove": "Remover modelo",
  "setup.preview": "Oi, eu sou o RoBot",
  "setup.modelSaved": "Modelo padrão atualizado",
  "models.addModel.title": "Adicionar um modelo pelo id",
  "models.addModel.note":
    "Para um modelo que este provedor oferece e ainda não está na lista. Usa só a chave e o endereço deste provedor.",
  "models.addModel.placeholder": "ex.: gpt-6.3-sol",
  "models.addModel.add": "Adicionar",
  "models.addModel.remove": "Remover",
  "models.addModel.invalid":
    "Um id de modelo usa só letras, números e . _ - : / @ +, até 200 caracteres.",
  "models.addModel.exists": "{id} já está na lista deste provedor.",
  "models.addModel.works": "{id} adicionado. Um pedido de teste funcionou.",
  "models.addModel.rejected":
    "{provider} não reconhece {id}. Confira a grafia ou se sua conta pode usar este modelo. Você pode removê-lo abaixo.",
  "models.addModel.untested":
    "{id} adicionado, mas o teste não terminou. Tente Testar conexão depois.",
  "models.addedByUser": "Adicionado por você",
  "models.newModels": "{count} modelos novos",
  "models.newModels.one": "1 modelo novo",
  "models.newModels.add": "Adicionar",
  "models.configured": "Provedores configurados",
  "models.noConfigured":
    "Nenhum provedor configurado ainda. Adicione uma chave de API ou conecte um modelo local para começar a conversar.",
  "models.catalog": "Adicionar um provedor",
  "models.search": "Buscar provedores",
  "models.noResults": "Nenhum provedor encontrado",
  "models.providerSettings": "Ajustes do provedor",
  "models.provider": "Provedor",
  "models.model": "Modelo",
  "models.refreshCatalog": "Atualizar lista de modelos",
  "models.catalogRefreshed": "Catálogo do OpenRouter atualizado: {count} modelos.",
  "models.catalogRefreshFailed":
    "Não foi possível atualizar os modelos. A lista anterior foi mantida. Verifique a conexão e tente de novo.",
  "models.catalogRefreshHelp":
    "Busca o catálogo público mais recente do OpenRouter para todos os seletores de modelo. Se falhar, mantém a lista anterior; execuções ativas mantêm o modelo.",
  "models.modelCount": "Modelos: {count}",
  "models.notSetUp": "Ainda não configurado",
  "models.group.all": "Todos",
  "models.group.common": "Populares",
  "models.group.cn": "Provedores chineses",
  "models.group.gateway": "Agregadores e gateways",
  "models.group.cloud": "Provedores de nuvem",
  "models.group.fast": "Inferência rápida",
  "models.group.local": "Local e personalizado",
  "models.group.other": "Outro",
  "models.group.subscription": "Assinaturas",
  "models.auth.oauth": "Login por conta",
  "models.auth.apiKey": "Chave de API",
  "models.auth.cloud": "Credenciais de nuvem",
  "models.auth.custom": "Endpoint personalizado",
  "models.apiKey": "Chave de API",
  "models.pasteKey": "Cole sua chave de API",
  "models.keyNote":
    "Sua chave é criptografada com o cofre de segredos deste computador e nunca mais é mostrada. Cole uma nova para substituir.",
  "models.keyNoteShort": "Criptografada neste computador e nunca mais mostrada.",
  "models.keySaved": "Salva · termina em {hint}",
  "models.notConfigured": "Não configurado",
  "models.envDetected": "Variável de ambiente detectada: {name}",
  "models.import": "Importar",
  "models.source.manual": "Digitada manualmente",
  "models.source.env": "Importada de uma variável de ambiente",
  "models.saveAndTest": "Salvar e testar",
  "models.test": "Testar conexão",
  "models.testing": "Testando conexão…",
  "models.testSuccess": "Conectado · modelos: {count}",
  "models.testFailed": "A conexão falhou: {reason}",
  "models.removeConfirm":
    "Apagar a configuração de {provider}? Os modelos dele ficam indisponíveis até você configurar de novo.",
  "models.keyInvalid":
    "A chave não pode ser vazia, ter quebras de linha ou espaços nas pontas, nem começar com !.",
  "models.secretStoreTimeout":
    "O sistema pode estar pedindo para definir ou desbloquear a senha do chaveiro. Depois, clique em Tentar de novo.",
  "models.secretStoreTemporary":
    "O cofre de chaves do sistema está temporariamente indisponível. Tente em instantes.",
  "models.noSecretStore":
    "Este computador não tem cofre de segredos do sistema. Chaves de API não podem ser salvas com segurança.",
  "models.cloudSoon": "Credenciais de nuvem serão suportadas em uma versão futura.",
  "models.custom.add": "Adicionar provedor personalizado",
  "models.custom.name": "Nome",
  "models.custom.namePlaceholder": "Por exemplo: Ollama local",
  "models.custom.baseUrl": "URL base",
  "models.custom.baseUrlHint":
    "Informe a URL do serviço e escolha uma API. OpenAI acrescenta /v1, a menos que o caminho já tenha uma versão ou termine em /openapi. Google acrescenta /v1beta; uma versão final existente é mantida. Anthropic acrescenta /v1 e só suporta essa versão.",
  "models.custom.api": "Formato da API",
  "models.custom.api.openai-completions": "OpenAI Chat Completions",
  "models.custom.api.openai-responses": "OpenAI Responses",
  "models.custom.api.anthropic-messages": "Anthropic Messages",
  "models.custom.api.google-generative-ai": "Google Generative AI",
  "models.custom.key": "Chave de API (opcional para modelos locais)",
  "models.custom.headers": "Cabeçalhos personalizados",
  "models.custom.addHeader": "Adicionar cabeçalho",
  "models.custom.headerName": "Nome do cabeçalho",
  "models.custom.headerValue": "Valor do cabeçalho",
  "models.custom.fetchModels": "Buscar modelos",
  "models.custom.fetchingModels": "Buscando modelos…",
  "models.custom.noModels": "Nenhum modelo encontrado. Você pode adicionar um manualmente.",
  "models.custom.fetchError": "Não foi possível buscar modelos. Confira a URL e a conexão.",
  "models.custom.addModel": "Adicionar modelo manualmente",
  "models.custom.modelId": "ID do modelo",
  "models.custom.contextWindow": "Janela de contexto (tokens)",
  "models.custom.modelName": "Nome de exibição do modelo",
  "models.custom.selectModels": "Selecionar modelos",
  "models.custom.maxTokens": "Máximo de tokens de saída",
  "models.custom.inferred": "Detectado automaticamente de {source}",
  "models.custom.manual": "Ajustes manuais",
  "models.custom.provider": "Salvo a partir do retorno do provedor",
};

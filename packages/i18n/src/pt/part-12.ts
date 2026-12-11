import type { TranslationKey } from "../zh.ts";

export const part12: Partial<Record<TranslationKey, string>> = {
  "skills.empty":
    "Nenhuma habilidade ainda. Ensine uma vez, escolha das conexões ou peça a {bot} na conversa para salvar o que fez.",
  "skills.failed": "Não foi possível carregar as habilidades.",
  "skills.more": "Mais habilidades",
  "skills.source.taught": "Adicionado por você",
  "skills.source.proposed": "Proposta pelo Bot",
  "skills.source.team": "Modelo de equipe",
  "skills.section.mine": "Habilidades",
  "skills.section.plans": "Planos salvos",
  "skills.view": "Ver",
  "skills.rowActions": "Mais sobre {name}",
  "skills.add": "Adicionar",
  "skills.pick": "Das conexões",
  "skills.pick.title": "Escolher das conexões · {bot}",
  "skills.pick.intro": "Habilidades e MCP marcados são dados a {bot}; desmarque para tirar.",
  "skills.pick.confirmGroup":
    "Use um conjunto separado de habilidades neste grupo. O primeiro salvamento substitui os padrões do Bot; eles não entram sozinhos.",
  "skills.pick.saving": "Salvando habilidades ({done}/{total}); copiar as grandes pode demorar…",
  "skills.pick.introGroup":
    "Habilidades marcadas são dadas a {bot} neste grupo e MCP marcados a este grupo; desmarque para tirar.",
  "skills.pick.skills": "Habilidades",
  "skills.pick.done": "Concluído",
  "skills.pick.mcp": "MCP",
  "skills.pick.builtin": "Método incluído",
  "skills.pick.skillsEmpty": "A página Conexões não tem habilidades ainda.",
  "skills.pick.mcpEmpty": "A página Conexões não tem MCP ainda.",
  "skills.pick.elsewhere": "Para criar habilidade ou adicionar MCP, vá em Conexões.",
  "skills.pick.openConnections": "Abrir Conexões",
  "skills.meta.fromRole": "De {name}",
  "skills.meta.fromTeam": "De um modelo de equipe",
  "skills.plansEmpty":
    "Nenhum plano salvo. Quando todas as etapas de um plano passarem, use “Salvar como plano reutilizável” na mensagem de conclusão.",
  "skills.plansFailed": "Não foi possível carregar os planos salvos.",
  "skills.planActions": "Mais sobre {name}",
  "skills.rename": "Renomear",
  "skills.renameLabel": "Novo nome",
  "skills.source.imported": "Importada",
  "skills.usedNever": "Nunca usado",
  "skills.usedAt": "Usado {when}",
  "skills.paramsShort": "Preencher: {params}",
  "skills.enable": "Ativar {name}",
  "skills.back": "Habilidades",
  "skills.detail.params": "Preencher a cada vez",
  "skills.detail.noParams": "Nada a preencher",
  "skills.detail.default": "Padrão: {value}",
  "skills.detail.lastUsed": "Usado por último",
  "skills.detail.body": "Conteúdo da habilidade",
  "skills.source.title": "Origem e versão",
  "skills.source.from": "De",
  "skills.source.local": "Importada deste computador",
  "skills.source.version": "Versão",
  "skills.source.versionValue": "{version} · {digest} · importada {date}",
  "skills.source.noVersion": "{digest} · importada {date}",
  "skills.source.checked": "Verificada {when}",
  "skills.update.check": "Buscar atualização",
  "skills.update.checkFolder": "Escolher pasta…",
  "skills.update.checkFile": "Escolher zip…",
  "skills.update.checking": "Verificando…",
  "skills.update.latest": "Atualizada ({version})",
  "skills.update.latestUnknown": "Atualizada",
  "skills.update.available": "Atualização disponível ({version})",
  "skills.update.availableUnknown": "Atualização disponível",
  "skills.update.rollback": "Voltar à versão anterior",
  "skills.update.dialog.title": "Atualizar {name} para {version}?",
  "skills.update.dialog.titleUnversioned": "Atualizar “{name}”?",
  "skills.update.dialog.fromTo": "Versão",
  "skills.update.dialog.files": "Arquivos",
  "skills.update.dialog.filesValue":
    "{added} novos · {modified} alterados · {removed} removidos ({before} → {after} arquivos)",
  "skills.update.dialog.skillMd": "SKILL.md",
  "skills.update.dialog.skillMdSame": "Nenhuma mudança no SKILL.md.",
  "skills.update.dialog.truncated":
    "SKILL.md longo demais; só os primeiros {chars} caracteres foram comparados.",
  "skills.update.dialog.runtimeChanged":
    "Os requisitos mudaram: será preciso preparar o runtime de novo após atualizar.",
  "skills.update.dialog.runtimeSame":
    "Os requisitos não mudaram: o runtime preparado continua valendo.",
  "skills.update.dialog.keep": "Manter a versão atual",
  "skills.update.dialog.apply": "Atualizar",
  "skills.update.applied": "Atualizada para {version}.",
  "skills.update.appliedUnknown": "Atualizada.",
  "skills.update.rolledBack": "Voltou à versão anterior.",
  "skills.update.readonlyNote":
    "Busque atualizações e prepare o runtime em Conexões › Habilidades.",
  "skills.runtime.title": "Runtime",
  "skills.runtime.badge.not_required": "Não é necessário",
  "skills.runtime.badge.not_prepared": "Não preparado",
  "skills.runtime.badge.preparing": "Preparando",
  "skills.runtime.badge.ready": "Pronto",
  "skills.runtime.badge.failed": "Falhou",
  "skills.runtime.badge.needs_prepare": "Precisa preparar",
  "skills.runtime.badge.unavailable": "Indisponível",
  "skills.runtime.loadFailed.timeout": "A leitura do runtime expirou. Escolha Tentar de novo.",
  "skills.runtime.loadFailed.verifying":
    "O pacote ainda está sendo verificado, então o runtime não pode ser lido; lê sozinho quando terminar.",
  "skills.runtime.loadFailed.other": "Falha ao ler o runtime. Escolha Tentar de novo.",
  "skills.runtime.notRequired": "Esta habilidade não precisa de runtime extra.",
  "skills.runtime.needs": "Precisa de {what}.",
  "skills.runtime.python": "Python",
  "skills.runtime.node": "runtime JavaScript",
  "skills.runtime.packageCount": "{count} pacotes",
  "skills.runtime.found": "{command} {version} encontrado neste computador.",
  "skills.runtime.notFound": "Nenhum {what} neste computador ainda.",
  "skills.runtime.prepare": "Preparar runtime",
  "skills.runtime.reprepare": "Preparar de novo",
  "skills.runtime.remove": "Remover ambiente",
  "skills.runtime.removeConfirm":
    "Remover o ambiente desta habilidade? Só a pasta do ambiente é apagada; a habilidade fica e precisa ser preparada antes de usar.",
  "skills.runtime.removeDone": "Ambiente removido.",
  "skills.runtime.packages": "Ver pacotes",
  "skills.runtime.hidePackages": "Ocultar pacotes",
  "skills.runtime.noPackages": "Os arquivos de dependência não listam pacotes.",
  "skills.runtime.log": "Ver log técnico",
  "skills.runtime.hideLog": "Ocultar log técnico",
  "skills.runtime.logEmpty": "Nenhum log ainda.",
  "skills.runtime.cancel": "Cancelar",
  "skills.runtime.retryInSkills": "Prepare o runtime na página de habilidades de {bot}",
  "skills.runtime.retry": "Tentar de novo",
  "skills.runtime.recheck": "Verificar de novo",
  "skills.runtime.progress": "{phase} {done} / {total}",
  "skills.runtime.phase.create": "Criando o ambiente",
  "skills.runtime.phase.dependencies": "Instalando dependências",
  "skills.runtime.phase.resolve": "Vendo quais pacotes são necessários",
  "skills.runtime.phase.verify": "Verificando o ambiente",
  "skills.runtime.readyLine": "Pronto · {interpreter} · {count} pacotes · {size}",
  "skills.runtime.needsPrepare":
    "Precisa preparar: o interpretador sumiu, ou a versão ou os requisitos mudaram.",
  "skills.runtime.notPrepared": "Esta habilidade precisa do runtime preparado antes de rodar.",
  "skills.runtime.preparing": "Preparando; poderá usar quando terminar.",
  "skills.runtime.reason.uv_download_failed":
    "Não foi possível baixar ou instalar o componente de runtime Python. Tente de novo.",
  "skills.runtime.reason.uv_checksum_mismatch":
    "O componente Python baixado falhou na verificação e foi descartado. Tente de novo.",
  "skills.runtime.reason.uv_network_failed":
    "Não foi possível alcançar o componente de runtime Python. Verifique o proxy e tente de novo.",
  "skills.runtime.reason.uv_unsupported_platform":
    "O componente de runtime Python não está disponível para este computador.",
  "skills.runtime.reason.uv_cleanup_unconfirmed":
    "O instalador não confirmou que saiu. Tente depois.",
  "skills.runtime.reason.uv_isolation_unavailable":
    "Este computador não oferece o isolamento necessário para preparar Python.",
  "skills.runtime.reason.node_isolation_unavailable":
    "Este computador não oferece o isolamento necessário para preparar JavaScript.",
  "skills.runtime.reason.node_dependencies_unreviewable":
    "O b4dRoBot não verificou quais pacotes JavaScript seriam instalados e de onde vêm. Peça ao autor uma versão com lockfile npm atual e pacotes do registro oficial.",
  "skills.runtime.reason.python_requirement_unsupported":
    "A faixa de versão do Python ou a declaração de dependências não é suportada.",
  "skills.runtime.reason.python_workspace_boundary":
    "A raiz do runtime gerenciado falhou na verificação de espaço. As permissões de comandos comuns não mudaram.",
  "skills.runtime.reason.node_not_found":
    "O runtime JavaScript incluído no b4dRoBot está indisponível. Atualize ou reinstale.",
  "skills.runtime.reason.node_version_unsatisfied":
    "Esta habilidade exige outra versão do runtime JavaScript. Atualize o b4dRoBot ou fale com o autor.",
  "skills.runtime.reason.install_failed":
    "Não foi possível instalar as dependências. Tente de novo ou peça versões compatíveis ao autor.",
  "skills.runtime.reason.cancelled": "Preparação cancelada.",
  "skills.runtime.reason.plan_changed":
    "O plano do runtime mudou (interpretador ou dependências); revise antes de preparar.",
  "skills.runtime.approval.title": "Preparar um runtime para {name}?",
  "skills.runtime.approval.uses": "Componente de runtime",
  "skills.runtime.approval.usesValue": "{interpreter} (já neste computador)",
  "skills.runtime.approval.runs": "Executa",
  "skills.runtime.approval.managedPython":
    "Baixa o componente de runtime Python (cerca de {size} MB) e o Python {python} (cerca de 30–60 MB) se precisar.",
  "skills.runtime.approval.writesPython":
    "O ambiente desta habilidade, o Python e o cache de download",
  "skills.runtime.approval.runsPython": "Cria o runtime e instala {count} dependências",
  "skills.runtime.approval.runsNode": "Instala os pacotes JavaScript desta habilidade",
  "skills.runtime.approval.reviewedPackages": "Pacotes cobertos por esta aprovação",
  "skills.runtime.approval.network": "Rede",
  "skills.runtime.approval.networkDomains": "Sites permitidos: {domains}.",
  "skills.runtime.approval.writes": "Escritas",
  "skills.runtime.approval.writesValue": "Só a pasta do ambiente desta habilidade",
  "skills.runtime.approval.risk":
    "A preparação baixa pacotes de terceiros num ambiente isolado. Continue só se confiar na habilidade e nos pacotes.",
  "skills.runtime.approval.notNow": "Agora não",
  "skills.runtime.approval.confirm": "Preparar",
  "skills.runtime.error.planChanged":
    "O plano do runtime mudou (interpretador ou dependências); abra o cartão de preparação de novo.",
  "skills.compatibility.counts":
    "{unavailable} indisponíveis · {partial} em parte utilizáveis · {notice} notas",
  "skills.compatibility.none": "Nenhum problema de compatibilidade.",
  "skills.error.skill_runtime_plan_changed":
    "O plano do runtime mudou (interpretador ou dependências); abra o cartão de preparação de novo.",
  "skills.trial": "Testar uma vez",
  "skills.routine": "Transformar em rotina",
  "skills.edit": "Editar",
  "skills.delete": "Apagar",
  "skills.deleteMenu": "Apagar…",
  "skills.deleteConfirm":
    'Apagar a habilidade "{name}"? {bot} não vai mais usá-la. Não dá para desfazer.',
  "skills.trialSent": "Pedi a {bot} na conversa para testar uma vez.",
  "skills.trialBlocked":
    "Não dá para enviar mensagens agora. Tente depois da tarefa ou aprovação atual.",
  "skills.trialUnavailable": "Abra a conversa com {bot} para testar.",
  "skills.editor.markdown": "SKILL.md",
  "skills.editor.markdownHint":
    "Entre as duas linhas ---, escreva name (o nome) e description (quando usar; {bot} decide por isso); os passos vão abaixo. Valores que mudam vão entre chaves, com padrões em b4drobot-params dentro de metadata.",
  "skills.editor.template":
    '---\nname: <Nome da habilidade>\ndescription: <Quando usar: o que o usuário diz ou quer, em uma linha>\n---\n\n# <Nome da habilidade>\n\n## Quando usar\n<Uma ou duas frases sobre quando vale; pode dizer quando não vale.>\n\n## Passos\n1. <Um passo por linha, em ordem. Valores que mudam vão entre chaves, como {date}.>\n2. <Para valor padrão, adicione metadata: entre as duas linhas ---, depois uma linha recuada b4drobot-params: [{"name":"date","default":"esta semana"}].>\n\n## Observações\n- <O que confirmar antes e o que não fazer.>\n',
  "skills.editor.issues": "Ainda não salvo. Corrija antes:",
  "skills.editor.issue.front_matter":
    "Falta o cabeçalho: comece com uma linha ---, depois name e description, e feche com outra linha ---.",
  "skills.editor.issue.name_missing": "Digite o nome da habilidade.",
  "skills.editor.issue.name_too_long": "Use até 80 caracteres no nome.",
  "skills.editor.issue.name_invalid": "O nome tem um caractere não suportado.",
  "skills.editor.issue.description_missing": "Descreva em uma frase quando usar.",
  "skills.editor.issue.description_too_long":
    "Use até 1.024 caracteres para descrever quando usar.",
  "skills.editor.issue.description_invalid": "A descrição tem um caractere não suportado.",
  "skills.editor.issue.body_missing": "Digite os passos da habilidade.",
  "skills.editor.issue.body_too_large": "O corpo é longo demais (máximo 256 KB).",
  "skills.editor.issue.body_invalid": "O corpo tem caracteres não suportados.",
  "skills.editor.issue.params_invalid":
    "b4drobot-params em metadata não é válido: deve ser um array JSON de até 20 itens, cada um com name único (letras, números ou _) e default e description opcionais.",
  "skills.editor.files": "Arquivos da habilidade",
  "skills.editor.newFile": "Novo arquivo",
  "skills.editor.uploadFile": "Enviar arquivo",
  "skills.editor.uploadFolder": "Enviar pasta",
  "skills.editor.newPath": "Caminho do arquivo",
  "skills.editor.newPathHint":
    "Relativo à pasta da habilidade; pode ter subpastas, como scripts/check.sh ou reference/api.md.",
  "skills.editor.addFile": "Adicionar",
  "skills.editor.pathInvalid":
    "Caminho não permitido: sem .., sem / inicial, sem caracteres ou nomes que o Windows proíbe, e não pode ser SKILL.md.",
  "skills.editor.pathExists": "Já existe um arquivo ou pasta com este nome (ignorando maiúsculas).",
  "skills.editor.fileText": "Conteúdo de {path}",
  "skills.editor.deleteFile": "Apagar arquivo",
  "skills.editor.deleteFileConfirm": 'Apagar "{path}" desta habilidade? Vale quando você salvar.',
  "skills.editor.binaryTag": "Binário",
  "skills.editor.binary":
    "Arquivo binário ({size}); não dá para editar aqui. Apague ou envie outro com o mesmo nome.",
  "skills.editor.scriptNote":
    "Script é só um arquivo da habilidade: não roda aqui e é salvo sem permissão de execução; quando {bot} quiser rodar, vale a aprovação de sempre.",
  "skills.write.noBots": "Não há Bot para salvar. Crie um antes.",
  "skills.write.copyFailed": "Salva para {saved}, mas não pôde ser copiada para {bot}:",
  "skills.error.skill_name_exists": "Já existe uma habilidade com este nome. Escolha outro.",
  "skills.error.skill_invalid":
    "Não cabe: nome até 80 caracteres, descrição de uma linha até 1024, passos não vazios, no máximo 20 parâmetros com nomes únicos.",
  "skills.error.skill_file_unavailable": "Não foi possível ler o arquivo da habilidade.",
  "skills.error.skill_not_found": "Esta habilidade não existe mais.",
  "skills.error.skill_bot_unavailable": "Este Bot está arquivado; as habilidades não podem mudar.",
  "skills.error.skill_import_invalid":
    "Nenhuma habilidade utilizável: precisa de um SKILL.md começando com name e description, seguido dos passos.",
  "skills.error.skill_installation_template":
    "Este é um modelo de instalação. Instale o programa antes e importe a habilidade gerada.",
  "skills.error.skill_import_unsupported":
    "Só é possível importar um SKILL.md (ou outro .md ou .txt), um pacote .zip ou uma pasta de habilidade.",
  "skills.error.skill_import_too_large": "O pacote passa de 2 GB no total.",
  "skills.error.skill_import_file_too_large":
    "Um arquivo do pacote passa de 1 GB; remova e importe de novo.",
  "skills.error.skill_attachment_too_large":
    "Cada anexo pode ter até 5 MiB. Compacte ou escolha um menor.",
  "skills.error.skill_import_too_many_files": "O pacote tem mais de 50.000 arquivos.",
  "skills.error.skill_import_unsafe":
    "O pacote tem links, arquivos especiais ou nomes inseguros (como .., caminhos absolutos, nomes proibidos no Windows ou que diferem só em maiúsculas), então não pode ser importado.",
  "skills.error.skill_import_unreadable": "Não foi possível ler este arquivo ou pasta.",
  "skills.error.skill_import_permission":
    "O b4dRoBot não lê nem escreve neste local. Mova a pasta para dentro da sua pasta pessoal e importe de novo; no Mac você também pode permitir em Ajustes do Sistema › Privacidade e Segurança › Arquivos e Pastas.",
  "skills.error.skill_import_disk_full":
    "Disco cheio, então não foi importada. Libere espaço e tente de novo.",
  "skills.error.skill_import_cancelled": "Importação cancelada; nada foi salvo.",
  "skills.error.skill_import_timeout":
    "A importação parou sem progresso; os arquivos estão lentos (unidade de rede, por exemplo) ou em uso.",
  "skills.error.skill_update_unavailable":
    "Esta habilidade não tem origem que possa ser buscada de novo; escolha a pasta ou zip para ver atualizações.",
  "skills.error.skill_update_source_required":
    "Sem origem registrada ainda; importe mais uma vez antes de buscar atualizações ou voltar versão.",
  "skills.error.skill_update_none": "Não há atualização a aplicar nem versão anterior a restaurar.",
  "skills.error.skill_update_expired":
    "A versão anterior passou dos 7 dias e foi limpa, então não pode ser restaurada.",
  "skills.error.skill_preview_expired": "A prévia expirou. Importe de novo.",
  "skills.error.skill_picker_unavailable":
    "Não dá para abrir o seletor agora. Abra a janela do b4dRoBot e tente de novo.",
  "skills.error.skill_picker_busy": "Já há um seletor de arquivos aberto.",
  "skills.error.skill_proposal_closed": "Este cartão já foi tratado.",
  "skills.error.skill_proposal_unavailable": "Esta proposta não está mais disponível.",
  "skills.error.skill_files_invalid":
    "Um nome de arquivo não é permitido (como .., nome proibido no Windows, diferença só em maiúsculas, ou arquivo com nome de pasta); nada foi salvo.",
  "skills.error.skill_upload_expired": "Os arquivos enviados expiraram. Envie de novo e salve.",
  "skills.error.skill_upload_batch_too_large":
    "Anexos grandes demais para um envio. Adicione e salve em lotes menores.",
  "skills.error.skill_upload_full":
    "Há anexos não salvos demais. Salve o rascunho e reabra para adicionar mais.",
  "skills.error.skill_upload_empty": "Não há arquivos nesta pasta.",
  "skills.error.skill_upload_skill_file":
    "Edite o SKILL.md no primeiro arquivo da lista; para trocar a habilidade inteira, use Importar.",
  "skills.error.failed": "Não funcionou. Tente de novo.",
  "skills.import.title": "Importar habilidade · {name}",
  "skills.import.from": "De {file} ({size}, {count} arquivos). Leia tudo antes de decidir.",
  "skills.import.only":
    "Só este SKILL.md é importado. Para levar scripts e referências, importe a pasta inteira ou um .zip.",
  "skills.import.skipped": "mais {count} arquivos fora da pasta da habilidade não são importados.",
  "skills.import.skillFile": "SKILL.md completo",
  "skills.import.scripts": "Scripts e programas · {count}",
  "skills.import.files": "Todos os arquivos · {count}",
  "skills.import.view": "Ver",
  "skills.import.hide": "Ocultar",
  "skills.import.binary": "Arquivo binário; não pode ser mostrado como texto.",
  "skills.import.binaryProgram": "Programa binário; não pode ser mostrado como texto.",
  "skills.import.scriptTag": "Script",
  "skills.import.warn":
    "Esta habilidade vem de fora e não é confiável. O allowed-tools é ignorado; cada passo segue as permissões de {bot}.",
  "skills.import.scriptWarn":
    "Contém {count} scripts ou programas. Nunca rodam sozinhos: {bot} só os roda como qualquer comando, com a aprovação de sempre, nunca liberados só por virem de uma habilidade.",
  "skills.import.confirm": "Importar",
  "skills.import.done": '"{name}" importada.',
  "skills.link.title": "Importar por link",
  "skills.link.subtitle": "Funciona com repositórios públicos do GitHub e links .zip https.",
  "skills.link.label": "Link",
  "skills.link.resolve": "Ler link",
  "skills.link.found": "Fonte encontrada",
  "skills.link.repo": "Repositório",
  "skills.link.size": "Cerca de {size} para baixar",
  "skills.link.sizeUnknown":
    "O tamanho só se sabe ao baixar; para depois de 2 GB ou 50.000 arquivos.",
  "skills.link.info": "Só baixado e analisado; nada é executado.",
  "skills.link.download": "Baixar e pré-visualizar",
  "skills.link.downloading": "Baixando · {size}",
  "skills.link.downloadingTotal": "Baixando · {done} / cerca de {total} ({percent}%)",
  "skills.link.scanning": "Analisando a fonte…",
  "skills.link.picked": "{count} selecionadas · {size}",
  "skills.link.next": "Pré-visualizar e importar",
  "skills.link.source": "Link",
  "skills.preview.source": "Origem",
  "skills.preview.size": "Tamanho",
  "skills.preview.sizeValue": "{size} · {count} arquivos",
  "skills.preview.largest": "Maior pasta",
  "skills.preview.largestValue": "{name} · {size}",
  "skills.preview.storage":
    "Salva na pasta de dados do b4dRoBot e usável só pelo Bot a que foi atribuída.",
  "skills.preview.runtime": "Runtime",
  "skills.preview.moreDetails": "Detalhes",
  "skills.tools.offer":
    "{name} ({package} de {source}) ainda não está neste computador; o b4dRoBot pode instalar.",
  "skills.tools.install": "Deixar o b4dRoBot instalar",
  "skills.tools.myself": "Eu instalo",
  "skills.tools.back": "Voltar",
  "skills.tools.copy": "Copiar comando",
  "skills.tools.cardTitle": "Instalar {name}",
  "skills.tools.cardBody":
    "“{skill}” usa {name}. O b4dRoBot vai baixar {package} {version} de {site} — exatamente esta versão, nunca atualizada sozinha.",
  "skills.tools.cardWhere":
    "Vai para a pasta do próprio b4dRoBot, não para o sistema nem o terminal, e só Bots com esta habilidade rodam. Você pode remover quando quiser.",
  "skills.tools.cardScripts":
    "Na instalação, ele roda o próprio passo de preparação (por exemplo, baixar o programa). Isso roda isolado: só escreve na própria pasta e só acessa o registro de pacotes e downloads do GitHub.",
  "skills.tools.cardWindows":
    "No Windows a instalação não é isolada, então o b4dRoBot pula o passo de preparação do pacote e só coloca os arquivos.",
  "skills.tools.cardWindowsScripts":
    "No Windows a instalação não é isolada. Este pacote roda um passo próprio ao instalar, então vamos perguntar de novo.",
  "skills.tools.scriptsTitle": "Confirme de novo: o passo de preparação de {name} não roda isolado",
  "skills.tools.scriptsBody":
    "O passo de preparação de {package} roda direto neste Windows, sem isolamento: pode acessar a rede e mudar qualquer arquivo da sua conta. Fica registrado em atividade. Continue só se confiar no pacote; na dúvida, cancele e instale você mesmo.",
  "skills.tools.scriptsConfirm": "Instalar mesmo assim",
  "skills.tools.confirm": "Instalar",
  "skills.tools.notNow": "Agora não",
  "skills.tools.installing": "Instalando {name}; costuma levar um ou dois minutos…",
  "skills.tools.installed": "{name} {version} instalado. Bots com esta habilidade já podem rodar.",
  "skills.tools.managed": "{name} foi instalado pelo b4dRoBot (versão {version}).",
  "skills.tools.found": "{name} está neste computador.",
  "skills.tools.recheck": "Instalei, verificar de novo",
  "skills.tools.stillMissing":
    "{name} ainda não foi achado. Depois de instalar, talvez precise reabrir o terminal ou o b4dRoBot.",
  "skills.tools.systemCopy":
    "{name} é um programa de sistema; o b4dRoBot não instala esses. Copie o comando e rode no terminal:",
  "skills.tools.systemNoCommand":
    "{name} precisa ser instalado por você; siga as instruções oficiais e escolha “Instalei, verificar de novo”.",
  "skills.tools.manualIntro": "Você também pode instalar rodando no terminal:",
  "skills.tools.advanced": "Avançado",
  "skills.tools.advanced.manager": "Registro",
  "skills.tools.advanced.network": "Conexões permitidas",
  "skills.tools.advanced.networkAll": "Sem restrição (sem isolamento no Windows)",
  "skills.tools.advanced.folder": "Local da instalação",
  "skills.tools.advanced.command": "Comando executado",
  "skills.tools.unused":
    "Nenhuma habilidade usa mais {names}. Remover também da pasta do b4dRoBot?",
  "skills.tools.remove": "Remover",
  "skills.tools.keep": "Manter",
  "skills.tools.removeFailed":
    "Não foi possível remover; um comando pode estar usando. Tente depois.",
  "skills.tools.reason.install_failed":
    "{name} não instalou. Tente de novo, ou instale com o comando abaixo.",
  "skills.tools.reason.install_network_failed":
    "Não foi possível alcançar o registro de pacotes, então {name} não instalou. Verifique rede ou proxy.",
  "skills.tools.reason.install_package_missing": "O registro não tem este pacote ou versão.",
  "skills.tools.reason.install_wheel_missing":
    "Este programa Python não tem arquivo de instalação pronto, e o b4dRoBot não compila no seu computador. Instale você mesmo.",
  "skills.tools.reason.install_timed_out":
    "A instalação demorou demais e foi parada. Tente de novo.",
  "skills.tools.reason.program_not_in_package":
    "Este pacote não tem um programa chamado {name}, e o b4dRoBot não instala um parecido. Siga as instruções da fonte.",
  "skills.tools.reason.program_missing_after_install":
    "A instalação terminou mas {name} não foi achado. Tente de novo ou instale você mesmo.",
  "skills.tools.reason.registry_unavailable":
    "O registro não retornou dados de versão agora. Tente depois.",
  "skills.tools.reason.isolation_unavailable":
    "Isolamento indisponível neste computador agora, então nada foi instalado. Instale você mesmo.",
  "skills.tools.reason.node_not_found":
    "O Node.js incluído no b4dRoBot está indisponível, então o programa não pode ser instalado.",
  "skills.tools.reason.platform_unsupported":
    "O b4dRoBot ainda não instala programas neste sistema. Instale você mesmo.",
  "skills.tools.reason.uv_unsupported_platform":
    "O b4dRoBot ainda não instala programas Python neste sistema. Instale você mesmo.",
  "skills.tools.reason.uv_download_failed":
    "Não foi possível baixar a ferramenta de instalação do Python. Verifique a rede.",
  "skills.tools.reason.uv_checksum_mismatch":
    "A ferramenta baixada não bateu o checksum e foi descartada. Tente depois.",
  "skills.tools.reason.uv_network_failed":
    "Não foi possível alcançar o site de download. Verifique rede ou proxy.",
  "skills.tools.reason.windows_proxy_credentials":
    "Seu proxy pede usuário e senha, que o b4dRoBot não entrega a um instalador. Use um sem senha, ou instale você mesmo.",
  "skills.tools.reason.cancelled": "A instalação foi cancelada.",
  "skills.tools.reason.plan_changed":
    "Estes detalhes estão desatualizados. Escolha “Deixar o b4dRoBot instalar” de novo.",
  "skills.preview.cli.title": "Programas necessários",
  "skills.preview.cli.refresh": "Verificar de novo",
  "skills.preview.cli.template":
    "Este é um modelo de instalação, não uma habilidade pronta. Instale {names} antes para gerar a habilidade e depois traga deste computador.",
  "skills.preview.cli.templateShort": "Modelo de instalação (instale o programa antes)",
  "skills.preview.cli.templateUnknown":
    "Este é um modelo de instalação, não uma habilidade pronta. Siga as instruções do projeto de origem para gerar a habilidade e depois traga deste computador.",
  "skills.preview.cli.instructions":
    "Veja as instruções de instalação da origem e instale o programa antes de usar.",
  "skills.preview.cli.openPermissions": "Abrir permissões do Bot",
  "skills.preview.cli.found": "Precisa de {name}; encontrado neste computador.",
  "skills.preview.cli.missing":
    "Esta habilidade precisa de {name}, não encontrado neste computador.",
  "skills.preview.cli.unknown":
    "Esta habilidade precisa de {name}; não foi possível verificar a instalação.",
  "skills.preview.cli.install":
    "Os documentos de origem dão um comando de instalação. Revise a fonte e o que instala; o b4dRoBot não roda por você.",
  "skills.preview.cli.copy": "Copiar comando de instalação",
  "skills.preview.cli.copied": "Copiado",
  "skills.preview.cli.configFolder":
    "Os documentos citam {path}. Se o programa precisar escrever lá, libere essa pasta nas permissões do Bot.",
  "skills.preview.runtimeValue": "{name} {version}",
  "skills.preview.packages": "Precisa de: {names}",
  "skills.preview.environment": "Variáveis de ambiente que pode ler (só nomes): {names}",
  "skills.preview.noRuntime": "Sem runtime extra.",
  "skills.preview.licenseWarn":
    "Estes arquivos têm licença GPL / AGPL; verifique antes de usar: {files}",
  "skills.preview.licenseOk": "Nenhum arquivo com licença GPL / AGPL.",
  "skills.preview.assign": "Atribuída a",
  "skills.preview.startsOff": 'Vem desligada e sem Bot; escolha depois quem usa em "Dar a um Bot".',
  "skills.preview.uncertain":
    "「{name}」 pode ou não ter sido importada. Feche e confira a lista antes de importar de novo.",
  "skills.preview.progress": "{done}/{total} arquivos copiados",
  "skills.preview.queue": "mais {count} serão pré-visualizadas depois desta.",
  "skills.preview.only": "Esta é a última.",
  "skills.preview.done": "{count} habilidades importadas.",
  "skills.preview.existed": '"{name}" já existia, então esta cópia foi salva como "{saved}".',
  "skills.preview.failed": '"{name}" não foi importada; tente de novo.',
  "skills.preview.local.file": "Um arquivo neste Mac",
  "skills.preview.local.folder": "Uma pasta neste Mac",
  "skills.preview.close": "Concluído",
  "skills.preview.stopUnconfirmed":
    "Pedimos a parada, mas o trabalho em segundo plano não confirmou o fim. Importações inacabadas nunca repetem sozinhas. Feche de novo para dispensar.",
  "skills.proposal.title": "{bot} quer salvar isto como habilidade",
  "skills.proposal.decline": "Não, obrigado",
  "skills.proposal.accept": "Salvar como habilidade",
  "skills.proposal.accepted": 'Salva como a habilidade "{name}"',
  "skills.proposal.declined": "Esta habilidade não foi salva",
  "skills.proposal.expired": "Esta proposta expirou",
  "skills.proposal.view": "Ver habilidade",
  "skills.proposal.steps": "Mostrar passos",
  "skills.tool.propose": "Proposta de habilidade",
  "skills.teamPreview": "{count} habilidades: {names}",
  "skills.audit.created": 'Criou a habilidade "{name}"',
  "skills.audit.imported": 'Importou a habilidade "{name}"',
  "skills.audit.importedPackage":
    'Importou a habilidade "{name}" ({files} arquivos, {scripts} scripts)',
  "skills.audit.assigned": 'Deu a habilidade "{name}" a {bot}',
  "skills.audit.unassigned": 'Tirou a habilidade "{name}" de {bot}',
  "skills.audit.tool.requested":
    'Ofereceu instalar {program} ({package}) para a habilidade "{skill}"',
  "skills.audit.tool.approved":
    'Confirmou instalar {program} ({package}) para a habilidade "{skill}"',
  "skills.audit.tool.approvedScripts":
    'Confirmou instalar {program} ({package}) para a habilidade "{skill}"; os passos de instalação rodam sem isolamento no Windows',
  "skills.audit.tool.declined": 'Não instalou {program} para a habilidade "{skill}"',
  "skills.audit.tool.installed": 'Instalou {program} ({package}) para a habilidade "{skill}"',
  "skills.audit.tool.failed": 'Falha ao instalar {program} para a habilidade "{skill}"',
  "skills.audit.tool.removed": "Removeu {program} ({package}), que o b4dRoBot tinha instalado",
  "skills.detail.files": "Arquivos incluídos · {count}",
  "skills.detail.loadFiles": "Ver arquivos de apoio",
  "skills.detail.filesNote":
    "{bot} lê estes arquivos mas não muda; rodar um script deles exige aprovação como sempre.",
  "skills.detail.filesMore": "mais {count} arquivos não mostrados",
  "skills.audit.updated": 'Editou a habilidade "{name}"',
  "skills.audit.removed": 'Apagou a habilidade "{name}"',
  "skills.audit.enabled": 'Ativou a habilidade "{name}"',
  "skills.audit.disabled": 'Desativou a habilidade "{name}"',
  "skills.audit.proposed": 'Propôs salvar a habilidade "{name}"',
  "skills.audit.drafted": 'Rascunhou o fluxo "{name}" de uma execução',
  "skills.audit.accepted": 'Salvou a habilidade proposta "{name}"',
  "skills.audit.declined": 'Não salvou a habilidade "{name}"',
  "skills.audit.changed": 'A habilidade "{name}" mudou',
  "skills.audit.builtin_merged": 'Juntou as cópias do método incluído "{name}" em uma',
  "skills.audit.builtin_archived":
    '"{name}" duplicava um método incluído e foi desativada e arquivada (não apagada)',
  "skills.audit.builtin_merge_skipped":
    '"{name}" e outra cópia editada parecem o mesmo método incluído; não juntadas',
  "skills.audit.builtin_updated": 'O método incluído "{name}" foi atualizado com o app',
  "skills.audit.builtin_renamed": 'O método incluído "{name}" recuperou o próprio nome',
  "skills.audit.builtin_replaced": 'Método incluído "{name}" substituído pela versão nova',
  "skills.audit.builtin_kept": 'Manteve o método editado "{name}" em vez da versão nova',
  "skills.message.trial":
    'Teste a habilidade "{name}" uma vez. {params}É um teste: me diga o resultado e o que a habilidade deve mudar.',
  "skills.message.params": "Parâmetros: {list}.",
  "skills.message.routine": 'Siga a habilidade "{name}". {params}',
  "skills.message.paramSeparator": ",",
  "skills.message.defaultValue": "usar o padrão",
  "workflows.badge": "Fluxo",
  "workflows.version": "Fluxo v{version}",
  "workflows.verified": "Verificado",
  "workflows.run": "Corrida",
  "workflows.run.title": "Rodar plano salvo",
  "workflows.none": "Este plano salvo está desativado ou não existe mais.",
  "workflows.params": "Parâmetros",
  "workflows.inputs": "Entradas",
  "workflows.other": "Escolher outro…",
  "workflows.chooseFile": "Escolher arquivo…",
  "workflows.startFolder": "Escolher de uma pasta vinculada",
  "workflows.previous": "O resultado anterior é adicionado sozinho",
  "workflows.outside": "Ler este caminho vai perguntar pelas permissões atuais.",
  "workflows.outsideFolder": "Esta execução lê esta pasta (somente leitura) sem perguntar de novo.",
  "workflows.loadError": "Fluxos indisponíveis agora.",
  "workflows.pickError": "Nenhum caminho escolhido. Tente de novo.",
  "workflows.runError": "O fluxo não começou. Tente de novo.",
  "workflows.ownerRequired": "O papel “{role}” não tem um membro único; escolha um",
  "workflows.ownerChoose": "Escolha um membro",
  "workflows.notesOptional": "Observações (opcional)",
  "workflows.warning.contract_invalid":
    "O contrato de trabalho está malformado; funciona só como habilidade comum.",
  "workflows.warning.version_invalid": "A versão não é um inteiro positivo e foi ignorada.",
  "workflows.warning.verification_invalid":
    "O marcador de verificação está malformado e foi ignorado.",
  "workflows.warning.body_too_long": "O corpo da habilidade passa de 60 linhas; considere reduzir.",
  "workflows.warning.too_many_stop_rules": "Mais de 3 regras de parada; deixe só as essenciais.",
  "workflows.warning.no_deliverables": "O contrato não lista entregáveis.",
  "workflows.warning.no_acceptance":
    "O contrato não tem itens de aceite, então nada é verificado após rodar.",
  "workflows.input.folder": "Pasta",
  "workflows.input.file": "Arquivo",
  "workflows.input.text": "Texto",
  "workflows.input.previous": "Período anterior (adicionado sozinho)",
  "workflows.input.required": "Obrigatório",
  "workflows.precheck.required": "“{input}” é obrigatório.",
  "workflows.precheck.missing": "“{input}” não foi encontrado.",
  "workflows.precheck.empty": "“{input}” está vazio.",
  "workflows.precheck.not_folder": "“{input}” precisa de uma pasta.",
  "workflows.precheck.not_file": "“{input}” precisa de um arquivo.",
  "workflows.precheck.invalid": "“{input}” não é um caminho válido.",
  "workflows.precheck.title":
    "Ainda não dá para começar: corrija antes. Nenhum modelo foi chamado.",
  "workflows.error.workflow_not_contract":
    "Esta habilidade não tem contrato de trabalho, então não roda como fluxo.",
  "workflows.error.workflow_contract_invalid":
    "O contrato desta habilidade está malformado, então não roda.",
  "workflows.error.workflow_folder_unavailable":
    "A pasta de saída não pode ser usada (há um link no caminho, ou não é pasta).",
  "workflows.error.workflow_budget_above_contract":
    "O teto de custo desta execução não pode passar o do contrato.",
  "workflows.editor.edit": "Editar",
  "workflows.editor.name": "Nome",
  "workflows.editor.inputs": "Entradas",
  "workflows.editor.inputName": "Nome da entrada",
  "workflows.editor.description": "Descrição",
  "workflows.editor.deliverables": "Entregáveis",
  "workflows.editor.path": "Caminho do arquivo",
  "workflows.editor.acceptance.exists": "Arquivo existe",
  "workflows.editor.acceptance.manual": "Revisão manual",
  "workflows.editor.acceptance.minCitations": "Mínimo de citações",
  "workflows.editor.acceptance.sectionsSourced": "Fontes em cada seção",
  "workflows.editor.acceptance.tableColumns": "Colunas obrigatórias da tabela",
  "workflows.editor.acceptance.hasChart": "Tem um gráfico",
  "workflows.editor.acceptance.fileNaming": "Pasta do tópico e nome de arquivo com data completa",
  "workflows.editor.add": "Adicionar",
  "workflows.editor.step": "Etapa",
  "workflows.editor.owner": "Dono",
  "workflows.editor.task": "Tarefa",
  "changes.remote.toolbar": "Ações do Git",
  "changes.remote.push": "Push",
  "changes.remote.pull": "Pull",
  "changes.remote.pushTitle": "Enviar as mudanças com commit?",
  "changes.remote.pullTitle": "Baixar os commits remotos?",
  "changes.remote.remote": "Remoto",
  "changes.remote.choose": "Escolha um remoto",
  "changes.remote.localBranch": "Branch local",
  "changes.remote.commit": "Commit",
  "changes.remote.target": "Branch de destino",
  "changes.remote.pushBody":
    "Envia o commit acima ao branch remoto escolhido. O histórico remoto não é sobrescrito à força.",
  "changes.remote.pullBody":
    "Só fast-forward do branch remoto escolhido, sem autostash, reset ou rebase. Resolva antes as mudanças sem commit.",
  "changes.remote.support":
    "HTTPS sem interação é suportado. Use um terminal para SSH ou repositórios que exigem login.",
  "changes.remote.working": "Sincronizando com o remoto…",
  "changes.remote.pushed": "Push concluído",
  "changes.remote.pulled": "Pull concluído",
  "changes.remote.refresh": "Atualizar status",
  "changes.remote.uncertain":
    "O resultado não chegou; a operação pode ter terminado. Atualize e verifique. Não vai repetir sozinha.",
  "changes.error.changes_remote_unavailable":
    "Não foi possível ler a configuração de remotos do Git. Atualize e tente de novo.",
  "changes.error.changes_remote_unsupported":
    "Só uma URL HTTPS sem credenciais embutidas é suportada. Use um terminal para SSH, login interativo ou reescrita de URL. Sincronizar aqui ainda não é suportado no Windows.",
  "changes.error.changes_remote_no_upstream":
    "Este branch ainda não está ligado àquele remoto. Ligue num terminal antes do pull.",
  "changes.error.changes_remote_dirty": "Faça commit ou descarte as mudanças antes de sincronizar.",
  "changes.error.changes_remote_auth":
    "O remoto exige autenticação ou sua conta não tem acesso. Autentique e continue num terminal.",
  "changes.error.changes_remote_rejected":
    "O remoto recusou o push, talvez por ter commits mais novos. Veja o histórico; não haverá force push.",
  "changes.error.changes_remote_diverged":
    "Os históricos local e remoto divergiram. Não dá fast-forward; resolva o merge ou rebase num terminal.",
  "changes.error.changes_remote_network":
    "Não foi possível conectar ou terminar a sincronização. Verifique a rede e o remoto e tente de novo.",
  "changes.error.changes_remote_policy":
    "As permissões desta conversa não permitem este remoto. Confira as permissões de rede e de comandos.",
  "changes.refs.title": "Branches e tags",
  "changes.refs.branches": "Branches",
  "changes.refs.tags": "Tags",
  "changes.refs.localOnly":
    "Este painel gerencia branches e tags locais. Faça commit ou descarte antes de trocar de branch. Tags ficam no commit escolhido ao criar.",
  "changes.refs.readonly":
    "Aqui é só leitura. Gerencie branches e tags no painel Alterações do projeto principal, ou abra num app de Git.",
  "changes.refs.current": "Branch atual: {name}",
  "changes.refs.newBranch": "Nome do novo branch",
  "changes.refs.newTag": "Nome da nova tag",
  "changes.refs.nameHelp":
    "Use letras, números, sublinhados, hifens ou grupos com /. O prefixo b4drobot/ é reservado.",
  "changes.refs.fromCommit": "Do commit {oid}",
  "changes.refs.createBranch": "Criar branch",
  "changes.refs.createTag": "Criar tag",
  "changes.refs.done": "Ação concluída",
  "changes.refs.empty": "Nenhum branch ou tag local ainda.",
  "changes.refs.occupied": "Em uso por um worktree",
  "changes.refs.switch": "Trocar",
  "changes.refs.more": "Carregar mais",
  "changes.error.changes_ref_unavailable":
    "Não foi possível ler ou mudar branches e tags aqui. Tente pelo painel Alterações do projeto principal, ou abra num app de Git.",
  "changes.error.changes_ref_dirty":
    "Faça commit ou descarte as mudanças antes de trocar de branch.",
  "changes.error.changes_ref_exists": "Este nome já existe. Escolha outro.",
  "sidePane.changes": "Alterações",
  "sidePane.browserEntry": "Navegador",
  "sidePane.empty.tasks": "Envie uma mensagem para ver planos, subtarefas e uso aqui.",
  "sidePane.empty.changes": "Vincule uma pasta para ver as alterações de arquivos aqui.",
  "sidePane.empty.browser":
    "Nenhuma página aberta ainda. Peça ao Bot para abrir uma para pré-visualizar aqui.",
  "sidePane.empty.preview":
    "Abra um arquivo de um anexo ou de Alterações para pré-visualizar aqui.",
  "sidePane.emptyTitle.tasks": "Nenhum plano ou subtarefa ainda",
  "sidePane.emptyTitle.changes": "Nenhuma alteração para mostrar ainda",
  "sidePane.emptyTitle.browser": "Nenhuma página aberta",
  "sidePane.emptyTitle.preview": "Nenhum arquivo aberto",
  "sidePane.browser": "Navegador do Bot",
  "sidePane.close": "Fechar barra lateral",
  "sidePane.wide": "Alargar",
  "sidePane.narrow": "Estreitar",
  "sidePane.wideTitle": "Alargar (⌘⇧E)",
  "sidePane.narrowTitle": "Estreitar (⌘⇧E)",
  "changes.pill.title": "Mudanças sem commit · abra para ver",
  "changes.pill.label":
    "Mudanças sem commit: {count} arquivos, {added} linhas adicionadas, {removed} removidas",
  "changes.scope.label": "Quais mudanças",
  "changes.scope.uncommitted": "Sem commit",
  "changes.scope.turn": "Neste turno",
  "changes.scope.history": "Histórico",
  "changes.repo.ownFolder": "Pasta própria do Bot",
  "changes.repo.groupFolder": "A própria pasta do grupo",
  "changes.repo.folder": "Pasta",
  "changes.repo.readonlyOption": "{name} (somente leitura)",
  "changes.repo.worktreeOption": "{name} (mudanças do espaço)",
  "changes.repo.detached": "Sem branch",
  "changes.repo.notRepo": "Não é um repositório Git",
  "changes.repo.noGit": "O Git não está instalado",
  "changes.repo.noGitBody":
    "O b4dRoBot não conseguiu usar o Git neste computador. Instale o Git para ver as mudanças sem commit, descartar ou fazer commit.",
  "changes.repo.installGit": "Obter o Git",
  "changes.git.whyCommand": "Este passo precisa do Git, mas o macOS não conseguiu iniciá-lo.",
  "changes.git.commandRepairMac":
    "Se o macOS disser que as ferramentas de desenvolvedor já estão instaladas, peça a um administrador para ver quais ele usa e peça ao Bot para tentar de novo.",
  "changes.git.commandAvailable":
    "O macOS não conseguiu iniciar o Git escolhido para este passo. O b4dRoBot achou outra instalação. Peça ao Bot para tentar com o Git instalado.",
  "changes.git.advanced": "Avançado",
  "changes.git.title": "O b4dRoBot precisa instalar o Git",
  "changes.git.why": "Por quê",
  "changes.git.what": "O que faz",
  "changes.git.where": "Para onde vai",
  "changes.git.whyParallel":
    "Estas etapas rodam ao mesmo tempo, cada uma no próprio espaço, o que precisa do Git. Sem ele, revezam.",
  "changes.git.whyChanges": "Ver mudanças sem commit, descartar e fazer commit precisam do Git.",
  "changes.git.whatMac":
    "Abre o instalador das Command Line Developer Tools da Apple (parte do macOS, alguns minutos)",
  "changes.git.whatLinux":
    "Instala pelo gerenciador de pacotes do sistema (neste computador: {command}); o sistema pede senha de administrador",
  "changes.git.whatLinuxGeneric": "Instala o Git pelo gerenciador de pacotes do sistema",
  "changes.git.whereValue": "Um local do sistema que todo programa pode usar",
  "changes.git.note":
    "Clique em Instalar para iniciar o instalador do sistema. Usa permissões do sistema e a ação aparece nos Registros.",
  "changes.git.later": "Agora não (revezar)",
  "changes.git.laterPlain": "Agora não",
  "changes.git.install": "Instalar",
  "changes.git.installing": "Instalando o Git… (as etapas revezam até ficar pronto)",
  "changes.git.installingPlain": "Instalando o Git…",
  "changes.git.installingMac": "Clique em Instalar na janela da Apple para continuar.",
  "changes.git.installed": "Git instalado ({version}) · as próximas etapas podem rodar juntas",
  "changes.git.installedNoVersion": "Git instalado · as próximas etapas podem rodar juntas",
  "changes.git.installedPlain": "Git instalado ({version})",
  "changes.git.installedPlainNoVersion": "Git instalado",
  "changes.git.failed":
    "Clique em Tentar de novo, ou rode {command} num terminal e clique em Verificar de novo.",
  "changes.git.failedGeneric":
    "Clique em Tentar de novo, ou instale o Git pelo gerenciador de pacotes e clique em Verificar de novo.",
  "changes.git.manualAuthorization":
    "Este computador não abre uma janela de aprovação de administrador. Copie o comando para o administrador e verifique de novo depois que ele instalar.",
  "changes.git.manualInstall":
    "O b4dRoBot não achou um instalador do sistema. Siga as instruções do Git e verifique de novo.",
  "changes.git.notInstalled": "Não instalado.",
  "changes.git.notInstalledReason": "Não instalado: {reason}.",
  "changes.git.reason.denied": "a janela de senha foi fechada ou não autorizada",
  "changes.git.reason.no_elevation":
    "este computador não pôde mostrar a janela de autorização de administrador",
  "changes.git.reason.failed": "o instalador saiu com erro",
  "changes.git.reason.timeout": "o Git ainda não foi encontrado depois de esperar",
  "changes.git.reason.cancelled": "a instalação foi parada",
  "changes.git.recheck": "Verificar de novo",
  "changes.git.retry": "Tentar de novo",
  "changes.git.error": "Não foi possível iniciar a instalação. Tente de novo.",
  "changes.git.checkError":
    "O b4dRoBot não conseguiu verificar se o Git está disponível. Verifique de novo.",
  "changes.repo.readonly": "Somente leitura",
  "changes.repo.running": "{name} está em execução",
  "changes.repo.subdirectory":
    "Esta pasta é subpasta de um repositório ({path}); as mudanças aparecem só para leitura e não podem ser descartadas nem commitadas aqui.",
  "changes.loadingSlow": "Lendo mudanças…",
  "changes.error.title": "Não foi possível ler as mudanças",
  "changes.error.generic": "A leitura ou a ação falhou. Tente em instantes.",
  "changes.error.open": "Não foi possível abrir o arquivo no app padrão.",
  "changes.error.changes_busy": "O Bot está rodando um comando. Tente em instantes.",
  "changes.error.managed_background_running":
    "Um comando em segundo plano ainda roda nesta pasta (um servidor de prévia, por exemplo). Pare na conversa e depois faça commit.",
  "changes.error.changes_stale": "As mudanças avançaram; a lista foi atualizada. Tente de novo.",
  "changes.error.changes_author_missing":
    "Este repositório não tem autor de commit. Informe nome e e-mail.",
  "changes.error.changes_operation_in_progress":
    "O repositório está no meio de um merge ou rebase; só leitura por enquanto.",
  "changes.error.changes_isolation_unavailable":
    "O isolamento de comandos está indisponível, então descartar e commit estão desligados aqui.",
  "changes.error.changes_git_unavailable": "Git não encontrado.",
  "changes.error.changes_write_failed":
    "O Git não terminou. Outro programa pode estar usando o repositório.",
  "changes.error.changes_hunk_unsupported":
    "Este bloco não pode ser descartado sozinho; descarte o arquivo inteiro.",
  "changes.error.changes_office_unsupported":
    "Esta versão não compara o conteúdo do documento; só o arquivo inteiro pode ser descartado.",
  "changes.error.changes_office_unrestorable":
    "Esta mudança não tem conteúdo anterior para restaurar; descarte o arquivo inteiro.",
  "changes.error.changes_draft_unavailable":
    "Nenhum modelo disponível para redigir a mensagem. Você pode escrever.",
  "changes.error.changes_draft_invalid":
    "O formato da mensagem de commit gerada era inválido. Tente de novo ou escreva uma descrição curta.",
  "changes.error.changes_repo_above_folder":
    "O repositório começa acima desta pasta, então descartar e commit estão desligados.",
  "changes.error.changes_readonly_root":
    "Esta pasta é somente leitura; descartar e commit estão desligados.",
  "changes.error.changes_not_repo": "Esta pasta não é um repositório Git.",
  "changes.tag.M": "M",
  "changes.tag.A": "A",
  "changes.tag.D": "D",
  "changes.tag.U": "U",
  "changes.tag.T": "T",
  "changes.tag.C": "!",
  "changes.tag.X": "R",
  "changes.tagTitle.M": "Modificado",
  "changes.tagTitle.A": "Adicionado",
  "changes.tagTitle.D": "Apagado",
  "changes.tagTitle.U": "Adicionado · ainda não rastreado pelo Git",
  "changes.tagTitle.T": "Tipo mudou (por exemplo, arquivo virou link)",
  "changes.tagTitle.C": "Conflito de merge",
  "changes.tagTitle.X": "Alterado por um comando que o Bot rodou",
  "changes.file.command": "Por comando",
  "changes.file.image": "Imagem",
  "changes.file.binary": "Binário",
  "changes.list.label": "Arquivos alterados",
  "changes.list.files": "{count} arquivos",
  "changes.list.files.one": "{count} arquivo",
  "changes.list.matched": "{count} resultado",
  "changes.list.filter": "Filtrar arquivos",
  "changes.list.filterPlaceholder": "Filtrar arquivos, ex.: preço ou .css",
  "changes.list.layout": "Disposição",
  "changes.list.byFolder": "Por pasta",
  "changes.list.flat": "Lista plana",
  "changes.list.noMatch": "Nenhum arquivo corresponde a “{query}”",
  "changes.list.more": "mais {count} arquivos · mostrar tudo",
  "changes.list.generated":
    "Arquivos gerados e de dependências · {count} · geralmente não vale ler",
  "changes.list.include": "Incluir {path} no commit",
  "changes.list.comments": "Seus comentários",
  "changes.list.many":
    "É uma mudança grande: {count} arquivos. As pastas começam recolhidas e os arquivos gerados ou de dependências ({generated}) ficam no fim. Você pode pedir uma revisão a {name} e começar pelo que ele apontar.",
  "changes.list.partial": "Só os primeiros {count} arquivos foram lidos.",
  "changes.list.overflow":
    "Mudanças demais para ler de uma vez, então a lista está vazia. Veja num terminal.",
  "changes.turn.note":
    "Os {count} arquivos que {name} mudou na última resposta. Diferente de “Sem commit”, cobre só aquele turno, não mudanças suas ou de outros Bots.",
  "changes.turn.noteNotRepo":
    "Os {count} arquivos que {name} mudou na última resposta. Esta pasta não é um repositório Git: dá para ver cada turno e restaurar snapshots completos, mas não fazer commit; arquivos mudados por comandos aparecem só pelo nome.",
  "changes.turn.truncated": "Mostrando os primeiros {count}.",
  "changes.turn.error": "Não foi possível ler as mudanças deste turno",
  "changes.empty.clean": "Nenhuma mudança sem commit",
  "changes.empty.head": "Commit atual: {oid}",
  "changes.empty.history": "Ver histórico",
  "changes.empty.pillNote":
    "Escolha Alterações acima da conversa para ver as mudanças de arquivos.",
  "changes.empty.turn": "{name} não mudou nenhum arquivo neste turno",
  "changes.empty.turnReadonly": "Nada mudou nesta pasta neste turno",
  "changes.empty.turnReadonlyBody":
    "“{folder}” está vinculada como somente leitura, então os Bots nunca escrevem nela; neste turno {name} só mudou a pasta principal “{primary}”.",
  "changes.empty.turnPrimary": "Ver a pasta principal",
  "changes.empty.notRepo":
    "“{folder}” não é um repositório Git, então aqui só aparece o que o Bot mudou em cada turno. Para ver tudo sem commit, descartar ou fazer commit, peça ao Bot para criar um repositório (ele pergunta antes, como sempre).",
  "changes.empty.init": "Pedir a {name} para configurar",
  "changes.empty.initMessage":
    "Inicialize um repositório Git nesta pasta e faça um primeiro commit dos arquivos existentes.",
  "changes.diff.back": "Voltar à lista de arquivos",
  "changes.diff.previous": "Arquivo anterior (K)",
  "changes.diff.next": "Próximo arquivo (J)",
  "changes.diff.wrap": "Quebrar linhas",
  "changes.diff.open": "Abrir no app padrão",
  "changes.diff.preview": "Abrir na prévia",
  "changes.diff.repoRoot": "Raiz do repositório",
  "changes.diff.folderRoot": "Raiz da pasta",
  "changes.diff.pick": "Escolha um arquivo para ver o que mudou",
  "changes.diff.error": "Não foi possível ler as mudanças deste arquivo.",
  "changes.diff.command":
    "Um comando criou ou mudou este arquivo, e o conteúdo anterior não foi salvo, então não dá para mostrar as linhas.",
  "changes.diff.snapshotMissing":
    "O conteúdo anterior foi limpo após o prazo de retenção, então não dá para mostrar as linhas.",
  "changes.diff.binary": "Arquivo binário: só dá para mostrar “modificado”.",
  "changes.diff.officeReadOnly": "{count} mudanças.",
  "changes.diff.office": "{count} mudanças neste documento; cada uma pode ser revertida sozinha.",
  "changes.diff.officePartial":
    "{count} mudanças neste documento; {retractableCount} podem ser revertidas sozinhas.",
  "changes.diff.officeOmitted": "mais {count} mudanças não listadas.",
  "changes.diff.officePage": "Página {page}",
  "changes.diff.officeStale":
    "Este arquivo mudou fora do painel, então mudanças isoladas não podem ser revertidas agora. Descarte o arquivo inteiro, ou atualize e tente de novo.",
  "changes.diff.officeUnavailable":
    "Esta mudança não pode ser revertida sozinha; descarte o arquivo inteiro.",
  "changes.office.kind.slide": "Slide",
  "changes.office.kind.shape": "Formato",
  "changes.office.kind.paragraph": "Parágrafo",
  "changes.office.kind.table": "Tabela",
  "changes.office.kind.comment": "Comentário",
  "changes.office.kind.revision": "Revisão",
  "changes.office.kind.sheet": "Planilha",
  "changes.office.kind.cell_range": "Intervalo de células",
  "changes.office.kind.chart": "Gráfico",
  "changes.office.kind.pivot": "Tabela dinâmica",
  "changes.diff.tooLarge": "Este arquivo é grande demais; só totais: {count} linhas alteradas.",
  "changes.diff.generated":
    "Este é um arquivo gerado ({name}) com {count} linhas alteradas; geralmente não vale ler linha por linha.",
  "changes.diff.showAnyway": "Mostrar mesmo assim",
  "changes.diff.large": "Este arquivo tem {count} linhas alteradas e começa recolhido.",
  "changes.diff.showAll": "Mostrar tudo",
  "changes.diff.noText": "Sem mudanças de linhas (talvez só permissões ou fins de linha).",
  "changes.diff.unchanged": "{count} linhas sem mudança",
  "changes.diff.hunkStart": "A partir da linha {line}",
  "changes.diff.before": "Antes",
  "changes.diff.after": "Depois",
  "changes.diff.noBefore": "Este arquivo não existia",
  "changes.diff.deleted": "Apagado",
  "changes.discard.file": "Descartar as mudanças deste arquivo",
  "changes.discard.hunk": "Descartar bloco",
  "changes.discard.officeItem": "Descartar esta mudança",
  "changes.discard.fileTitle": "Descartar as mudanças em {name}?",
  "changes.discard.hunkTitle": "Descartar este bloco?",
  "changes.discard.officeTitle": "Descartar esta mudança?",
  "changes.discard.officeBody":
    "Esta parte volta ao que a versão anterior tinha; o resto do arquivo fica como está. Não dá para desfazer.",
  "changes.discard.doneOffice": "Mudança descartada.",
  "changes.discard.fileBody":
    "O arquivo volta a como estava no último commit. Não dá para desfazer.",
  "changes.discard.hunkBody":
    "Este bloco volta a como estava no último commit. Não dá para desfazer.",
  "changes.discard.newBody": "É um arquivo novo; descartar o apaga. Não dá para desfazer.",
  "changes.discard.deletedBody": "O arquivo apagado será restaurado.",
  "changes.discard.confirm": "Descartar",
  "changes.discard.delete": "Apagar arquivo",
  "changes.discard.done": "Mudanças deste arquivo descartadas.",
  "changes.discard.doneHunk": "Bloco descartado.",
  "changes.comment.hint":
    "Para comentar, clique no número da linha ou no “+”. Shift+clique em outra linha para selecionar um intervalo. O botão de comentário no topo comenta o arquivo inteiro. Os comentários são juntados e enviados a {name} de uma vez.",
  "changes.comment.hintClose": "Entendi",
  "changes.comment.lineTitle": "Clique para comentar; Shift+clique para selecionar um intervalo",
  "changes.comment.lineAction": "Comentar a linha {line}",
  "changes.comment.fileAction": "Comentar o arquivo inteiro",
  "changes.comment.mine": "Seu comentário",
  "changes.comment.pending": "Não enviado",
  "changes.comment.delete": "Apagar",
  "changes.comment.write": "Escreva um comentário",
  "changes.comment.shiftHint": "Shift+clique em outra linha para estender",
  "changes.comment.placeholder": "Para {name}: o que deve mudar aqui?",
  "changes.comment.add": "Adicionar comentário",
  "changes.comment.refFile": "arquivo inteiro",
  "changes.comment.refLine": "linha {line}",
  "changes.comment.refRange": "linhas {from}–{to}",
  "changes.comment.refOld": "linha removida {line}",
  "changes.comment.count": "{count} comentários",
  "changes.comment.clear": "Limpar",
  "changes.comment.send": "Enviar para {name}",
  "changes.comment.sent": "Comentários enviados para {name}.",
  "changes.comment.messageIntro":
    "Faça as mudanças com base nestes {count} comentários (os números de linha se referem ao arquivo alterado; “linha removida N”, ao arquivo antes da mudança):",
  "changes.review.action": "Pedir revisão a {name}",
  "changes.review.title":
    "Pedir a {name} para procurar bugs e problemas de segurança nestas mudanças",
  "changes.review.sent": "Revisão pedida a {name}; os achados aparecem nas linhas.",
  "changes.review.messageUncommitted":
    "Revise as mudanças sem commit desta pasta ({count} arquivos; git diff mostra):",
  "changes.review.messageTurn": "Revise os {count} arquivos que você mudou no último turno:",
  "changes.review.messageMore": "…e mais {count} arquivos",
  "changes.review.messageRules":
    "Procure só coisas que vão quebrar, problemas de segurança e lacunas óbvias, não estilo. Registre cada achado (arquivo, linha no arquivo alterado, gravidade e o que fazer), do mais grave ao menos, e dê um resumo curto na resposta. Só revisão desta vez; não mude arquivos.",
  "changes.sent": "Enviado para {name}.",
  "changes.review.running": "Revisando",
  "changes.review.found": "{count} encontrados",
  "changes.review.foundTitle": "Ir para o primeiro achado",
  "changes.review.again": "Revisar de novo",
  "changes.review.againTitle":
    "Pede uma nova revisão a {name}; quando terminar, o resultado substitui os achados ainda abertos aqui",
  "changes.review.none": "Nenhum problema encontrado",
  "changes.review.by": "Revisão de {name}",
  "changes.review.cleanBy": "A revisão independente de {name} não achou problemas",
  "changes.reviewer.menu": "Escolher quem revisa",
  "changes.reviewer.heading": "Quem deve revisar as mudanças de {name}",
  "changes.reviewer.recommended": "Recomendado",
  "changes.reviewer.default": "Padrão",
  "changes.reviewer.role.code-reviewer": "Revisão de código",
  "changes.reviewer.self": "O próprio {name}",
  "changes.reviewer.selfMeta": "Revisa num contexto novo, somente leitura",
  "changes.reviewer.selfHint":
    "O Bot que escreveu o código está revisando e pode não ver os próprios erros",
  "changes.reviewer.remember":
    "Lembrar: o código de {name} vai para o Bot escolhido revisar daqui em diante",
  "changes.reviewer.create": "Criar Reva",
  "changes.reviewer.createTag": "Nativo · revisão de código",
  "changes.reviewer.createHint":
    "Revisa código só lendo e explica cada problema; vira o revisor padrão",
  "changes.reviewer.readonly":
    "Revisões são somente leitura: o revisor só vê estas mudanças e a pasta, e não edita arquivos nem roda comandos que mudem algo.",
  "changes.reviewer.request": "{name} faz esta revisão independente.",
  "changes.reviewer.failed": "Não foi possível definir o revisor. Tente de novo.",
  "changes.review.severity.security": "Segurança",
  "changes.review.severity.bug": "Vai quebrar",
  "changes.review.severity.suggestion": "Sugestão",
  "changes.review.ignore": "Ignorar",
  "changes.review.fix": "Corrigir isto",
  "changes.review.fixAll": "Corrigir tudo",
  "changes.review.count": "{count} achados",
  "changes.review.badge": "Achados da revisão",
  "changes.review.elsewhere": "Estes não estão nas linhas alteradas mostradas",
  "changes.review.fixOneMessage":
    "Corrija este achado da revisão: `{path}` {ref} ({severity}): {message}",
  "changes.review.fixAllMessage": "Corrija estes {count} achados da revisão:",
  "changes.review.fixIntro": "Além disso, corrija estes {count} achados da revisão:",
  "changes.review.fixSent": "Pedido a {name} para corrigir.",
  "changes.diff.expand": "Mostrar {count} linhas sem alteração",
  "changes.diff.expandUp": "Mostrar mais 20 linhas acima",
  "changes.diff.expandDown": "Mostrar mais 20 linhas abaixo",
  "changes.diff.expandRest": "mais {count} linhas",
  "changes.diff.expandFailed": "Não foi possível ler estas linhas; clique para tentar de novo",
  "changes.diff.expandAll": "Mostrar tudo",
  "changes.diff.imageSize": "{width}×{height} · {size}",
  "changes.diff.imageBytes": "{size}",
  "changes.diff.imageLoading": "Gerando prévia…",
  "changes.diff.imageTooLarge": "Imagem grande demais ({size}) para pré-visualizar",
  "changes.diff.imageUnsupported": "Este computador não pré-visualiza este formato",
  "changes.diff.imageError": "Não foi possível ler a imagem",
  "changes.repo.ahead": "{count} commits à frente do remoto",
  "changes.repo.behind": "{count} commits atrás do remoto",
  "changes.repo.aheadBehind": "{ahead} commits à frente do remoto, {behind} atrás",
  "changes.repo.upstreamTitle":
    "Com base no que este computador buscou por último; nada foi consultado online",
  "changes.history.files": "{count} arquivos",
  "changes.history.files.one": "{count} arquivo",
  "tool.review_finding": "Registrar achado de revisão",
  "changes.sendBlocked":
    "Não dá para enviar mensagem agora. Resolva antes a aprovação na conversa, ou tente em instantes.",
  "changes.commit.message": "Mensagem de commit",
  "changes.commit.placeholder": "Mensagem de commit: o que mudou",
  "changes.commit.draft": "Deixar {name} escrever",
  "changes.commit.drafting": "Escrevendo… (clique para cancelar)",
  "changes.commit.all": "Todos os {count}",
};

import type { TranslationKey } from "../zh.ts";

export const part03: Partial<Record<TranslationKey, string>> = {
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
  "knowledge.account.workspace": "Espaço de trabalho",
  "knowledge.account.name": "Nome",
  "knowledge.account.email": "E-mail",
  "knowledge.account.loading": "Lendo a conta…",
  "knowledge.account.unavailable": "Não foi possível ler a conta",
  "knowledge.account.reason.no_bot":
    "Escolha um Bot abaixo e os dados da sua conta do Notion carregam sozinhos.",
  "knowledge.account.reason.signin": "Mostrado depois que você entrar no Notion.",
  "knowledge.account.reason.tool_missing":
    "Esta conexão do Notion não compartilha dados da conta (espaços de equipe podem não compartilhar); a conexão funciona.",
  "knowledge.account.reason.denied":
    "Suas permissões não deixam ler automaticamente; a conexão funciona.",
  "knowledge.account.reason.failed": "O Notion não respondeu desta vez. Tente mais tarde.",
  "knowledge.account.reason.unreadable": "A resposta do Notion não trouxe dados da conta.",
  "knowledge.empty.addObsidian": "Adicionar um cofre do Obsidian",
  "knowledge.empty.addFolder": "Adicionar uma pasta local de documentos",
  "knowledge.empty.addNotion": "Conectar o Notion",
  "knowledge.detected": "Cofres do Obsidian encontrados",
  "knowledge.detected.note":
    "Vêm da lista do próprio Obsidian ou da pasta de cofres do servidor. Só o caminho da pasta é adicionado; nenhuma nota é lida.",
  "knowledge.installed": "Instalado",
  "knowledge.add": "Adicionar",
  "knowledge.add.notion": "Notion",
  "knowledge.add.notionHint":
    "Entre com o Notion; somente leitura por padrão, a edição pode ser ligada nos detalhes",
  "knowledge.add.obsidian": "Cofre do Obsidian",
  "knowledge.add.obsidianHint":
    "Escolha a pasta do cofre; somente leitura por padrão, a edição pode ser ligada nos detalhes",
  "knowledge.add.folder": "Pasta local de documentos",
  "knowledge.add.folderHint":
    "Lê PDF, Word, TXT e Markdown; somente leitura por padrão, edição de Markdown pode ser ligada nos detalhes",
  "knowledge.add.dialogTitle.obsidian": "Adicionar cofre do Obsidian",
  "knowledge.add.dialogTitle.folder": "Adicionar pasta local",
  "knowledge.add.dialogTitle.notion": "Conectar o Notion",
  "knowledge.add.pickBots": "Quem pode usar",
  "knowledge.add.pickBotsNote":
    "Seu Bot principal vem selecionado. Escolha quem pode usar a nova fonte. Se a pasta já foi adicionada, o b4dRoBot abre os detalhes para revisar o acesso.",
  "knowledge.add.alreadyAdded":
    "Esta pasta já está em Conhecimento. Os Bots e grupos com acesso aparecem abaixo.",
  "knowledge.add.confirmFolder": "Escolher pasta e adicionar",
  "knowledge.add.confirmDetected": "Adicionar cofre",
  "knowledge.add.confirmNotion": "Conectar o Notion",
  "knowledge.picking": "Escolha a pasta na janela…",
  "knowledge.origin": "Origem",
  "knowledge.reselectFolder": "Escolher a pasta de novo",
  "knowledge.vaultChangedTitle": "A pasta foi movida ou mudada por sincronização",
  "knowledge.vaultChangedNote":
    "A pasta pode ter sido movida, restaurada pela nuvem ou adicionada numa versão antiga. Escolha de novo e confirme quem pode acessar e editar.",
  "knowledge.summary.scanning": "Analisando documentos da pasta…",
  "knowledge.summary.allSupported":
    "{supported} documentos reconhecidos (Markdown / TXT / PDF / Word)",
  "knowledge.summary.withUnsupported":
    "{supported} documentos reconhecidos; {unsupported} arquivos sem suporte pulados",
  "knowledge.summary.empty": "Nenhum documento nesta pasta ainda (aceita Markdown, TXT, PDF, Word)",
  "knowledge.summary.truncated": "A análise está incompleta. Pode haver mais arquivos.",
  "knowledge.summary.unexamined": "{count} arquivos ainda a verificar",
  "knowledge.summary.scannedPdf": "{count} PDF(s) só de imagem sem texto pesquisável",
  "knowledge.summary.skippedLarge": "{count} arquivo(s) grandes demais pulados",
  "knowledge.summary.skippedUnreadable": "{count} arquivo(s) ou pasta(s) ilegíveis pulados",
  "knowledge.summary.timeout":
    "Esta pasta está respondendo devagar; tente analisar de novo em instantes.",
  "knowledge.summary.failed": "Não foi possível analisar os documentos desta pasta",
  "knowledge.summary.denied":
    "As permissões de leitura bloquearam a análise. Confira as do Bot atribuído e tente de novo.",
  "knowledge.advancedNote": "Ver detalhes técnicos, como o caminho da pasta",
  "knowledge.advancedPath": "Caminho da pasta",
  "knowledge.assignPromptTitle": "Escolha um Bot para começar",
  "knowledge.assignPromptNote":
    "Nenhum Bot acessa esta biblioteca ainda. Clique em um abaixo para dar acesso.",
  "knowledge.notionNote":
    "Abre o navegador para entrar no Notion. As páginas lidas seguem o que você conceder ao b4dRoBot no Notion; só os Bots atribuídos abaixo consultam esta fonte.",
  "knowledge.notionConnect": "Entrar no Notion",
  "knowledge.notionConnectorMissing":
    "A conexão do Notion desta biblioteca sumiu. Reconecte abaixo para restaurar sem perder as atribuições de Bots.",
  "knowledge.notionReconnect": "Reconectar o Notion",
  "knowledge.notionReauthPages": "Autorizar páginas do Notion de novo",
  "knowledge.removed": "“{name}” desconectada",
  "knowledge.kind.obsidian": "Cofre do Obsidian",
  "knowledge.kind.folder": "Pasta local de documentos",
  "knowledge.kind.notion": "Notion",
  "knowledge.origin.obsidian": "Pasta: {path}",
  "knowledge.origin.folder": "Pasta: {path}",
  "knowledge.origin.notion": "Conexão do Notion",
  "knowledge.lastUsed": "Último uso: {time}",
  "knowledge.neverUsed": "Ainda não usado",
  "knowledge.remove": "Desconectar",
  "knowledge.removeNote":
    "Remove só o registro; seus arquivos e páginas do Notion não são tocados.",
  "knowledge.removeConfirm": "Desconectar “{name}”?",
  "knowledge.readOnlyNote":
    "Bibliotecas novas são somente leitura. Ative edições em Permissões de leitura e escrita nos detalhes.",
  "knowledge.permissions": "Permissões de leitura e escrita",
  "knowledge.writable": "Bots podem editar esta biblioteca",
  "knowledge.writableNote":
    "Em edições pelo Conhecimento, o b4dRoBot mostra as mudanças e pede confirmação toda vez.",
  "knowledge.writableNote.local":
    "Vale só para notas Markdown (.md) (PDF, Word e TXT ficam somente leitura). Antes de salvar, o b4dRoBot mostra o que muda e pede confirmação.",
  "knowledge.writableConfirmTitle": "Permitir que os Bots editem esta biblioteca do Notion?",
  "knowledge.writableConfirmNote":
    "Os Bots podem {actions}. O b4dRoBot mostra as mudanças e pede confirmação em cada ação.",
  "knowledge.writableConfirmAction": "Ativar edição",
  "knowledge.notionWriteToolsMissing": "Algumas ações do Notion ainda precisam da sua confirmação.",
  "knowledge.notionWriteToolsEnable": "Ativar permissões de escrita agora",
  "knowledge.notionWriteToolsUnavailable":
    "Esta conexão do Notion não oferece estas ações: {actions}.",
  "knowledge.notionAction.create": "criar páginas",
  "knowledge.notionAction.update": "atualizar páginas",
  "knowledge.notionAction.delete": "apagar páginas",
  "knowledge.notionReadUnavailable":
    "A leitura de páginas está indisponível. O b4dRoBot precisa ler a página do Notion antes de mostrar as mudanças.",
  "knowledge.notionEnableRead": "Ativar leitura de páginas",
  "knowledge.notionAuthFailed": "O login no Notion não terminou. Tente de novo.",
  "knowledge.notionReauthFailed":
    "A autorização de páginas do Notion não terminou. Seu login continua valendo.",
  "knowledge.notionReadOnlyBlocked":
    "Esta conexão do Notion está em somente leitura, então a política bloqueia edições. Mude para Perguntar antes de escrever.",
  "knowledge.notionSwitchToAskWrites": "Mudar para perguntar antes de escrever",
  "knowledge.repointSuccess": "Pasta reconectada. Você pode abrir ou tentar de novo.",
  "knowledge.repointConflict": "Esta pasta já é usada por “{name}”. Escolha outra.",
  "knowledge.repointConfirmTitle": "Usar esta pasta para “{name}”?",
  "knowledge.repointRecipients": "Acesso à pasta escolhida: {recipients}",
  "knowledge.repointAllRecipients": "todos os Bots e grupos, inclusive os restaurados do arquivo",
  "knowledge.repointGroupRecipient": "{name} (grupo)",
  "knowledge.repointArchivedRecipient": "{name} (arquivado, o acesso volta ao restaurar)",
  "knowledge.repointUnknownRecipient.bot": "Bot não reconhecido",
  "knowledge.repointUnknownRecipient.group": "grupo não reconhecido",
  "knowledge.repointUnknownAssignmentsKept":
    "Confirmar também mantém as atribuições não reconhecidas.",
  "knowledge.repointNoRecipients": "nenhum Bot ou grupo atribuído",
  "knowledge.repointWritable":
    "Os Bots atribuídos também podem editar notas Markdown desta pasta. O b4dRoBot pede confirmação em cada edição.",
  "knowledge.repointReadOnly": "Os Bots atribuídos podem ler esta pasta.",
  "knowledge.repointConfirmAction": "Confirmar pasta",
  "knowledge.openKnowledge": "Abrir detalhes da biblioteca",
  "knowledge.notionWriteRecovery": "Veja as ações disponíveis e o acesso às páginas nos detalhes.",
  "knowledge.error.repoint_stale":
    "A pasta ou o acesso mudou, ou a confirmação expirou. Escolha a pasta de novo.",
  "knowledge.error.notion_write_consent_changed":
    "A conexão do Notion ou as ações mudaram. Revise e confirme de novo.",
  "knowledge.error.picker_unavailable":
    'Não dá para escolher pastas aqui. Com um servidor, libere o cofre na pasta de cofres dele e ele aparece em "Cofres do Obsidian encontrados".',
  "knowledge.error.busy": "Outra fonte ainda está sendo tratada; tente em instantes.",
  "knowledge.error.vault_not_detected":
    "Esse cofre não está mais na lista do Obsidian. Busque de novo ou escolha a pasta.",
  "knowledge.error.vault_missing": "Essa pasta sumiu ou está ilegível. Escolha de novo.",
  "knowledge.error.vault_not_directory":
    "Isso não é uma pasta. Escolha a pasta com seus documentos.",
  "knowledge.error.vault_changed":
    "A pasta da fonte mudou. Escolha de novo nos detalhes da biblioteca.",
  "knowledge.error.vault_invalid": "Esse local não é uma pasta local válida. Escolha de novo.",
  "knowledge.error.vault_unreadable":
    "O b4dRoBot não tem permissão para ler essa pasta. Confira o acesso a arquivos no sistema e tente de novo.",
  "knowledge.error.source_missing": "Essa fonte não existe mais; a lista foi atualizada.",
  "knowledge.error.connector_missing": "A conexão desta fonte sumiu. Adicione de novo.",
  "knowledge.error.notion_search_tool_missing":
    "Esta conexão do Notion não tem ferramenta de busca utilizável.",
  "knowledge.error.notion_read_tool_missing":
    "Esta conexão do Notion não tem ferramenta de leitura utilizável.",
  "knowledge.error.notion_query_empty": "Digite algo para buscar.",
  "knowledge.error.notion_ref_empty": "Escolha uma página para ler.",
  "knowledge.error.notion_read_only":
    "Esta conexão do Notion está em somente leitura. Mude antes para Perguntar antes de escrever.",
  "knowledge.error.notion_write_tools_missing":
    "A conexão atual do Notion não oferece ações de edição. Veja o estado nos detalhes da biblioteca.",
  "knowledge.openNote": "Abrir origem",
  "knowledge.openingNote": "Abrindo…",
  "knowledge.revealed.obsidian_unavailable":
    "O Obsidian não foi encontrado; mostrei o arquivo no gerenciador de arquivos.",
  "knowledge.revealed.duplicate_vault":
    "Vários cofres do Obsidian têm este nome; mostrei o arquivo exato no gerenciador de arquivos.",
  "knowledge.revealed.not_in_obsidian":
    "Esta pasta não está na lista de cofres do Obsidian; mostrei o arquivo no gerenciador.",
  "knowledge.revealed.document_file": "Documento mostrado no gerenciador de arquivos.",
  "knowledge.error.reference_invalid":
    "Esta referência não está na resposta, ou não é um link de conhecimento que abre.",
  "knowledge.error.reference_ambiguous":
    "Esta referência antiga pode apontar para mais de um cofre ou arquivo. Peça ao Bot para citar o arquivo de novo.",
  "knowledge.error.reference_missing": "Resposta não encontrada; pode ter sido apagada.",
  "knowledge.error.reference_changed": "A fonte ou a referência mudou. Atualize e clique de novo.",
  "knowledge.error.reference_reselect":
    "Esta fonte foi adicionada numa versão antiga. Escolha a pasta de novo em Conexões → Conhecimento e abra.",
  "knowledge.error.reference_unsupported":
    "Esta referência não pode ser aberta neste computador agora.",
  "knowledge.error.reference_denied":
    "Suas permissões de arquivo negam esta fonte, e clicar não passa por cima de uma negativa de leitura.",
  "knowledge.error.reference_unknown":
    "Foi entregue ao sistema para abrir, mas não dá para confirmar se abriu. Confira antes de clicar de novo.",
  "connections.subtitle":
    "Apps, servidores MCP e habilidades que seus Bots podem usar, tudo neste computador.",
  "connections.fromPackage": "Pacote de plugin",
  "connections.add": "Adicionar",
  "connections.add.bringOver": "Trazer de outras ferramentas de IA",
  "connections.add.mcp": "Adicionar MCP",
  "connections.add.mcpHint": "Cole uma URL, comando ou configuração MCP",
  "connections.add.plugin": "Importar um pacote de app de uma pasta",
  "connections.add.pluginHint": "Escolha uma pasta ou zip",
  "connections.add.linkHint": "Cole um repositório do GitHub ou link de zip",
  "connections.add.skill": "Escrever uma habilidade",
  "connections.add.skillHint": "Escreva os passos e escolha quem usa",
  "connections.tab.apps": "Apps",
  "connections.tab.plugins": "Plugins",
  "connections.tab.mcp": "MCP",
  "connections.tab.skills": "Habilidades",
  "connections.tab.knowledge": "Conhecimento",
  "connections.kind.apps": "apps",
  "connections.kind.plugins": "plugins",
  "connections.kind.mcp": "servidores MCP",
  "connections.kind.skills": "habilidades",
  "connections.tokens.title": "Tokens de acesso",
  "connections.tokens.elsewhere.before": " Contas de sites ficam em",
  "connections.tokens.passwords": "Ajustes › Permissões › Contas salvas",
  "connections.tokens.elsewhere.middle": "; chaves de modelo ficam em",
  "connections.tokens.models": "Ajustes › Modelos e chaves de API",
  "connections.tokens.elsewhere.after": ".",
  "connections.tokens.missing": "{connection} ainda precisa de {name} para funcionar",
  "connections.tokens.fill": "Adicionar",
  "connections.tokens.usedBy": "usado por {connection}",
  "connections.tokens.from": "trazido de {tool}",
  "connections.tokens.typed": "informado ao conectar",
  "connections.tokens.follows": "Igual a {connection}",
  "connections.tokens.replaceNote":
    "Salvar reconecta {connection} com o novo valor. Quem pode usar este token segue {connection}.",
  "connections.tokens.done": "Concluído",
  "connections.appsFoot": "Os dados de agenda e contatos ficam neste computador.",
  "connections.bringBar": "Ainda em {tools}, não trazido: {kind} ({count})",
  "connections.bringAction": "Trazer",
  "connections.empty.skills": "Habilidades criadas em outras ferramentas de IA podem vir junto",
  "connections.empty.mcp": "Servidores MCP configurados em outras ferramentas podem vir junto",
  "connections.empty.plugins": "Plugins instalados em outras ferramentas podem vir junto",
  "connections.empty.body":
    "O b4dRoBot vai olhar Claude Code, Codex, Cursor, pi e OpenCode neste computador. Ele lê só nomes e ajustes, nunca altera os arquivos deles e não envia nada.",
  "connections.empty.look": "Ver o que há",
  "connections.empty.writeSkill": "Escrever você mesmo",
  "connections.empty.addMcp": "Adicionar você mesmo",
  "connections.empty.importPlugin": "Importar você mesmo",
  "connections.empty.nothing": "Nada para trazer. Você pode escrever ou adicionar um.",
  "connections.looking": "Procurando…",
  "connections.action.connect": "Conectar",
  "connections.action.addKey": "Adicionar chave",
  "connections.action.give": "Dar a um Bot",
  "connections.action.check": "Ver problema",
  "connections.faces.more": "mais {count}",
  "connections.faces.label": "Podem usar: {names}",
  "connections.panel.who": "Quem pode usar",
  "connections.panel.whoNote":
    "Clique em um Bot ou grupo para alternar; cinza significa que não pode.",
  "connections.panel.can": "{name}: pode usar",
  "connections.panel.cannot": "{name}: não pode usar",
  "connections.panel.noBots": "Nenhum Bot ainda.",
  "connections.panel.recent": "Usados recentemente",
  "connections.panel.keys": "Chaves",
  "connections.panel.keysNeeded": "Faltando",
  "connections.panel.keysOk": "Nada faltando",
  "connections.panel.tools": "Ferramentas",
  "connections.panel.toolCount": "{count}",
  "connections.panel.more": "Mais ajustes",
  "connections.panel.delete": "Apagar",
  "connections.panel.kindMcp": "MCP",
  "connections.panel.kindPlugin": "Plugin",
  "connections.panel.skillsNote": "Dê as habilidades deste plugin aos Bots em Habilidades.",
  "connections.panel.assignAll":
    "“Atribuir” aqui dá todas as habilidades do pacote. Para só uma, use “Dar a um Bot” na habilidade na lista.",
  "connections.dialog.title": "Trazer",
  "connections.dialog.keysStored": "Salva a chave {names} no b4dRoBot",
  "connections.dialog.keysNeeded": "Precisa preencher a chave {names} depois",
  "connections.dialog.keysReused": "Você pode escolher a chave salva {names} na configuração",
  "connections.dialog.sameName": 'Você já tem um com este nome; pode pular (viria como "{name} 2")',
  "connections.dialog.imported": "Já trazido",
  "connections.dialog.internal": "Serviço interno do próprio {tool}; só funciona dentro do {tool}",
  "connections.dialog.empty": "Nada que o b4dRoBot possa usar (sem habilidades nem servidores MCP)",
  "connections.dialog.invalid":
    "O b4dRoBot não consegue ler os ajustes, então não pode vir. Continue usando na ferramenta original",
  "connections.dialog.notInstalled": "Não instalado",
  "connections.dialog.none": "Nada encontrado",
  "connections.dialog.footer":
    "Conexões e habilidades trazidas começam desligadas e sem nenhum Bot; escolha quem usa depois.",
  "connections.dialog.submit": "Trazer {count}",
  "connections.dialog.selectAll": "Selecionar tudo",
  "connections.dialog.selectNone": "Desmarcar tudo",
  "connections.dialog.selectGroup": "Selecionar ou limpar tudo de {tool}",
  "connections.dialog.selectedCount": "{count} de {total} selecionados",
  "connections.dialog.selectAllCapped":
    "Até {max} habilidades e {max} servidores MCP vêm por vez; o resto ficou desmarcado",
  "connections.preview.title": "Uma olhada antes de trazer",
  "connections.preview.note":
    "Nada é importado até você confirmar; os arquivos da ferramenta de origem ficam somente leitura.",
  "connections.preview.failed": "「{name}」 não pôde ser pré-visualizado: {reason}",
  "connections.preview.batchTotal": "Trazendo {count}",
  "connections.preview.batchSkills": "{count} habilidades",
  "connections.preview.batchMcp": "{count} MCP",
  "connections.preview.batchPlugins": "{count} plugins",
  "connections.preview.batchReady": "{count} prontos para usar",
  "connections.preview.batchMissing": "{count} precisam de um programa antes: {names}",
  "connections.preview.batchKeys":
    "{count} precisam de chave (vincule depois na página da habilidade)",
  "connections.preview.batchUnix": "{count} funcionam só em Mac/Linux",
  "connections.preview.batchLicense": "{count} têm licença tipo GPL; atenção antes de compartilhar",
  "connections.preview.batchTemplate": "{count} são modelos de instalação e não virão",
  "connections.preview.batchFailed": "{count} não puderam ser lidos e não virão",
  "connections.preview.programsTitle": "Programas para instalar antes",
  "connections.preview.programUsers": "usado por {count} habilidades",
  "connections.preview.programUser": "usado por {name}",
  "connections.preview.allTitle": "Tudo",
  "connections.preview.chipMissing": "precisa de {name}",
  "connections.preview.chipKey": "precisa de chave",
  "connections.preview.chipUnix": "só Mac/Linux",
  "connections.preview.chipLicense": "licença",
  "connections.preview.chipTemplate": "modelo",
  "connections.preview.chipFailed": "não foi possível ler",
  "connections.preview.keyLater":
    "Esta habilidade usa uma chave; vincule nos detalhes dela depois de trazer.",
  "connections.preview.missingProgram": "{program}: usado por {skills}",
  "connections.preview.uncertain":
    "「{name}」 pode ou não ter sido importado. Atualize e confira antes de importar de novo.",
  "connections.dialog.rescan": "Olhar de novo",
  "connections.dialog.stop": "Parar de olhar outras ferramentas de IA",
  "connections.dialog.needsSetup": "Precisa de ajustes antes de importar",
  "connections.dialog.goSetup": "Preencher ajustes",
  "connections.dialog.batchLimit":
    "Até {limit} habilidades e {limit} conexões por lote; traga o resto no próximo.",
  "connections.result.done": "{count} trazidos.",
  "connections.result.failed": '"{name}" não veio: {reason}',
  "connections.result.needsSetup": '"{name}" precisa de ajustes antes de ser importado.',
  "connections.result.assignPrompt": "Conexões recém-trazidas começam desligadas e sem atribuição.",
  "connections.result.skillsOff":
    "As {count} habilidades trazidas começam desligadas; um Bot só as usa depois que você as der a ele.",
  "connections.result.giveSkills": "Dar todas a um Bot",
  "connections.result.confirmGive": "Dar a estes Bots",
  "connections.result.skillsGiven": "{count} habilidades dadas a {names}.",
  "connections.result.skillsGiveFailed":
    '{count} habilidades não puderam ser dadas; dê uma a uma com "Dar a um Bot" em Habilidades.',
  "connections.result.enableAssign": "Ativar e atribuir a um Bot",
  "connections.result.confirmAssign": "Confirmar e ativar",
  "connections.result.recipientsSaved": "Atribuído a {names}.",
  "connections.result.retryEnable": "Tentar ativar de novo",
  "connections.result.pickBotFirst": "Selecione ao menos um Bot ou grupo antes",
  "connections.result.lookupFailed":
    "Não foi possível ler as novas conexões ainda. O estado atual foi mantido. Tente quando quiser.",
  "connections.reason.unknown_item": "a lista mudou, olhe de novo",
  "connections.reason.no_consent": "olhar outras ferramentas de IA ainda não é permitido",
  "connections.reason.changed": "o arquivo mudou, olhe de novo",
  "connections.reason.unsupported": "este não pode ser trazido",
  "connections.reason.invalid":
    "o b4dRoBot não consegue ler os ajustes (pode depender de algo que só a ferramenta original oferece); continue usando lá",
  "connections.reason.internal":
    "é um serviço interno da ferramenta original e só funciona dentro dela",
  "connections.reason.unsafe":
    "o pacote tem um link ou arquivo que não pode ser importado com segurança",
  "connections.reason.too_large": "grande demais",
  "connections.reason.needs_setup": "precisa de ajustes antes de importar",
  "connections.reason.secret_conflict": "uma chave com esse nome já tem outro valor",
  "connections.reason.name_exists": "já está aqui",
  "connections.reason.busy": "outra importação está em andamento, tente em instantes",
  "connections.reason.failed": "não funcionou",
  "connections.searchSkills": "Buscar habilidades",
  "connections.skill.builtin": "Nativa",
  "connections.skill.own": "Salva por {bot}",
  "connections.skill.taught": "Adicionado por você",
  "connections.skill.edit": "Editar",
  "connections.skill.editTitle": "Editar habilidade · {name}",
  "connections.skill.editOne":
    "Só a cópia de {owner} muda; as outras {count} cópias ficam como estão.",
  "connections.skill.inGroup": "{bot} (em {group})",
  "connections.skill.team": "De um modelo de grupo",
  "connections.skill.imported": "Importada",
  "connections.skill.from": "Trazida de {tool}",
  "connections.skill.fromPackage": "Do pacote de plugin “{name}”",
  "connections.skill.managePackage": "Gerenciar pacote de plugin",
  "connections.skill.removePackage": "Apagar pacote de plugin",
  "connections.skill.note":
    "Dar a um Bot copia para as habilidades dele; tirar só desliga essa cópia.",
  "connections.skill.allBotsNote":
    "Só Bots existentes; os que você adicionar depois não recebem automaticamente",
  "connections.skill.groups": "Habilidades de grupo são gerenciadas no perfil do grupo:",
  "connections.skill.deleteMenu": "Apagar…",
  "connections.kind.pluginMcp": "Plugin · MCP",
  "connections.kind.pluginSkills": "Plugin · habilidades",
  "connections.kind.pluginBoth": "Plugin · MCP e habilidades",
  "connections.skill.delete": "Apagar",
  "connections.skill.deleteConfirm":
    'Apagar "{name}"? A cópia de cada Bot e as cópias em grupos são apagadas e não podem ser restauradas.',
  "connections.skill.noMatch": "Nenhuma habilidade encontrada.",
  "connections.skill.writeNote":
    "Pode deixar vazio e dar aos Bots depois nos detalhes da habilidade. Senão, é salva para o primeiro Bot escolhido, e cada um dos outros recebe a própria cópia.",
  "connections.noRows": "Nada aqui ainda.",
  "connections.drawer.connectTitle": "Conectar {name}",
  "connections.drawer.chip.plugin": "Plugin {version}",
  "connections.drawer.chip.pluginNoVersion": "Plugin",
  "connections.drawer.chip.mcp": "Configuração MCP",
  "connections.drawer.chip.builtin": "Incluído no b4dRoBot",
  "connections.drawer.chip.local": "Roda neste computador",
  "connections.drawer.chip.remote": "Serviço remoto",
  "connections.drawer.importTrust":
    "Esta conexão vem de uma configuração que você forneceu, então o b4dRoBot não pode garantir que é segura.",
  "connections.drawer.importTrust.trusted": "Conecte só origens em que você confia.",
  "connections.drawer.importTrust.sandboxed":
    "Conecte só origens em que confia; roda no isolamento e pergunta antes de acessar um site novo.",
  "connections.drawer.importTrust.mixed":
    "Conecte só origens em que confia. A parte local roda no isolamento e pergunta antes de acessar um site novo.",
  "connections.drawer.importTrust.remote":
    "O b4dRoBot conecta direto ao serviço remoto configurado.",
  "connections.drawer.prep": "Antes de começar",
  "connections.drawer.prepLink": "Guia de {name}",
  "connections.drawer.prepLinkCjk": "Guia de {name}",
  "connections.drawer.fill": "Preencher",
  "connections.drawer.required": "Obrigatório",
  "connections.drawer.secretNote":
    "Guardado só no cofre de chaves deste computador — nunca vai para log nem para modelo.",
  "connections.drawer.showSecret": "Mostrar {name}",
  "connections.drawer.hideSecret": "Ocultar {name}",
  "connections.drawer.checking": "Verificando o que você digitou…",
  "connections.drawer.can": "O que pode fazer",
  "connections.drawer.canLater": "As ferramentas aparecem depois de conectar",
  "connections.drawer.read": "Ler",
  "connections.drawer.readCount": "Ler · {count}",
  "connections.drawer.write": "Alterar",
  "connections.drawer.writeCount": "Alterar · {count}",
  "connections.drawer.readFree": "Feito direto, sem interromper você",
  "connections.drawer.writeAsk": "Você vê um cartão de confirmação antes",
  "connections.drawer.writeOff": "Todas as ferramentas de alteração estão desligadas",
  "connections.drawer.chipAsk": "Pergunta antes",
  "connections.drawer.chipDirect": "Direta",
  "connections.drawer.chipOff": "Desligado",
  "connections.drawer.accessDefault":
    "Quem pode usar depois de conectar: {access}. Mude quando quiser em Quem pode usar.",
  "connections.drawer.accessDefaultBringOver":
    "Conexões trazidas começam sem atribuição. Escolha quem usa em Quem pode usar depois.",
  "connections.drawer.skills": "Habilidades · {count}",
  "connections.drawer.tech": "Detalhes técnicos",
  "connections.drawer.techSummary": "Como roda, sites que acessa, chaves e origem",
  "connections.drawer.run": "Como roda",
  "connections.drawer.run.node": "Processo próprio neste computador (Node incluído no b4dRoBot)",
  "connections.drawer.run.command": "Processo próprio neste computador ({command})",
  "connections.drawer.run.sandboxed": ", em isolamento",
  "connections.drawer.run.unsandboxed": ", sem isolamento no Windows",
  "connections.drawer.run.remote": "Conecta ao serviço remoto {url}",
  "connections.drawer.run.builtin":
    "Incluído no b4dRoBot, pelas interfaces de sistema deste computador",
  "connections.drawer.run.extra": "{id}: {detail}",
  "connections.drawer.sites": "Sites que pode acessar",
  "connections.drawer.sitesNote": "Só estes; o resto é bloqueado",
  "connections.drawer.sitesNone": "Sem acesso à rede",
  "connections.drawer.secrets": "Chaves que usa",
  "connections.drawer.secretsCount": "{count}: {names}",
  "connections.drawer.secretsNone": "Nenhum",
  "connections.drawer.source": "Origem",
  "connections.drawer.source.digest": "SHA-256 {digest}…",
};

import type { TranslationKey } from "../zh.ts";

export const part11: Partial<Record<TranslationKey, string>> = {
  "botBrowser.narrow": "Estreitar",
  "botBrowser.close": "Ocultar",
  "botBrowser.fullscreen": "Tela cheia",
  "botBrowser.exitFullscreen": "Sair da tela cheia",
  "botBrowser.escHint": "Esc para sair",
  "botBrowser.tabs": "Abas",
  "botBrowser.untitled": "Nova aba",
  "botBrowser.address": "Endereço",
  "botBrowser.addressEdit": "Digite um endereço e pressione Enter",
  "botBrowser.back": "Voltar",
  "botBrowser.reload": "Recarregar",
  "botBrowser.loading": "Carregando",
  "botBrowser.takeover": "Assumir controle",
  "botBrowser.handBack": "Devolver para {name}",
  "botBrowser.takeoverBanner":
    "Você assumiu o navegador. Nada do que fizer é capturado nem enviado ao modelo; {name} está esperando você.",
  "botBrowser.takeoverWindowBanner":
    "A página está em janela própria. Use como qualquer navegador e depois escolha “Devolver para {name}”. Nada é enviado ao modelo.",
  "botBrowser.showWindow": "Mostrar janela",
  "googleCompat.title": "Modo de compatibilidade com o Google",
  "googleCompat.offNote":
    "O Google não permite login por navegadores embutidos. Ligado, o navegador de {name} se apresenta como Firefox só nos sites do Google, para o login funcionar; os outros não mudam.",
  "googleCompat.onNote":
    "Ligado (padrão): o navegador deste Bot se apresenta como Firefox nos sites do Google para permitir o login; os outros não mudam. Você pode desligar quando quiser.",
  "googleCompat.confirmTitle": "Ligar o modo de compatibilidade com o Google para {name}?",
  "googleCompat.confirmBody":
    "Ligado, o navegador de {name} se apresenta como outro navegador (Firefox) nos sites do Google (google.com e subdomínios) para o login funcionar. Outros sites não são afetados. O Google pode deixar de aceitar isso a qualquer momento. Dá para desligar no perfil, em Permissões.",
  "googleCompat.turnOn": "Ligar",
  "googleCompat.cancel": "Cancelar",
  "googleCompat.bannerButton": "Ligar o modo de compatibilidade",
  "botBrowser.googleSigninRefused":
    "O Google não permite entrar em conta Google por navegadores embutidos como o do Bot. Não é a sua conta nem a senha, e tentar de novo não adianta. Para usar serviços Google, conecte depois pela conexão oficial Google do b4dRoBot; para entrar em outro site, use a conta do próprio site ou outra opção de login.",
  "botBrowser.takeoverStatus": "Assumido por {time} · Os logins ficam no navegador de {name}",
  "botBrowser.statusWorking": "{name} está usando o navegador",
  "botBrowser.statusIdle":
    "{name} terminou com o navegador · As páginas fecham após 10 minutos sem uso",
  "botBrowser.statusSleeping":
    "Páginas fechadas para poupar memória · Voltam quando {name} usar o navegador",
  "botBrowser.statusRecording": "Gravando · Só este navegador; campos de senha nunca são gravados",
  "botBrowser.footnote":
    "Até 2 quadros por segundo na barra lateral, 5 ampliado ou assumido, nenhum quando oculto · Separado do seu navegador, sem seus logins",
  "botBrowser.emptyTitle": "{name} não está usando o navegador agora.",
  "botBrowser.emptyBody":
    "Quando ele abrir uma página, aparece aqui ao vivo e você pode assumir a qualquer momento.",
  "botBrowser.waitingFrame": "Obtendo a visão…",
  "botBrowser.loadFailed":
    "Esta página não carregou ({error}), então aparece uma página de erro em branco. Verifique a rede ou o proxy e recarregue.",
  "botBrowser.loadBlocked":
    "O b4dRoBot parou esta página ({error}), então aparece uma página de erro em branco. Recarregue; se não adiantar, veja os ajustes de rede.",
  "botBrowser.reloadPage": "Recarregar",
  "botBrowser.paused": "Visão pausada",
  "botBrowser.unavailable": "A visão do navegador ainda não está disponível neste computador.",
  "botBrowser.failed": "Não funcionou. Tente em instantes.",
  "botBrowser.notTakenOver": "Assuma antes para usar a página.",
  "botBrowser.invalidAddress": "Só dá para abrir endereços http e https.",
  "botBrowser.view": "Visão do navegador de {name}",
  "botBrowser.pill": "Navegador",
  "botBrowser.audit.takeover": "Você assumiu o navegador por {minutes} min ({domain})",
  "botBrowser.audit.handedBack": "Devolvido",
  "botBrowser.audit.cleared": "Limpou os dados do navegador do Bot",
  "botBrowser.audit.clearedResult": "Limpo",
  "botBrowser.closeTab": "Fechar a aba “{title}”",
  "botBrowser.closeTabRecording":
    "Ensino em andamento: termine a gravação antes de fechar a última aba",
  "botBrowser.audit.tabClosed": "Você fechou uma aba do navegador do Bot ({domain})",
  "botBrowser.audit.tabClosedResult": "Fechada",
  "botBrowser.audit.localOpened": "Você abriu o serviço local {target} no navegador do Bot",
  "botBrowser.audit.localOpenedResult": "Aberto",
  "botBrowser.audit.open": "Abrir no navegador do Bot",
  "botBrowser.audit.userOpened": "Você abriu um endereço no navegador do Bot ({domain})",
  "botBrowser.audit.userBrowser": "Abriu uma página no seu {browser} ({domain})",
  "botBrowser.newTab": "Nova aba",
  "botBrowser.sleeping": "Dormindo · clique para restaurar",
  "botBrowser.sleepingBody":
    "Páginas ociosas foram fechadas para poupar memória; as abas são lembradas. Clique, assuma ou deixe o Bot usar o navegador para trazê-las de volta.",
  "botBrowser.sleepingTab": "Dormindo: {title}",
  "botBrowser.waking": "Restaurando…",
  "botBrowser.botActing": "{name} está usando esta aba; recarregue ou volte em instantes",
  "botBrowser.openBlank": "Abrir nova aba",
  "botBrowser.data.title": "Navegador de {name}",
  "botBrowser.data.note":
    "Dados de navegação separados do seu navegador e dos outros Bots. Limpar remove logins, cookies, armazenamento e cache.",
  "botBrowser.data.clear": "Limpar dados de navegação",
  "botBrowser.data.confirm":
    "Limpar todos os logins e dados de sites no navegador de {name}? As páginas abertas fecham. Não dá para desfazer.",
  "botBrowser.data.confirmButton": "Limpar",
  "botBrowser.data.cancel": "Cancelar",
  "botBrowser.data.cleared": "Limpo.",
  "botBrowser.data.busy": "Assumido ou gravando; limpe depois que terminar.",
  "botBrowser.notice.handBack": "{took} · Devolvido para {name}",
  "botBrowser.notice.handBackSites": "{took} (visitou {sites}) · Devolvido para {name}",
  "botBrowser.notice.handBackSignedIn": "{took} (entrou em {sites}) · Devolvido para {name}",
  "browserExtension.install.title": "Deixar o Bot usar seu {browser}?",
  "browserExtension.install.description":
    "Com a extensão, os Bots usam os logins que você já tem no navegador. Trabalham num grupo de abas próprio do b4dRoBot e seguem suas permissões ao enviar formulários. Esta tarefa continua no navegador do Bot.",
  "browserExtension.install.step.open": "Abrir a página da extensão b4dRoBot Browser no {browser}",
  "browserExtension.install.step.add": "Escolha o botão de adicionar ou instalar da loja",
  "browserExtension.install.step.addFirefox":
    "Escolha “Adicionar ao Firefox” e depois permita o acesso a sites pelo botão da extensão",
  "browserExtension.install.step.connect":
    "Conecta sozinho; as próximas tarefas usam seu navegador",
  "browserExtension.install.open": "Abrir a página da loja",
  "browserExtension.install.again": "Abrir de novo",
  "browserExtension.install.useBot": "Continuar usando o navegador do Bot",
  "browserExtension.install.waiting":
    "A página da loja está aberta no {browser}. Isto muda para conectado quando a extensão for adicionada.",
  "browserExtension.install.success": "Seu {browser} está conectado",
  "browserExtension.install.successNote":
    "O b4dRoBot vai usá-lo daqui em diante. Mude em Ajustes › Navegador.",
  "browserExtension.install.failed": "A extensão ainda não conectou",
  "browserExtension.install.failedNote":
    "Se você a adicionou, veja se o botão na barra diz Conectado, ou abra a página da loja de novo. Esta tarefa continua no navegador do Bot.",
  "browserExtension.install.never": "Não perguntar de novo",
  "botBrowser.notice.tookUnderMinute": "Você assumiu por menos de um minuto",
  "botBrowser.notice.tookMinutes": "Você assumiu por {minutes} min",
  "botBrowser.notice.tookHours": "Você assumiu por {hours} h {minutes} min",
  "botBrowser.notice.siteSeparator": ",",
  "botBrowser.notice.someone": "o Bot",
  "botBrowser.page.privateTitle": "Bloqueado: um endereço local ou privado não permitido",
  "botBrowser.page.privateBody":
    "{host} aponta para este computador, uma intranet ou um dispositivo da sua rede. Antes de o Bot abrir uma página de rede privada (incluindo domínios internos que resolvem para IP privado ou a página do roteador), ele pede sua aprovação (permitir nesta tarefa ou lembrar e revogar quando quiser). Metadados de nuvem, os serviços internos do b4dRoBot, endereços privados não aprovados e endereços locais digitados quando você assume continuam bloqueados.",
  "botBrowser.page.notListedTitle": "Bloqueado: este site não está na lista permitida",
  "botBrowser.page.notListedBody":
    "Os ajustes de rede só permitem os sites da lista, e {host} não está nela. Você pode adicionar em Ajustes · Permissões · Rede.",
  "botBrowser.page.failedTitle": "Não foi possível abrir este endereço",
  "botBrowser.page.failedBody":
    "{host} não abriu ({error}). Confira o endereço e o proxy e tente de novo.",
  "teach.entry": "Ensinar uma vez",
  "teach.stage.record": "Registro",
  "teach.stage.review": "Revisar",
  "teach.stage.saved": "Salvar",
  "teach.url": "Endereço",
  "teach.finish": "Concluído",
  "teach.cancel": "Descartar",
  "teach.removed": "Removido",
  "teach.skillName": "Nome da habilidade",
  "teach.taught": "Adicionado por você",
  "teach.stepsHeading": "Etapas",
  "teach.doneEditing": "Concluído",
  "teach.paramName": "Nome",
  "teach.paramDefault": "Padrão",
  "teach.paramDefaultShort": "Padrão: {value}",
  "teach.trial": "Testar uma vez",
  "teach.trialAgain": "Tentar de novo",
  "teach.openTrialChat": "Abrir a conversa",
  "teach.discardYes": "Descartar",
  "activity.kind.computer": "Computador",
  "computerUse.listSeparator": ",",
  "computerUse.error.notReady":
    "O controle do computador ainda não está pronto. Tente em instantes.",
  "computerUse.error.failed": "Não funcionou. Tente de novo.",
  "computerUse.card.label": "Pedido de acesso ao computador",
  "computerUse.card.subtitle":
    "Só os apps marcados podem ser usados. As sugestões vêm desta tarefa.",
  "computerUse.card.reason.first":
    "Só os apps marcados podem ser usados. As sugestões vêm desta tarefa.",
  "computerUse.card.reason.new_app":
    "Este app não está coberto pela permissão atual. Confirme de novo.",
  "computerUse.card.reason.expired": "A permissão anterior expirou. Confirme de novo.",
  "computerUse.card.reason.coordinates":
    "Este passo clica por posição na captura e precisa de permissão separada.",
  "computerUse.card.suggested": "Sugerido",
  "computerUse.card.blocked": "Bloqueado, não pode ser marcado",
  "computerUse.card.inAlways": "Já sempre permitido",
  "computerUse.card.duration": "Duração",
  "computerUse.duration.task": "Esta tarefa · 30 minutos",
  "computerUse.duration.today": "Hoje",
  "computerUse.card.foregroundAsk": "Perguntar antes de assumir o primeiro plano",
  "computerUse.card.coordinates": "Permitir cliques por captura",
  "computerUse.card.coordinatesNote":
    "Onde a interface não pode ser lida, o Bot clica e arrasta em posições de uma captura. Isso mexe no seu mouse e só acontece enquanto você está parado. Capturas de tela inteira contam como cliques por captura. Só nesta tarefa.",
  "computerUse.card.coordinatesRequested": "Este pedido inclui cliques por captura.",
  "computerUse.card.alwaysNote":
    "“Sempre permitir”: não perguntar de novo nos apps marcados (exceto cliques por captura). Dá para revogar na aba Permissões deste Bot.",
  "computerUse.card.noticeProvider": "Capturas de tela são enviadas a {provider} (o modelo atual)",
  "computerUse.card.noticeLocal": "Capturas só vão para o modelo local neste computador",
  "computerUse.card.noticeNoImages":
    "O modelo atual não aceita capturas; cliques por captura indisponíveis",
  "computerUse.card.noticeScope": "Apps fora da lista nunca são capturados nem usados",
  "computerUse.card.noticePassword": "Campos de senha não podem ser preenchidos",
  "computerUse.card.noticeRecord": "Cada passo é salvo nos Registros",
  "computerUse.card.noneSelected": "Marque ao menos um app para permitir.",
  "computerUse.result.task": "Esta tarefa, 30 minutos",
  "computerUse.result.today": "Hoje",
  "computerUse.result.denied": "Você negou · o Bot não vai usar seu computador",
  "computerUse.system.cardNote":
    "Falta uma permissão do sistema. O macOS exige ativar nos Ajustes do Sistema; depois volte aqui para permitir.",
  "computerUse.permission.accessibility": "Acessibilidade",
  "computerUse.permission.screen": "Gravação de Tela",
  "computerUse.permission.automation": "Automação",
  "computerUse.permission.accessibilityNote":
    "Pressionar botões e preencher campos; move o mouse nos cliques por captura",
  "computerUse.permission.screenNote": "Capturas de tela (recortadas aos apps permitidos)",
  "computerUse.permission.automationNote":
    "Permite que os Bots automatizem o System Events e o Finder; depois de Ativar, escolha OK na janela do sistema",
  "computerUse.permission.open": "Ligar",
  "computerUse.permission.openError":
    "Não foi possível abrir os Ajustes do Sistema. Abra Privacidade e Segurança você mesmo.",
  "computerUse.permission.staleHint":
    "Se já está ligado nos Ajustes do Sistema mas aparece desligado aqui (comum após atualizar ou reinstalar), remova o b4dRoBot da lista e adicione de novo.",
  "computerUse.permissionStatus.granted": "Ligado",
  "computerUse.permissionStatus.denied": "Desligado",
  "computerUse.permissionStatus.not_determined": "Desligado",
  "computerUse.permissionStatus.unknown": "Perguntado no primeiro uso",
  "computerUse.permissionStatus.not_required": "Não é necessário",
  "computerUse.permissions.title": "Permissões do sistema",
  "computerUse.permissions.noteWin32":
    "O Windows não precisa de permissão extra. Janelas do Windows rodando como administrador não podem ser controladas.",
  "computerUse.permissions.noteLinux":
    "O X11 não precisa de permissão extra. No Wayland, capturas são confirmadas uma vez por sessão e cliques por posição são limitados.",
  "computerUse.permissions.none": "Este computador não precisa de permissão extra.",
  "computerUse.unavailable.unsupported_platform":
    "O controle do computador ainda não é suportado neste sistema.",
  "computerUse.unavailable.non_interactive_session":
    "Esta sessão não tem área de trabalho, então o computador não pode ser controlado.",
  "computerUse.unavailable.wayland_limited":
    "Limitado no Wayland: capturas precisam de confirmação e cliques por posição são restritos.",
  "computerUse.unavailable.driver_missing":
    "Falta o componente de controle do computador. Reinstale o b4dRoBot.",
  "computerUse.unavailable.permission_missing":
    "Ative Acessibilidade e Gravação de Tela nos ajustes do sistema.",
  "computerUse.unavailable.permission_missing_desktop":
    "O sistema não concede o acesso a tela ou entrada necessário. Confira se esta sessão tem área de trabalho e se o b4dRoBot pode capturar a tela e simular entrada, e reabra o b4dRoBot.",
  "computerUse.unavailable.runner":
    "Este executor não suporta controle do computador, ou precisa ser atualizado.",
  "computerUse.tool.screenshot": "Captura de tela",
  "computerUse.tool.ui_tree": "Ler interface",
  "computerUse.tool.ui_action": "Usar interface",
  "computerUse.tool.pointer": "Clique por captura",
  "computerUse.tool.keys": "Digitar teclas",
  "computerUse.tool.open_app": "Abrir app",
  "computerUse.tool.open_file": "Abrir arquivo no app",
  "computerUse.tool.browser": "Usar navegador",
  "computerUse.method.ui": "Interface",
  "computerUse.method.browser": "Navegador do Bot",
  "computerUse.method.coordinates": "Clique por captura",
  "computerUse.method.keys": "Chaves",
  "computerUse.stage.background": "Segundo plano",
  "computerUse.stage.foreground": "Primeiro plano",
  "computerUse.step.tag": "{app} · {stage} · {method}",
  "computerUse.step.click": "Clicar em ({x}, {y}) na captura",
  "computerUse.step.view": "Ver a captura de “{step}”",
  "computerUse.stepResult.done": "Concluído",
  "computerUse.stepResult.error": "Erro",
  "computerUse.stepResult.denied": "Recusado",
  "computerUse.stepResult.skipped": "Ignorado",
  "computerUse.steps.loadError": "Não foi possível carregar os passos.",
  "computerUse.viewer.title": "Captura do passo",
  "computerUse.viewer.click": "Clicou em ({x}, {y}), convertido da captura para a tela",
  "computerUse.viewer.note":
    "Recortada às janelas dos apps permitidos, enviada ao provedor do modelo atual e guardada na pasta deste Bot até expirar.",
  "computerUse.state.working": "Usando {app}",
  "computerUse.state.workingNoApp": "Usando o computador",
  "computerUse.state.paused": "Uso do computador pausado",
  "computerUse.state.queued": "Esperando o primeiro plano",
  "computerUse.state.waiting": "Esperando você confirmar",
  "computerUse.foreground.label": "Confirmação de primeiro plano",
  "computerUse.foreground.ask":
    "Quer trabalhar no {app} em primeiro plano: {action}. Isso mexe no seu mouse.",
  "computerUse.foreground.allow": "Permitir",
  "computerUse.foreground.bringAsk":
    "A janela do {app} não está na tela. Deixar o b4dRoBot trazê-la para a frente?",
  "computerUse.foreground.bringAsk.window_minimized":
    "A janela do {app} está minimizada. Deixar o b4dRoBot trazê-la para a frente?",
  "computerUse.foreground.bringAsk.window_hidden":
    "A janela do {app} não está aparecendo. Deixar o b4dRoBot trazê-la para a frente?",
  "computerUse.foreground.bringAsk.window_on_other_space.darwin":
    "A janela do {app} não está na tela (pode estar no Stage Manager, em outra área de trabalho ou num app em tela cheia). Deixar o b4dRoBot trazê-la?",
  "computerUse.foreground.bringAsk.window_on_other_space.win32":
    "A janela do {app} não está na tela (pode estar em outra área de trabalho virtual ou atrás de um app em tela cheia). Deixar o b4dRoBot trazê-la?",
  "computerUse.foreground.bringAsk.window_on_other_space.linux":
    "A janela do {app} não está na tela (pode estar em outro workspace ou atrás de um app em tela cheia). Deixar o b4dRoBot trazê-la?",
  "computerUse.foreground.bringAllow": "Trazer para a frente",
  "computerUse.stepReason.window_on_other_space":
    "Janela fora da tela atual (outra área / tela cheia)",
  "computerUse.stepReason.window_minimized": "Janela minimizada",
  "computerUse.stepReason.window_hidden": "Janela oculta",
  "computerUse.stepReason.window_covered": "Janela coberta por outras",
  "computerUse.stepReason.window_not_capturable": "O sistema não conseguiu capturar a janela",
  "computerUse.stepReason.brought_to_front": "Concluído depois de trazer a janela para a frente",
  "computerUse.stepReason.app_still_starting": "O app ainda está iniciando",
  "computerUse.stepReason.app_not_running": "O app não está rodando",
  "computerUse.stepReason.window_not_found": "A janela não foi encontrada",
  "computerUse.stepReason.screenshot_expired": "A captura está desatualizada; tire outra",
  "computerUse.stepReason.ui_changed": "A janela mudou; leia de novo",
  "computerUse.stepReason.timed_out": "Tempo esgotado",
  "computerUse.stepReason.driver_error": "O componente de controle do computador falhou",
  "computerUse.stepReason.input_unverified":
    "Não deu para confirmar que o campo não é de senha; nada foi digitado",
  "computerUse.stepReason.still_failing_in_front":
    "A janela está na frente, mas o passo ainda não pôde rodar nela",
  "computerUse.stepReason.not_frontmost":
    "Não foi possível trazer a janela para a frente; nada foi enviado",
  "computerUse.stepReason.screenshot_stale": "A captura estava velha ou vazia",
  "computerUse.foreground.skip": "Pular esta etapa",
  "computerUse.foreground.asking": "Esperando você confirmar o uso de {app} em primeiro plano",
  "computerUse.foreground.queued":
    "Esperando o primeiro plano: outro Bot está usando (#{position} na fila)",
  "computerUse.foreground.waiting_idle":
    "Vai usar {app} em primeiro plano quando você estiver parado",
  "computerUse.foreground.waiting_unlock":
    "Tela bloqueada. {app} pode ser usado em primeiro plano depois que desbloquear",
  "computerUse.chat.stopped":
    "Uso do computador parado · Esta permissão foi revogada · Salvo nos Registros",
  "computerUse.chat.pausedActivity":
    "Você mexeu no mouse ou digitou, então o primeiro plano pausou · Retoma após 3 segundos parado",
  "computerUse.log.note":
    "Cada passo: o que foi feito, em qual app, como e a captura. Capturas expiradas deixam só o texto.",
  "computerUse.log.empty": "Nenhum uso do computador registrado ainda.",
  "computerUse.settings.inUse": "Em uso agora",
  "computerUse.settings.idle": "Nenhum Bot está usando o computador",
  "computerUse.settings.botState": "{name}: {state}",
  "computerUse.settings.someBot": "Um Bot",
  "computerUse.shortcut.title": "Parar quando quiser",
  "computerUse.shortcut.label": "Atalho global",
  "computerUse.shortcut.note":
    "Para todo trabalho no computador de todos os Bots e revoga a permissão atual",
  "computerUse.browserData.title": "Navegadores dos Bots",
  "computerUse.browserData.note":
    "Cada Bot tem o próprio navegador, totalmente separado do seu. Usa o proxy manual de Geral.",
  "computerUse.browserData.isolated": "Perfil separado, sem seus logins",
  "computerUse.browserData.clear": "Limpar dados de navegação",
  "computerUse.blocklist.title": "Apps que os Bots não podem usar",
  "computerUse.blocklist.note":
    "Estes apps nunca são capturados nem controlados, e não podem entrar na lista de sempre permitidos.",
  "computerUse.blocklist.always": "Sempre bloqueado",
  "computerUse.blocklist.remove": "Remover {name}",
  "computerUse.picker.search": "Buscar apps",
  "computerUse.picker.noMatch": "Nenhum app encontrado",
  "computerUse.picker.more": "mais {count}. Busque para filtrar",
  "computerUse.picker.truncated": "Apps demais; só alguns aparecem.",
  "computerUse.picker.unsupported": "Não foi possível listar os apps deste computador: {reason}",
  "computerUse.picker.unsupportedGeneric":
    "Não foi possível listar os apps deste computador agora.",
  "computerUse.unavailable.helper_unavailable":
    "O auxiliar do sistema para listar apps não iniciou.",
  "computerUse.picker.loading": "Lendo os apps deste computador…",
  "computerUse.picker.done": "Concluído",
  "computerUse.retention.title": "Capturas dos passos",
  "computerUse.retention.label": "Guardar por",
  "computerUse.retention.note":
    "Guardadas na pasta de cada Bot e apagadas automaticamente quando expiram",
  "computerUse.retention.days": "{count} dias",
  "computerUse.profile.follow": "Global: {level}",
  "computerUse.profile.always": "Sempre permitir",
  "computerUse.profile.never": "Não permitir",
  "computerUse.profile.listLabel": "Não perguntar de novo nestes apps:",
  "computerUse.profile.add": "Adicionar app",
  "computerUse.profile.remove": "Remover {name}",
  "computerUse.profile.info":
    "Apps fora da lista ainda mostram o cartão de permissão. Cliques por captura são permitidos por tarefa. Apps bloqueados não entram.",
  "computerUse.profile.empty": "A lista está vazia, então nada é sempre permitido.",
  "computerUse.profile.inactive":
    'Adicione os apps permitidos e escolha "Sempre". Esta lista está inativa; outros apps ainda exigem aprovação.',
  "computerUse.preauth.apps": "Só estes apps: {apps}",
  "computerUse.preauth.none":
    "Não permitido de antemão; os pedidos vão para a Caixa de entrada quando necessário.",
  "computerUse.preauth.never": "Este Bot não tem permissão para usar o computador.",
  "computerUse.preauth.pending":
    "O uso do computador ainda não pode ser permitido de antemão nesta versão. Os pedidos vão para a Caixa de entrada e esperam até 24 horas.",
  "computerUse.preauth.coordinatesTag": "Cliques por captura · Não dá para permitir de antemão",
  "computerUse.preauth.coordinates":
    "Se uma rotina precisar de cliques por captura, o pedido vai para a Caixa de entrada.",
  "computerHandoff.title": "Preciso de você um instante",
  "computerHandoff.waiting": "{name} está esperando você",
  "computerHandoff.continue": "Pronto, continuar",
  "computerHandoff.decline": "Não, obrigado",
  "computerHandoff.openSettings": "Abrir Ajustes do Sistema",
  "computerHandoff.openChat": "Ir para a conversa",
  "computerHandoff.expiresMinutes":
    "Se não for resolvido em {minutes} minutos, o passo conta como não feito.",
  "computerHandoff.expiresHours":
    "Se não for resolvido em {hours} horas, o passo conta como não feito.",
  "computerHandoff.runWaiting": "Esperando você",
  "computerHandoff.inboxTab": "Precisa de ação",
  "computerHandoff.closed": "Este cartão já foi respondido ou não vale mais.",
  "computerHandoff.failed": "Não deu certo. Tente de novo.",
  "computerHandoff.settingsFailed":
    "Não foi possível abrir os Ajustes do Sistema. Abra você mesmo.",
  "computerHandoff.result.continued": "Você resolveu · continuou",
  "computerHandoff.result.declined": "Você escolheu não resolver",
  "computerHandoff.result.timeout": "Expirou sem ser resolvido",
  "computerHandoff.result.cancelled": "A execução parou, então este cartão foi cancelado",
  "computerHandoff.say.accessibility.darwin":
    "Ative o b4dRoBot em Ajustes do Sistema › Privacidade e Segurança › Acessibilidade.",
  "computerHandoff.say.accessibility.win32":
    "Permita que o b4dRoBot opere o computador em Ajustes › Privacidade e segurança.",
  "computerHandoff.say.accessibility.linux":
    "Permita que o b4dRoBot use acessibilidade nos ajustes do sistema.",
  "computerHandoff.say.screen_recording.darwin":
    "Ative o b4dRoBot em Ajustes do Sistema › Privacidade e Segurança › Gravação de Tela.",
  "computerHandoff.say.screen_recording.win32":
    "Permita que o b4dRoBot capture a tela em Ajustes › Privacidade e segurança.",
  "computerHandoff.say.screen_recording.linux":
    "Permita que o b4dRoBot capture a tela nos ajustes do sistema.",
  "computerHandoff.say.screen_recording_not_effective.darwin":
    "A Gravação de Tela parece não estar valendo: nos Ajustes do Sistema, desligue e ligue a do b4dRoBot, depois feche o b4dRoBot por completo e abra.",
  "computerHandoff.say.open_window": "Abra uma janela do “{app}”.",
  "computerHandoff.say.window_minimized.darwin": "Restaure a janela do “{app}” pelo Dock.",
  "computerHandoff.say.window_minimized.win32":
    "Restaure a janela do “{app}” pela barra de tarefas.",
  "computerHandoff.say.window_minimized.linux": "Restaure a janela do “{app}”.",
  "computerHandoff.say.window_other_space.darwin":
    "A janela do “{app}” está em outra área de trabalho ou atrás de um app em tela cheia. Vá para aquela área, ou saia da tela cheia.",
  "computerHandoff.say.window_other_space.win32":
    "Mova a janela do “{app}” para a área de trabalho virtual atual.",
  "computerHandoff.say.window_other_space.linux": "Restaure a janela do “{app}”.",
  "computerHandoff.say.window_covered":
    "A janela do “{app}” está coberta por outras. Descubra parte dela.",
  "computerHandoff.say.window_other.darwin":
    "Deixe a janela do “{app}” aberta, nesta área de trabalho e não minimizada.",
  "computerHandoff.say.window_other.win32":
    "Deixe a janela do “{app}” aberta, nesta área de trabalho virtual e não minimizada.",
  "computerHandoff.say.window_other.linux": "Abra ou restaure a janela do “{app}”.",
  "computerHandoff.say.retry_limit":
    "{name} continua falhando em “{step}” no “{app}”. Dê uma olhada na tela e continue depois de resolver.",
  "computerUse.stepHandoff.waiting": "Esperando você",
  "computerUse.stepHandoff.continuedDone": "Continuou depois de você · concluído",
  "computerUse.stepHandoff.continuedError": "Continuou depois de você · falhou",
  "computerUse.stepHandoff.notHandled": "Não tratado",
  "audit.computerHandoff.shown": "Pediu sua ajuda com um passo no computador",
  "audit.computerHandoff.continued":
    "Você resolveu um passo no computador e deixou o Bot continuar",
  "audit.computerHandoff.declined": "Você escolheu não resolver um passo no computador",
  "audit.computerHandoff.timeout": "Um passo no computador esperando você expirou",
  "audit.computerHandoff.cancelled": "Um passo no computador esperando você foi cancelado",
  "skills.audit.downloaded": "Baixar a fonte da habilidade de {host}",
  "skills.audit.downloadFailed": "O download falhou",
  "skills.error.skill_link_size_changed":
    "A fonte passa do tamanho confirmado. Resolva e confirme de novo.",
  "skills.error.skill_link_ref_invalid":
    "Não foi possível ler a versão deste link. Copie o link do GitHub de novo.",
  "skills.error.skill_link_subpath_invalid":
    "Não foi possível abrir esta pasta de habilidade. Copie o link de novo.",
  "skills.error.skill_link_host_not_allowed":
    "Este link redireciona para outro site. Cole direto o link público de download.",
  "skills.error.skill_link_private_address":
    "Este endereço não é público. Use um link público de download.",
  "skills.error.skill_link_unsupported_url": "Use um link público que comece com HTTPS.",
  "skills.error.skill_link_redirect_limit": "A fonte redirecionou vezes demais.",
  "skills.error.skill_link_timeout": "O download ou a análise expirou. Tente de novo.",
  "skills.error.skill_link_cancelled": "Importação por link cancelada.",
  "skills.link.externalSources":
    "{count} fontes externas de plugin exigem confirmação de origem e tamanho antes de baixar.",
  "skills.error.skill_link_unsupported":
    "Cole um repositório GitHub, pasta de habilidade ou link de SKILL.md. Um ZIP HTTPS público também serve.",
  "skills.error.skill_link_private_unsupported":
    "Repositórios privados que exigem login ou credenciais não são suportados.",
  "skills.error.skill_link_private_or_missing":
    "A fonte pública não foi achada, ou é um repositório privado sem suporte.",
  "skills.error.skill_link_download_failed":
    "Não foi possível baixar a fonte com segurança. Verifique a rede ou tente de novo.",
  "skills.error.skill_link_manifest_invalid": "O manifesto do plugin ou habilidade é inválido.",
  "skills.error.skill_link_no_skills": "Nenhuma habilidade suportada nesta fonte.",
  "skills.error.skill_link_too_many_skills": "Uma fonte pode listar no máximo 200 habilidades.",
  "skills.error.skill_link_commit_unavailable":
    "Não foi possível verificar a versão baixada do repositório. Copie o link do GitHub de novo.",
  "skills.error.skill_link_expired": "A fonte expirou. Resolva o link de novo.",
  "skills.error.skill_link_busy": "Uma fonte está ocupada ou há muitas pendentes. Tente depois.",
  "skills.error.skill_link_candidate_missing":
    "Baixe a fonte antes e depois escolha uma habilidade.",
  "skills.secrets.title": "Tokens salvos",
  "skills.secrets.approval":
    "Permitir que “{name}” use tokens salvos nesta execução ({variables})?",
  "skills.secrets.info":
    "Escolha os tokens de que a habilidade precisa. Você pode pular e adicionar um token em Conexões › Tokens de acesso antes de vincular aqui.",
  "skills.secrets.none": "Nenhum nome de token encontrado nesta habilidade.",
  "skills.secrets.loadFailed": "Não foi possível carregar os tokens. Tente de novo.",
  "skills.secrets.noChoices":
    "Este Bot não tem tokens que possa usar. Abra Tokens de acesso, adicione um e dê acesso ao Bot.",
  "skills.secrets.unbound": "Deixar sem vínculo",
  "skills.secrets.windows":
    "Comandos de habilidade no Windows não têm isolamento, então o b4dRoBot não passa tokens salvos.",
  "skills.secrets.saved": "Vínculos de tokens salvos.",
  "skills.error.skill_secret_windows":
    "Comandos de habilidade no Windows ainda não usam tokens salvos.",
  "skills.error.skill_secret_invalid":
    "Não foi possível vincular este token. Confira o nome exigido e quais Bots podem usá-lo.",
  "skills.editor.name": "Nome da habilidade",
  "skills.editor.purpose": "Quando usar (uma frase)",
  "skills.editor.steps": "Etapas",
  "skills.editor.source": "Ver fonte (avançado)",
  "skills.editor.form": "Voltar ao formulário",
  "skills.editor.params": "Entradas opcionais",
  "skills.editor.paramHint":
    "Use um nome entre chaves, como {date}, para citar uma entrada nos passos.",
  "skills.editor.paramName": "Nome da entrada",
  "skills.editor.paramDefault": "Valor padrão (opcional)",
  "skills.editor.paramDescription": "Instruções (opcional)",
  "skills.editor.addParam": "Adicionar entrada",
  "skills.editor.removeParam": "Remover entrada",
  "skills.editor.paramIssue": "Dê um nome único a cada entrada, com letras, números ou _.",
  "skills.editor.attachments": "Anexos",
  "skills.editor.dropFiles": "Solte arquivos aqui ou escolha Enviar.",
  "skills.editor.dropLimit": "Envie até 32 arquivos somando 5 MiB por vez. Divida em lotes.",
  "skills.compatibility.details": "Ver detalhes",
  "skills.compatibility.impact.standard_field":
    "O b4dRoBot consegue ler as informações básicas da habilidade.",
  "skills.compatibility.impact.ignored_field":
    "Alguns ajustes só valem no app original. Talvez seja preciso adaptar esses passos.",
  "skills.compatibility.impact.allowed_tools":
    "Esta habilidade pede para usar ferramentas. O b4dRoBot aplica suas permissões ao rodar.",
  "skills.compatibility.impact.tool_mapping":
    "O b4dRoBot tem ferramentas para alguns passos. Talvez seja preciso adaptar como funcionam.",
  "skills.compatibility.impact.cli":
    "Esta habilidade precisa de um comando do app original. Reescreva os passos que o usam.",
  "skills.compatibility.impact.slash_command":
    "Reescreva os atalhos da habilidade como passos comuns.",
  "skills.compatibility.impact.subagent":
    "Esta habilidade tenta chamar outros assistentes. No b4dRoBot, use um grupo para colaborar.",
  "skills.compatibility.impact.claude_environment":
    "Alguns passos dependem de ajustes do app original e podem precisar de mudanças.",
  "skills.compatibility.impact.claude_path":
    "Esta habilidade procura arquivos na pasta do app original. Talvez precise atualizar o local.",
  "skills.compatibility.impact.interpreter":
    "Esta habilidade tem scripts e pode precisar de um runtime antes de usar.",
  "skills.compatibility.impact.shell_windows":
    "Esta habilidade foi escrita para terminal Mac ou Linux e pode não rodar no Windows.",
  "skills.compatibility.impact.files_unavailable":
    "Os arquivos da habilidade não puderam ser lidos; a verificação pode estar incompleta.",
  "skills.preview.licenseImpact": "Revise os termos de licença antes de mudar ou compartilhar.",
  "skills.runtime.prepareNow": "Preparar runtime agora",
  "skills.runtime.chatNeeds": "{name} precisa do runtime preparado.",
  "skills.runtime.approval.windows":
    "O Windows não tem isolamento para restringir esta operação. O instalador acessa arquivos e rede com as permissões da sua conta. Continue só se confiar na fonte.",
  "skills.runtime.approval.resolvePython": "Ver quais pacotes são necessários",
  "skills.runtime.approval.resolvePythonBody":
    "Prepara o Python e consulta online os pacotes necessários. Eles só são instalados depois que você revisar e aprovar a lista.",
  "skills.runtime.approval.noPackages": "Prepara o runtime sem adicionar pacotes.",
  "skills.runtime.approval.runsWindowsNode":
    "Usa os pacotes JavaScript travados abaixo. Alguns opcionais podem ser pulados.",
  "skills.runtime.reason.python_dependencies_unreviewable":
    "O b4dRoBot não conseguiu verificar a lista completa de pacotes Python. Peça ao autor uma versão com pacotes do PyPI.",
  "skills.runtime.openProxy": "Verificar proxy de rede",
  "skills.runtime.reason.windows_proxy_credentials":
    "A preparação sem isolamento no Windows não usa proxy com usuário e senha. Confira os ajustes de proxy.",
  "skills.runtime.logSummary": "Este log registra o que houve na preparação do runtime.",
  "skills.runtime.reason.install_network_failed":
    "O download de dependências não conectou. Verifique o proxy e tente de novo.",
  "skills.runtime.reason.install_package_missing":
    "Um pacote ou versão listado não foi encontrado. Confira a lista e tente de novo.",
  "skills.runtime.reason.install_wheel_missing":
    "Esta dependência não tem versão pronta para seu Python e computador. Peça ao autor uma versão compatível.",
  "skills.runtime.mirror": "Baixar o componente de runtime e o Python do espelho da Astral",
  "skills.runtime.advanced": "Avançado",
  "skills.compatibility.title": "Compatibilidade",
  "skills.compatibility.load": "Verificar compatibilidade",
  "skills.compatibility.unavailable": "Indisponível",
  "skills.compatibility.partial": "Parcialmente utilizável",
  "skills.compatibility.notice": "Aviso",
  "skills.compatibility.advisory":
    "Inferido do texto e nomes de arquivos, só como orientação. Não bloqueia a importação nem dá permissões.",
  "skills.compatibility.standard_field": "Campo descritivo padrão reconhecido: {field}.",
  "skills.compatibility.ignored_field":
    "O b4dRoBot não aplica a extensão {field}; o comportamento relacionado precisa de adaptação.",
  "skills.compatibility.allowed_tools":
    "allowed-tools não dá acesso. As permissões e aprovações do b4dRoBot continuam valendo.",
  "skills.compatibility.allowed_tools.values":
    "allowed-tools lista {tools}. Esses nomes não concedem nada; as permissões do b4dRoBot continuam valendo.",
  "skills.compatibility.tool_mapping":
    "{tool} pode corresponder ao {replacement} do b4dRoBot; confira argumentos e comportamento.",
  "skills.compatibility.cli":
    "Detectada dependência da CLI {tool}. O b4dRoBot não tem esse comando; adapte a habilidade.",
  "skills.compatibility.slash_command":
    "Detectado um /comando. O b4dRoBot não tem esse mecanismo; adapte a habilidade.",
  "skills.compatibility.subagent":
    "Detectado Task ou subagentes; eles não chamam subtarefas do b4dRoBot diretamente.",
  "skills.compatibility.claude_environment":
    "Detectada dependência de variáveis CLAUDE. O b4dRoBot não as fornece.",
  "skills.compatibility.claude_path":
    "Detectada dependência da pasta .claude. O b4dRoBot não a usa como pasta da habilidade.",
  "skills.compatibility.interpreter":
    "Os scripts podem exigir o interpretador {runtime}. A disponibilidade não foi verificada.",
  "skills.compatibility.shell_windows":
    "Há scripts shell sem alternativa PowerShell. O Windows pode exigir Bash ou adaptação.",
  "skills.compatibility.files_unavailable":
    "Não foi possível ler a lista de arquivos; a análise de scripts e plataforma pode estar incompleta.",
  "skills.memoryTitle": "Memória",
  "skills.teach": "Ensinar uma vez",
  "skills.import": "Importar arquivo",
  "skills.importFolder": "Importar pasta",
  "skills.note": "Cite na conversa e ela é usada; desativadas ficam fora do prompt de {bot}.",
  "skills.alsoEnabled": "Também ativei as habilidades das quais depende: {names}",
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
  "skills.preview.cli.refresh": "Verificar de novo",
  "skills.preview.cli.copied": "Copiado",
  "skills.preview.close": "Concluído",
  "skills.proposal.decline": "Não, obrigado",
  "skills.message.paramSeparator": ",",
  "workflows.badge": "Fluxo",
  "workflows.run": "Corrida",
  "workflows.ownerChoose": "Escolha um membro",
  "workflows.input.folder": "Pasta",
  "workflows.input.required": "Obrigatório",
  "workflows.editor.edit": "Editar",
  "workflows.editor.name": "Nome",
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
};

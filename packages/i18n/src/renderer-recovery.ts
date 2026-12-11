// Leave these strings available even when the main renderer bundle cannot load.
export const rendererRecoveryText = {
  zh: {
    title: "主窗口无法显示",
    detail: "可以重新加载窗口。后台任务会继续运行。",
    reload: "重新加载窗口",
  },
  pt: {
    title: "Não foi possível exibir a janela principal",
    detail: "Você pode recarregar a janela. As tarefas em segundo plano continuam rodando.",
    reload: "Recarregar janela",
  },
  en: {
    title: "The main window couldn't load",
    detail: "You can reload the window. Background tasks will keep running.",
    reload: "Reload Window",
  },
} as const;

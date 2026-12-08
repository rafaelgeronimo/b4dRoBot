#!/bin/sh
# deb 与 rpm 的 %post 共用；只用 POSIX sh。安装时不替任何人启用用户单元，只打印该怎么用。

cat <<'MESSAGE'
b4dRoBot Runner 已安装到 /opt/b4drobot-runner （/usr/bin/b4drobot）。
b4dRoBot Runner installed to /opt/b4drobot-runner (/usr/bin/b4drobot).

启用执行端（systemd 用户单元，没有替你启用）/ enable the per-user service:
  systemctl --user daemon-reload
  systemctl --user enable --now b4drobot-runner.service
状态 / status:
  systemctl --user status b4drobot-runner.service
  b4drobot runner status
配对（先停单元，配对完再起）/ pair (stop the unit first, then start it again):
  systemctl --user stop b4drobot-runner.service
  b4drobot runner pair
  systemctl --user start b4drobot-runner.service

没有 Secret Service 的机器（无桌面会话 / 无 keyring）需要口令。写进
~/.config/b4drobot-runner/env （权限 0600），单元通过 EnvironmentFile 读它：
  mkdir -p ~/.config/b4drobot-runner && chmod 700 ~/.config/b4drobot-runner
  echo 'B4DROBOT_RUNNER_PASSPHRASE=<口令>' > ~/.config/b4drobot-runner/env
  chmod 600 ~/.config/b4drobot-runner/env
不要写进单元文件的 Environment=：那是明文，本机任何用户都能读到。

Headless machines without a Secret Service need the passphrase in
~/.config/b4drobot-runner/env (mode 0600), never in the unit file's Environment=.
MESSAGE

# Only the live probe as the service user can tell whether the installed policy permits isolation.
restrict=/proc/sys/kernel/apparmor_restrict_unprivileged_userns
if [ -r "$restrict" ] && [ "$(cat "$restrict")" = "1" ]; then
  cat <<'MESSAGE'

本机启用了 AppArmor 的非特权用户命名空间限制。启动执行端后，
运行 b4drobot runner status 查看实际隔离探测的结果和失败时的处理方法。

AppArmor restricts unprivileged user namespaces on this host. After starting the
runner, run b4drobot runner status for the live isolation result and any remedy.
MESSAGE
fi

exit 0

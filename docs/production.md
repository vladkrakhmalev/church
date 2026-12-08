# Выпуск на arhchurch.ru

Основной сайт обслуживает Nginx из `/var/www/arhchurch.ru/dist`. GitHub Actions
публикует сайт при обновлении `main`. Ручной выпуск доступен в Actions из `main`.

```text
main → сборка → копирование ресурсов → замена index.html → проверка HTTPS
```

Workflow сравнивает HTML по публичному адресу со сборкой. Он оставляет старые
ресурсы для страниц, которые посетители уже открыли. Для отката отмените коммит
через `git revert` и дождитесь нового выпуска из `main`.

## Доступ к серверу

Окружение GitHub `production` разрешает выпуск из `main`. Оно хранит приватный
ключ `PRODUCTION_SSH_KEY`. Переменная `PRODUCTION_SSH_KNOWN_HOSTS` содержит
публичный ключ SSH-сервера в формате `known_hosts` для `arhchurch.ru`.

Публичный ключ пользователя `arhchurch-deploy` укажите в `authorized_keys`
с таким ограничением. Пользователю нужна запись в `dist` и его подкаталоги.

```text
restrict,command="/usr/bin/rrsync -wo -no-del -munge /var/www/arhchurch.ru/dist" ssh-ed25519 <публичный ключ>
```

Проверяйте результат задачи `publish` в Actions. После выпуска откройте
`https://arhchurch.ru/` и убедитесь, что браузер загрузил ресурсы страницы.

## Страница объявлений и редактор

Слайды доступны по `/events/`, редактор — по `/events/admin/`.
Чтобы включить публикацию из редактора, запустите API на сервере с Node.js 20 или новее.
API слушает loopback и сохраняет объявления в JSON-файл за пределами `dist`.
Пока файл не создан, выдаются объявления из репозитория.

В HTTPS-блоке сайта добавьте маршруты и проксирование:

```nginx
location = /events {
    return 308 /events/;
}

location ^~ /events/ {
    try_files /index.html =404;
}

location = /api/announcements {
    client_max_body_size 64k;
    proxy_pass http://127.0.0.1:3075;
}
```

Проверьте конфигурацию через `nginx -t` перед перезагрузкой.
Если API временно недоступен, открытые слайды сохраняют последние загруженные объявления.

Соберите API командой `pnpm build:announcements`. Разместите
`build/announcements/` и `package.json` вне публичного каталога, например в
`/opt/arhchurch`, сохранив структуру каталогов. На сервере API не требуется
установка npm-зависимостей. Пример `/etc/systemd/system/arhchurch-announcements.service`:

```ini
[Unit]
Description=Arhchurch announcements API
After=network.target

[Service]
DynamicUser=yes
StateDirectory=arhchurch-announcements
Environment=ANNOUNCEMENTS_FILE=/var/lib/arhchurch-announcements/content.json
EnvironmentFile=/etc/arhchurch-announcements.env
ExecStart=/usr/bin/node /opt/arhchurch/build/announcements/server/index.js
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

В `/etc/arhchurch-announcements.env` с правами `0600` задайте
`ANNOUNCEMENTS_ADMIN_KEY` со случайным ключом из `openssl rand -hex 24`.
Используйте этот ключ для входа в редактор. Проверьте путь к Node и запустите
сервис через `systemctl enable --now arhchurch-announcements` после
`systemctl daemon-reload`. Действующий workflow выкладывает только фронтенд.
Обновляйте файлы API при выпуске изменений сервиса и перезапускайте его.
Файл из `StateDirectory` включите в резервное копирование.

### Локальный запуск

Из корня репозитория после установки зависимостей:

```sh
export ANNOUNCEMENTS_FILE="$(mktemp -d)/content.json"
export ANNOUNCEMENTS_ADMIN_KEY="$(openssl rand -hex 24)"
printf '%s\n' "$ANNOUNCEMENTS_ADMIN_KEY"
pnpm build:announcements
pnpm start:announcements
```

В другом терминале запустите `pnpm dev` и откройте `/events/admin/` на
локальном адресе Vite. Слайды подхватывают изменения в течение 30 секунд.

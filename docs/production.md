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

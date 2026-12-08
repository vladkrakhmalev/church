# Превью в Vercel

Репозиторий подключён через Vercel GitHub Integration к проекту
[`church-pr-previews`](https://vercel.com/vlads-projects-5fde7784/church-pr-previews).
Схема повторяет `chudyese`, но без постоянного стенда `dev`.

- Push в рабочую ветку создаёт превью; последующие push обновляют ссылку ветки.
  Vercel показывает ссылку и статус деплоя в связанном pull request.
- `dev`, `master` и `main` исключены. Merge в `main` не запускает Vercel.
- Как и в `chudyese`, рабочая ветка может собраться до открытия PR.
  Создание и закрытие PR не управляют сроком хранения деплоев:
  старые превью удаляются согласно настройкам хранения Vercel.
- Токен Vercel в GitHub Actions не нужен. Основной сайт из `main` публикует
  отдельный workflow. [Выпуск на Nginx](production.md).

`vercel.json` задаёт Vite, установку через `pnpm install --frozen-lockfile`,
сборку `pnpm build` и каталог `dist`. Версия pnpm закреплена в `package.json`;
в настройках Vercel выбран Node.js 24, как в `chudyese`.
Главная использует HashRouter. Vercel направляет `/events/` и вложенные
маршруты на общий `index.html`. Маршруты внутри раздела обрабатывает React.
Заголовок `X-Robots-Tag: noindex, nofollow` запрещает индексацию превью.

## Настройки проекта

| Настройка                                         | Значение                               |
| ------------------------------------------------- | -------------------------------------- |
| Git repository                                    | `vladkrakhmalev/church`                |
| Root Directory                                    | корень репозитория                     |
| Project ID                                        | `prj_sl1fpHYB84ZuyIQoXevNnvMvBH8o`     |
| Team ID                                           | `team_LO7E0mS5SXwA73bt7HhLjhKt`        |
| Automatically expose System Environment Variables | включено                               |
| Node.js                                           | `24.x`                                 |
| Vercel Authentication                             | выключено (`ssoProtection: null`)      |
| Password Protection                               | выключено (`passwordProtection: null`) |

В проекте также задан Ignored Build Step, идентичный `ignoreCommand` из
`vercel.json`. Он защищает от сборки основных веток даже до слияния конфигурации
в `main` и для старых веток, в которых ещё нет `vercel.json`:

```sh
case "$VERCEL_GIT_COMMIT_REF" in
  ""|dev|master|main) exit 0 ;;
  *) exit 1 ;;
esac
```

У Vercel код `0` пропускает сборку, а `1` разрешает её.
Не заменять этот фильтр режимом «Only build previews for pull requests»:
он отличается от схемы `chudyese` и может потребовать нового push после открытия PR.

Все превью этого проекта общедоступны без авторизации. Vercel Authentication
и Password Protection выключены на уровне проекта, для существующих и новых
деплоев. Basic Auth и auth-прокси в приложении отсутствуют. Настройки авторизации
и секреты из `chudyese` сюда не переносятся.

## Проверка

1. Открыть PR из рабочей ветки в `main` и дождаться проверки Vercel.
2. Открыть Preview URL из PR без cookies и без входа в Vercel: страница и ресурсы
   должны возвращать HTTP 200 без редиректа на вход и без запроса Basic Auth.
3. Добавить коммит в эту же ветку: Vercel должен собрать новый commit SHA.
4. Убедиться, что `dev`, `master`, `main` остаются запрещены и в `vercel.json`,
   и в Ignored Build Step проекта.

Справка: [Git configuration](https://vercel.com/docs/project-configuration/git-configuration).

## Редактор объявлений

Слайды открываются по `/events/`, редактор — по `/events/admin/`.
Функция `/api/announcements` использует стартовые объявления, пока
хранилище не подключено.

Чтобы включить публикацию в превью, подключите к проекту отдельное приватное
Vercel Blob в окружении Preview. В окружении должна появиться переменная
`BLOB_STORE_ID` для OIDC или `BLOB_READ_WRITE_TOKEN`. Добавьте
`ANNOUNCEMENTS_ADMIN_KEY` со случайным ключом (например, из
`openssl rand -hex 24`) в Preview и пересоберите ветку.
Подключённые к одному Blob превью используют общий набор объявлений.
Боевой сайт хранит свою копию на сервере, см. [выпуск на Nginx](production.md).

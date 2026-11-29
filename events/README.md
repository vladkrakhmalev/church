# Презентация `/events`

Cloudflare Worker перенаправляет `/events` на `/events/` на `https://arhchurch.ru`. Браузер запоминает данные Basic Auth в пределах этого раздела. Worker проверяет доступ к странице, объявлениям и ресурсам. Публичный сайт собирается отдельно и публикуется через GitHub Pages.

## Первый деплой

Понадобятся Node.js 22.12+, доступ к Cloudflare Workers и проксируемая DNS-запись `arhchurch.ru` в зоне Cloudflare. Войдите в Wrangler через `pnpm dlx wrangler@4.169.0 login` или используйте API-токен Cloudflare с правами на Worker и маршрут.

Подготовьте локальный файл `events/.dev.vars.json`. Задайте `EVENTS_USERNAME` без двоеточия, `EVENTS_PASSWORD` и `EVENTS_CONTENT`. Значение `EVENTS_CONTENT` — строка с JSON объявлений. Этот файл исключён из Git. Для первого деплоя из корня репозитория выполните команды ниже.

```sh
pnpm install --frozen-lockfile
pnpm build:events
pnpm dlx wrangler@4.169.0 deploy -c events/wrangler.toml \
  --secrets-file events/.dev.vars.json
```

Для следующих деплоев кода достаточно сборки и `deploy` с тем же файлом конфигурации Wrangler. Привязанные к Worker секреты сохраняются.

## Обновление объявлений

Сохраните JSON по следующей схеме в `events/content.local.json`. Указывайте даты в формате `ГГГГ-ММ-ДД` в порядке показа.

```json
{
  "period": "Месяц и год",
  "groups": {
    "places": [{ "name": "Название группы", "when": "Четверг · 19:00–21:00" }]
  },
  "dates": [
    {
      "date": "2027-01-10",
      "items": [
        "Название события",
        { "title": "Другое событие", "details": "15:00 · Место проведения" }
      ]
    }
  ],
  "venueNote": "Остальные события — в здании церкви."
}
```

Поле `period` отображается на слайде событий. Поле `venueNote` можно опустить. Если у всех групп одно расписание, можно указать `groups.schedule` и передать в `groups.places` список названий.

Чтобы обновить объявления на работающем маршруте, загрузите JSON в секрет Worker.

```sh
pnpm dlx wrangler@4.169.0 secret put EVENTS_CONTENT -c events/wrangler.toml \
  < events/content.local.json
```

Если изменится адрес Telegram, обновите QR-код в `events/telegram-qr.png`.

## Показ и скачивание

Слайды меняются каждые 15 секунд. Таймер виден на всех слайдах в воскресенье с 10:00 до 11:00 по Архангельску. Он показывает оставшееся до начала богослужения время в минутах и секундах.

После авторизации скачайте файл по адресу `https://arhchurch.ru/events/download`. Для локальной сборки используйте `events/content.local.json` и выполните команды из корня репозитория.

```sh
pnpm build:events
pnpm export:events
```

Откройте `events/arhchurch-events.local.html` в браузере. Файл содержит стили, скрипт, шрифты, QR-код и объявления и работает без сети. Храните его вместе с внутренними материалами церкви.

## Локальная проверка

Создайте `events/.dev.vars` в формате dotenv с тестовыми `EVENTS_USERNAME` и `EVENTS_PASSWORD` и содержимым `EVENTS_CONTENT` в виде однострочного JSON в одинарных кавычках. После сборки запустите Wrangler и откройте `http://localhost:8787/events`.

```sh
pnpm build:events
pnpm dlx wrangler@4.169.0 dev -c events/wrangler.toml
```

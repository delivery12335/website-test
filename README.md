# SYNTRA — AI Workforce

<p align="center">
  <a href="https://getsyntra.site">
    <img src="./public/og.png" alt="SYNTRA — цифровые AI-сотрудники для бизнеса" width="100%">
  </a>
</p>

<p align="center">
  <strong>Проектирование и внедрение цифровых сотрудников для продаж, поддержки, рекрутинга и бизнес-операций.</strong>
</p>

<p align="center">
  <a href="https://getsyntra.site"><strong>Открыть сайт</strong></a>
  ·
  <a href="https://getsyntra.site/#roles">AI-сотрудники</a>
  ·
  <a href="https://getsyntra.site/#pricing">Тарифы</a>
</p>

<p align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=081018">
  <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-Edge-F38020?style=flat-square&logo=cloudflare&logoColor=white">
  <img alt="Status" src="https://img.shields.io/badge/status-production-55E6A5?style=flat-square">
</p>

## О проекте

SYNTRA — production-ready сайт студии цифровых AI-сотрудников. Он не только
презентует услугу, но и закрывает полный путь заявки: от интерактивного демо и
выбора тарифа до сохранения лида, уведомления владельца и работы с заявкой в
закрытой CRM.

### Возможности

- премиальный адаптивный лендинг с анимациями и мобильной компоновкой;
- направления AI Sales, AI Care, AI Talent, AI Assistant и AI Consultant;
- тарифы **Launch / Scale / Enterprise**;
- интерактивное демо сценария AI-сотрудника;
- форма заявки с выбором роли и удобного времени связи;
- сохранение лидов в Cloudflare D1 до отправки уведомлений;
- фирменные email-уведомления через Resend;
- опциональные уведомления через Telegram;
- закрытая owner-only CRM и анонимная аналитика;
- SEO-метаданные, Open Graph, sitemap и robots.txt;
- политика конфиденциальности и условия использования.

## Архитектура

| Слой | Технологии |
|---|---|
| Интерфейс | React 19, Next.js 16, TypeScript |
| Сборка | Vinext, Vite |
| API | Next Route Handlers |
| Данные | Cloudflare D1, Drizzle ORM |
| Уведомления | Resend, Telegram Bot API |
| Размещение | Cloudflare edge infrastructure |

```text
app/            страницы, компоненты и API
db/             схема базы данных
drizzle/        миграции D1
public/         изображения, шрифты и favicon
docs/           рабочие шаблоны и процесс оказания услуги
tests/          проверки production-сборки
worker/         edge entry point
```

## Локальный запуск

Требуется Node.js `>=22.13.0`.

```bash
git clone https://github.com/delivery12335/website-test.git
cd website-test
npm install
copy .env.example .env.local
npm run dev
```

Production-проверка:

```bash
npm test
```

После изменения `db/schema.ts`:

```bash
npm run db:generate
```

## Переменные окружения

Реальные ключи не должны попадать в Git. Для локального запуска скопируйте
`.env.example` в `.env.local`.

| Переменная | Назначение |
|---|---|
| `RESEND_API_KEY` | отправка email через Resend |
| `LEADS_EMAIL` | адрес владельца для новых заявок |
| `LEADS_FROM` | подтверждённый адрес отправителя |
| `TELEGRAM_BOT_TOKEN` | токен Telegram-бота, опционально |
| `TELEGRAM_CHAT_ID` | чат для уведомлений, опционально |

Если внешний сервис уведомлений временно недоступен, заявка всё равно
сохраняется в CRM.

## Управление заявками

Закрытая панель `/insights` доступна только владельцу. В ней можно:

- видеть новые заявки и источник интереса;
- менять этап сделки;
- сохранять заметки по клиенту;
- контролировать конверсию формы, демо и тарифов.

Операционный процесс, бриф, шаблон коммерческого предложения и документы для
работы с клиентом находятся в каталоге [`docs`](./docs).

## Безопасность

- секреты исключены из репозитория;
- форма проверяет источник запроса и ограничивает размер данных;
- honeypot отсекает простые автоматические отправки;
- закрытые страницы запрещены к индексации;
- авторизация выполняется внешним провайдером без хранения пароля на сайте.

---

<p align="center">
  Создано и поддерживается <a href="https://github.com/delivery12335">Constantinov Maxim</a><br>
  <a href="https://getsyntra.site">getsyntra.site</a>
</p>

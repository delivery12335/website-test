import { AiDemo } from "./AiDemo";
import { Analytics } from "./Analytics";
import { ArrowIcon } from "./ArrowIcon";
import { LeadForm } from "./LeadForm";
import { RoleAction } from "./RoleAction";

const roles = [
  {
    id: "01",
    name: "AI Sales",
    title: "Менеджер по продажам",
    copy: "Отвечает за секунды, квалифицирует лиды, ведёт диалог и назначает встречи без пауз и потерянных заявок.",
    metric: "+38%",
    label: "к конверсии",
    formRole: "Продажи",
  },
  {
    id: "02",
    name: "AI Care",
    title: "Поддержка клиентов",
    copy: "Решает типовые вопросы 24/7, знает вашу базу знаний и передаёт сложные кейсы живому специалисту.",
    metric: "−64%",
    label: "нагрузки",
    formRole: "Поддержка клиентов",
  },
  {
    id: "03",
    name: "AI Talent",
    title: "Рекрутер",
    copy: "Ищет кандидатов, проводит первичный скрининг и формирует шорт-лист с объективной оценкой.",
    metric: "×4",
    label: "быстрее найм",
    formRole: "Рекрутинг",
  },
  {
    id: "04",
    name: "AI Office",
    title: "Бизнес-ассистент",
    copy: "Готовит сводки, контролирует задачи, работает с документами и превращает встречи в понятный план.",
    metric: "20+",
    label: "часов в месяц",
    formRole: "Бизнес-ассистент",
  },
  {
    id: "05",
    name: "AI Expert",
    title: "Консультант",
    copy: "Разбирается в вашем продукте, подбирает решение под запрос и сопровождает клиента до следующего шага.",
    metric: "24/7",
    label: "на линии",
    formRole: "AI-консультант",
  },
];

const plans = [
  {
    name: "Start",
    price: "$500",
    note: "быстрый запуск одной функции",
    description:
      "Для малого бизнеса и проверки гипотезы на одном понятном процессе.",
    features: [
      "1 цифровой сотрудник",
      "1 канал: сайт или Telegram",
      "До 30 сценариев общения",
      "Загрузка базы знаний",
      "Базовая аналитика",
      "7 дней поддержки после запуска",
    ],
  },
  {
    name: "Scale",
    price: "$2,000",
    note: "полноценный AI-сотрудник",
    description:
      "Для компаний, которым нужен автономный участник команды с интеграциями.",
    features: [
      "1 продвинутый AI-сотрудник",
      "До 4 каналов коммуникации",
      "CRM + 3 бизнес-интеграции",
      "Сложные ветвящиеся сценарии",
      "Панель контроля и аналитика",
      "Обучение команды и 30 дней поддержки",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$7,000",
    note: "AI-отдел под ключ",
    description:
      "Для системной автоматизации нескольких ролей и критичных процессов.",
    features: [
      "До 5 цифровых сотрудников",
      "Омниканальная архитектура",
      "Интеграции без ограничений",
      "Персональная AI-модель знаний",
      "Ролевой доступ и аудит качества",
      "90 дней сопровождения и SLA",
    ],
  },
];

const extras = [
  ["Voice AI", "Голосовые звонки и обработка входящей линии", "от $900"],
  ["Knowledge OS", "Структурирование документов и единой базы знаний", "от $350"],
  ["AI Audit", "Поиск процессов с максимальным потенциалом автоматизации", "$300"],
  ["Care+", "Ежемесячное улучшение сценариев и контроль качества", "от $250/мес"],
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "SYNTRA AI Workforce",
    url: "https://getsyntra.site",
    description:
      "Проектирование и внедрение цифровых AI-сотрудников для продаж, поддержки, рекрутинга и бизнес-операций.",
    email: "constantinov.maxim@ceiti.md",
    areaServed: "Worldwide",
    serviceType: "AI automation consulting and implementation",
    offers: plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      priceCurrency: "USD",
      price: plan.price.replace(/[$,]/g, ""),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Analytics />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="SYNTRA — на главную">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
          </span>
          <span>SYNTRA</span>
        </a>
        <nav aria-label="Основная навигация">
          <a href="#roles">Сотрудники</a>
          <a href="#demo">Демо</a>
          <a href="#process">Как работаем</a>
          <a href="#pricing">Тарифы</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="header-cta" href="#contact" data-track="cta_click" data-track-label="header">
          Обсудить
          <ArrowIcon />
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">
              <span className="live-dot" />
              AI WORKFORCE / ONLINE 24·7
            </div>
            <h1>
              Сотрудник,
              <br />
              который <em>не ждёт.</em>
            </h1>
            <p className="hero-lead">
              Проектируем цифровых сотрудников, которые продают, поддерживают,
              нанимают и управляют рутиной — по стандартам вашей компании.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact" data-track="cta_click" data-track-label="hero">
                Создать AI-сотрудника <span>→</span>
              </a>
              <a className="text-link" href="#pricing" data-track="pricing_click" data-track-label="hero">
                Смотреть тарифы <span>↓</span>
              </a>
            </div>
            <div className="trust-line">
              <div className="avatar-stack" aria-hidden="true">
                <span>AI</span>
                <span>24</span>
                <span>∞</span>
              </div>
              <p>
                Первый рабочий прототип
                <strong>за 7–14 дней</strong>
              </p>
            </div>
          </div>

          <div className="hero-visual" aria-label="Цифровой сотрудник SYNTRA">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="ai-portrait">
              <div className="portrait-glow" />
              <div className="portrait-shell">
                <div className="face-line face-line-one" />
                <div className="face-line face-line-two" />
                <div className="face-line face-line-three" />
                <div className="eye" />
                <div className="neck-grid" />
              </div>
            </div>
            <div className="data-card data-card-top">
              <span className="data-label">STATUS</span>
              <strong><i className="status-dot" /> ACTIVE</strong>
              <small>ответ через 0.8 сек</small>
            </div>
            <div className="data-card data-card-bottom">
              <span className="data-label">TODAY / 12:48</span>
              <strong>247</strong>
              <small>задач выполнено</small>
              <div className="sparkline" aria-hidden="true">
                <i /><i /><i /><i /><i /><i /><i /><i />
              </div>
            </div>
            <div className="micro-label micro-one">MODEL / SY-04</div>
            <div className="micro-label micro-two">QUALITY / 98.6%</div>
          </div>

          <div className="hero-stats">
            <div>
              <strong>24/7</strong>
              <span>без выходных</span>
            </div>
            <div>
              <strong>0.8s</strong>
              <span>время ответа</span>
            </div>
            <div>
              <strong>до −70%</strong>
              <span>стоимость операций*</span>
            </div>
          </div>
          <div className="scroll-cue">
            <span />
            SCROLL TO DEPLOY
          </div>
        </section>

        <div className="signal-strip" aria-label="Возможности">
          <div className="signal-track">
            <span>ПРОДАЖИ</span><i>✦</i><span>ПОДДЕРЖКА</span><i>✦</i>
            <span>РЕКРУТИНГ</span><i>✦</i><span>ОПЕРАЦИИ</span><i>✦</i>
            <span>АНАЛИТИКА</span><i>✦</i><span>ПРОДАЖИ</span><i>✦</i>
            <span>ПОДДЕРЖКА</span><i>✦</i><span>РЕКРУТИНГ</span><i>✦</i>
          </div>
        </div>

        <section className="section roles-section" id="roles">
          <div className="section-heading" data-reveal>
            <div>
              <span className="section-index">01 / AI ROLES</span>
              <h2>
                Один интеллект.
                <br />
                <em>Любая роль.</em>
              </h2>
            </div>
            <p>
              Не чат-бот по шаблону, а полноценный цифровой коллега: понимает
              контекст, действует по регламентам и становится точнее с каждой
              рабочей неделей.
            </p>
          </div>

          <div className="roles-list">
            {roles.map((role) => (
              <article className="role-row" key={role.id} data-reveal>
                <span className="role-number">{role.id}</span>
                <div className="role-name">
                  <small>{role.name}</small>
                  <h3>{role.title}</h3>
                </div>
                <p>{role.copy}</p>
                <div className="role-metric">
                  <strong>{role.metric}</strong>
                  <span>{role.label}</span>
                </div>
                <RoleAction label={role.title} role={role.formRole} />
              </article>
            ))}
          </div>
        </section>

        <section className="section demo-section" id="demo">
          <div className="section-heading" data-reveal>
            <div>
              <span className="section-index">02 / INTERACTIVE DEMO</span>
              <h2>
                Посмотрите,
                <br />
                <em>как он думает.</em>
              </h2>
            </div>
            <p>
              Выберите бизнес-задачу и пройдите короткий сценарий. AI-сотрудник
              понимает намерение, следует правилам и переводит разговор в
              конкретное действие.
            </p>
          </div>
          <AiDemo />
        </section>

        <section className="section process-section" id="process">
          <div className="process-copy" data-reveal>
            <span className="section-index">03 / DEPLOYMENT</span>
            <h2>
              Встраиваемся
              <br />
              <em>в ваш бизнес.</em>
            </h2>
            <p>
              Изучаем процессы, язык бренда и критерии качества. Затем собираем
              AI-сотрудника внутри ваших привычных каналов — без перестройки
              всей компании.
            </p>
            <a className="button button-primary" href="#contact" data-track="cta_click" data-track-label="process">
              Получить план внедрения <span>→</span>
            </a>
          </div>

          <div className="deployment-console" data-reveal>
            <div className="console-head">
              <span>SYNTRA / DEPLOYMENT</span>
              <span className="console-live"><i /> LIVE</span>
            </div>
            <div className="console-body">
              {[
                ["01", "Диагностика", "Находим дорогую рутину и считаем эффект", "DONE"],
                ["02", "Архитектура", "Проектируем логику, роли и точки контроля", "DONE"],
                ["03", "Обучение", "Подключаем знания, тон и бизнес-правила", "ACTIVE"],
                ["04", "Интеграция", "Связываем CRM, мессенджеры и сервисы", "QUEUE"],
                ["05", "Запуск", "Тестируем, измеряем и передаём в работу", "QUEUE"],
              ].map(([number, title, copy, status]) => (
                <div className={`console-row status-${status.toLowerCase()}`} key={number}>
                  <span>{number}</span>
                  <div>
                    <strong>{title}</strong>
                    <small>{copy}</small>
                  </div>
                  <em>{status}</em>
                </div>
              ))}
            </div>
            <div className="console-foot">
              <span>PROGRESS</span>
              <div><i /></div>
              <strong>58%</strong>
            </div>
          </div>
        </section>

        <section className="impact-section">
          <div className="impact-intro" data-reveal>
            <span className="section-index light">04 / BUSINESS IMPACT</span>
            <p>Не «ещё один AI-инструмент».</p>
            <h2>Измеримый результат в P&amp;L.</h2>
          </div>
          <div className="impact-grid">
            <article data-reveal>
              <span>01</span>
              <strong>до ×3.2</strong>
              <h3>Больше пропускная способность</h3>
              <p>Один AI-сотрудник ведёт сотни диалогов параллельно.</p>
            </article>
            <article data-reveal>
              <span>02</span>
              <strong>до −70%</strong>
              <h3>Ниже стоимость операции</h3>
              <p>Команда занимается решениями, а не повторяющимися действиями.</p>
            </article>
            <article data-reveal>
              <span>03</span>
              <strong>100%</strong>
              <h3>Контролируемое качество</h3>
              <p>Все действия фиксируются, оцениваются и улучшаются.</p>
            </article>
          </div>
          <p className="impact-disclaimer">
            * Потенциальный эффект зависит от процесса, объёма обращений,
            качества данных и выбранной архитектуры. Прогноз рассчитываем после
            диагностики.
          </p>
        </section>

        <section className="section pricing-section" id="pricing">
          <div className="section-heading pricing-heading" data-reveal>
            <div>
              <span className="section-index">05 / PRICING</span>
              <h2>
                Инвестиция,
                <br />
                которая <em>работает.</em>
              </h2>
            </div>
            <p>
              Стоимость указана за проектирование и запуск. После диагностики
              вы получаете фиксированный объём, сроки и прогноз окупаемости.
            </p>
          </div>

          <div className="pricing-grid">
            {plans.map((plan) => (
              <article
                className={`price-card ${plan.popular ? "featured" : ""}`}
                key={plan.name}
                data-reveal
              >
                {plan.popular && <span className="popular-badge">ОПТИМАЛЬНЫЙ ВЫБОР</span>}
                <div className="price-head">
                  <span>{plan.name}</span>
                  <small>{plan.note}</small>
                </div>
                <div className="price">
                  <strong>{plan.price}</strong>
                  <span>за запуск</span>
                </div>
                <p>{plan.description}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}><span>✓</span>{feature}</li>
                  ))}
                </ul>
                <a
                  className={`button ${plan.popular ? "button-light" : "button-outline"}`}
                  href="#contact"
                  data-track="pricing_click"
                  data-track-label={plan.name}
                >
                  Выбрать {plan.name} <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
          <p className="pricing-note">
            Нужна нестандартная архитектура? <a href="#contact">Рассчитаем индивидуально →</a>
          </p>
        </section>

        <section className="section extras-section">
          <div className="extras-title" data-reveal>
            <span className="section-index">06 / EXTENSIONS</span>
            <h2>Усилить систему.</h2>
          </div>
          <div className="extras-list">
            {extras.map(([title, copy, price], index) => (
              <article key={title} data-reveal>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <strong>{price}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="section proof-section">
          <div className="proof-panel" data-reveal>
            <div className="proof-quote">
              <span className="quote-mark">“</span>
              <blockquote>
                Ваш AI-сотрудник не заменяет сильную команду. Он освобождает её
                от работы, которую давно пора было автоматизировать.
              </blockquote>
            </div>
            <div className="proof-side">
              <span>НАШ ПРИНЦИП</span>
              <p>
                Сначала бизнес-результат. Затем технология. Никогда наоборот.
              </p>
              <div className="proof-signature">SYNTRA / 2026</div>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="faq-title" data-reveal>
            <span className="section-index">07 / FAQ</span>
            <h2>До первого диалога.</h2>
          </div>
          <div className="faq-list" data-reveal>
            {[
              ["Это просто чат-бот?", "Нет. Чат — только интерфейс. Внутри — логика принятия решений, база знаний, интеграции и контроль качества. AI-сотрудник может не только отвечать, но и выполнять действия в ваших системах."],
              ["Насколько безопасны данные?", "Доступы проектируются по принципу минимальных прав. Мы разделяем контуры, логируем действия и можем развернуть решение в изолированной инфраструктуре компании."],
              ["Что потребуется от нашей команды?", "Владелец процесса, 2–3 интервью и доступ к материалам: регламентам, базе знаний, примерам диалогов. Основную работу по структуре, настройке и тестированию берём на себя."],
              ["Можно начать с малого?", "Да. Тариф Start создан именно для проверки одной гипотезы — например, квалификации лидов или ответов на типовые вопросы — без большого внедрения."],
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<span>+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-cta" id="contact">
          <div className="final-grid" aria-hidden="true" />
          <div className="final-orb" aria-hidden="true"><i /><i /><i /></div>
          <div className="final-content" data-reveal>
            <span className="eyebrow"><span className="live-dot" /> READY TO DEPLOY</span>
            <h2>
              Нанять первого
              <br />
              <em>AI-сотрудника.</em>
            </h2>
            <p>
              За 30 минут разберём процесс, оценим потенциал автоматизации и
              предложим конфигурацию без лишней сложности.
            </p>
          </div>
          <div className="final-form" data-reveal>
            <LeadForm />
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true"><i /><i /></span>
          <span>SYNTRA</span>
        </a>
        <p>Цифровые сотрудники для компаний, которые растут быстрее рынка.</p>
        <div>
          <a href="#roles">Сотрудники</a>
          <a href="#pricing">Тарифы</a>
          <a href="#faq">FAQ</a>
          <a href="/privacy">Конфиденциальность</a>
          <a href="/terms">Условия</a>
        </div>
        <span>© 2026 SYNTRA AI WORKFORCE</span>
      </footer>

    </>
  );
}

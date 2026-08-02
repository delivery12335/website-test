import type { Metadata } from "next";
import { sql } from "drizzle-orm";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getDb } from "@/db";
import { getOwnerUser, isOwnerEmail, ownerSignOutPath } from "../owner-auth";
import { LeadPipeline, type PipelineLead } from "./LeadPipeline";
import "./insights.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SYNTRA Control",
  robots: { index: false, follow: false },
};

type CountRow = { event: string; total: number };
type DayRow = { day: string; total: number };

export default async function InsightsPage() {
  const user = await getOwnerUser();
  if (!user) redirect("/login?admin=1&return_to=%2Finsights");
  if (!isOwnerEmail(user.email)) notFound();

  const db = getDb();
  const [counts, days, unique, leadRows] = await Promise.all([
    db.all<CountRow>(sql`
      SELECT event, COUNT(*) AS total
      FROM analytics_events
      WHERE created_at >= datetime('now', '-30 days')
      GROUP BY event
    `),
    db.all<DayRow>(sql`
      SELECT date(created_at) AS day, COUNT(*) AS total
      FROM analytics_events
      WHERE event = 'page_view' AND created_at >= datetime('now', '-6 days')
      GROUP BY date(created_at)
      ORDER BY day ASC
    `),
    db.all<{ total: number }>(sql`
      SELECT COUNT(DISTINCT session_id) AS total
      FROM analytics_events
      WHERE created_at >= datetime('now', '-30 days')
    `),
    db.all<PipelineLead>(sql`
      SELECT
        id,
        name,
        contact,
        role,
        preferred_time AS preferredTime,
        status,
        notes,
        email_delivered AS emailDelivered,
        telegram_delivered AS telegramDelivered,
        created_at AS createdAt
      FROM leads
      ORDER BY created_at DESC
      LIMIT 100
    `),
  ]);

  const count = (event: string) =>
    Number(counts.find((row) => row.event === event)?.total ?? 0);
  const max = Math.max(1, ...days.map((day) => Number(day.total)));
  const pageViews = count("page_view");
  const leadsTotal = leadRows.length;
  const conversion = pageViews
    ? ((leadsTotal / pageViews) * 100).toFixed(1)
    : "0.0";

  return (
    <main className="insights">
      <header className="insights-header">
        <Link className="insights-brand" href="/">
          SYNTRA / CONTROL
        </Link>
        <div>
          <span>{user.displayName}</span>
          <a href={ownerSignOutPath("/")}>Выйти</a>
        </div>
      </header>

      <section className="insights-hero">
        <span>
          <i /> SECURE WORKSPACE · LIVE
        </span>
        <h1>
          Управляйте <em>сигналами роста.</em>
        </h1>
        <p>
          Заявки, статусы сделок и анонимная продуктовая аналитика — в одной
          закрытой панели владельца SYNTRA.
        </p>
      </section>

      <section className="insights-metrics">
        <article>
          <small>ПРОСМОТРЫ</small>
          <strong>{pageViews}</strong>
          <span>за 30 дней</span>
        </article>
        <article>
          <small>УНИКАЛЬНЫЕ СЕССИИ</small>
          <strong>{Number(unique[0]?.total ?? 0)}</strong>
          <span>анонимно</span>
        </article>
        <article>
          <small>ЗАЯВКИ В CRM</small>
          <strong>{leadsTotal}</strong>
          <span>сохранены надёжно</span>
        </article>
        <article>
          <small>КОНВЕРСИЯ</small>
          <strong>{conversion}%</strong>
          <span>просмотр → заявка</span>
        </article>
      </section>

      <section className="pipeline-section">
        <div className="section-heading">
          <small>LEAD OPERATIONS / LAST 100</small>
          <h2>Воронка заявок.</h2>
          <p>
            Меняйте этап после каждого контакта и фиксируйте следующий шаг в
            заметке.
          </p>
        </div>
        <LeadPipeline initialLeads={leadRows} />
      </section>

      <section className="insights-panels">
        <article className="insights-chart">
          <div>
            <small>PAGE VIEWS / 7 DAYS</small>
            <span>Динамика визитов</span>
          </div>
          <div className="bars" aria-label="Просмотры за последние 7 дней">
            {days.length ? (
              days.map((day) => (
                <div key={day.day}>
                  <strong>{day.total}</strong>
                  <i
                    style={{
                      height: `${Math.max(8, (Number(day.total) / max) * 100)}%`,
                    }}
                  />
                  <span>{day.day.slice(5)}</span>
                </div>
              ))
            ) : (
              <p>Данные появятся после первых публичных визитов.</p>
            )}
          </div>
        </article>
        <article className="insights-funnel">
          <div>
            <small>FUNNEL / 30 DAYS</small>
            <span>Вовлечённость</span>
          </div>
          {[
            ["Клики по CTA", count("cta_click")],
            ["Интерес к тарифам", count("pricing_click")],
            ["Запуски демо", count("demo_start")],
            ["Демо завершено", count("demo_complete")],
          ].map(([label, total]) => (
            <div className="funnel-row" key={label}>
              <span>{label}</span>
              <strong>{total}</strong>
            </div>
          ))}
        </article>
      </section>
    </main>
  );
}

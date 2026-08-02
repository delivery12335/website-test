import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowIcon } from "../ArrowIcon";
import { getOwnerUser, ownerSignInPath } from "../owner-auth";
import "./login.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Вход — SYNTRA",
  description: "Защищённый вход в панель SYNTRA.",
  robots: { index: false, follow: false },
};

function safeReturnTo(value?: string) {
  return value === "/insights" ? value : "/insights";
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ admin?: string; return_to?: string }>;
}) {
  const params = await searchParams;
  const isAdminEntry =
    params.admin === "1" || params.return_to === "/insights";
  if (!isAdminEntry) redirect("/");

  const returnTo = safeReturnTo(params.return_to);
  const user = await getOwnerUser();
  if (user) redirect(returnTo);

  return (
    <main className="login-page">
      <div className="login-grid" aria-hidden="true" />
      <div className="login-orbit login-orbit-one" aria-hidden="true" />
      <div className="login-orbit login-orbit-two" aria-hidden="true" />

      <header className="login-header">
        <Link className="login-brand" href="/">
          <span className="login-mark" aria-hidden="true"><i /><i /></span>
          SYNTRA
        </Link>
        <Link className="login-back" href="/">← На главную</Link>
      </header>

      <section className="login-content">
        <div className="login-copy">
          <span className="login-status"><i /> SECURE WORKSPACE</span>
          <h1>
            Управляйте
            <br />
            <em>сигналами роста.</em>
          </h1>
          <p>
            Закрытая панель SYNTRA показывает интерес к тарифам, работу демо и
            конверсию заявок — без рекламных cookies и лишних данных.
          </p>
          <div className="login-points">
            <span>01 <strong>Анонимная аналитика</strong></span>
            <span>02 <strong>Доступ только владельцу</strong></span>
            <span>03 <strong>Защищённая сессия</strong></span>
          </div>
        </div>

        <div className="login-card">
          <div className="login-card-head">
            <span>SYNTRA / ACCESS</span>
            <i>OWNER ONLY</i>
          </div>
          <div className="login-card-body">
            <div className="login-symbol" aria-hidden="true">
              <span><i /><i /></span>
            </div>
            <small>ПАНЕЛЬ УПРАВЛЕНИЯ</small>
            <h2>Войти в SYNTRA</h2>
            <p>
              Подтвердите личность через защищённый аккаунт. SYNTRA не получает
              и не хранит ваш пароль.
            </p>
            <a
              className="login-button"
              href={ownerSignInPath(returnTo)}
            >
              Продолжить безопасный вход
              <ArrowIcon />
            </a>
            <div className="login-security">
              <span aria-hidden="true">◇</span>
              <p><strong>Данные защищены</strong>Авторизация выполняется на стороне провайдера.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="login-footer">
        <span>© 2026 SYNTRA AI WORKFORCE</span>
        <span>ENCRYPTED CONNECTION / TLS</span>
      </footer>
    </main>
  );
}

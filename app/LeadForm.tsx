"use client";

import { FormEvent, useState } from "react";

export function LeadForm() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          contact: formData.get("contact"),
          role: formData.get("role"),
          preferredTime: formData.get("preferredTime"),
          website: formData.get("website"),
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !result?.ok) {
        throw new Error(
          result?.error ??
            "Не удалось сохранить заявку. Проверьте соединение и попробуйте ещё раз.",
        );
      }

      form.reset();
      window.dispatchEvent(
        new CustomEvent("syntra:analytics", {
          detail: { event: "lead_success", label: "contact_form" },
        }),
      );
      setStatus("success");
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Не удалось сохранить заявку. Попробуйте ещё раз.",
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <span aria-hidden="true">✓</span>
        <small>ЗАЯВКА СОХРАНЕНА</small>
        <h3>Начинаем знакомство.</h3>
        <p>
          Контакты уже в закрытой панели SYNTRA. Мы свяжемся с вами в выбранное
          время или в течение рабочего дня и подготовимся к первой диагностике.
        </p>
        <button type="button" onClick={() => setStatus("idle")}>
          Отправить ещё одну заявку
        </button>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={submit}>
      <div className="form-intro">
        <span>FREE DIAGNOSTIC / 30 MIN</span>
        <strong>Получите план AI-внедрения</strong>
      </div>
      <label>
        <span>Ваше имя</span>
        <input required name="name" autoComplete="name" placeholder="Александр" />
      </label>
      <label>
        <span>Телефон, email или Telegram</span>
        <input
          required
          name="contact"
          autoComplete="tel"
          placeholder="+373 / email / @username"
        />
      </label>
      <label>
        <span>Направление</span>
        <select name="role" defaultValue="" required>
          <option value="" disabled>
            Что автоматизировать?
          </option>
          <option>Продажи</option>
          <option>Поддержка клиентов</option>
          <option>Рекрутинг</option>
          <option>Бизнес-ассистент</option>
          <option>AI-консультант</option>
          <option>Работа с документами</option>
          <option>Другое</option>
        </select>
      </label>
      <label>
        <span>Когда удобно созвониться?</span>
        <select name="preferredTime" defaultValue="">
          <option value="">В течение рабочего дня</option>
          <option>Сегодня после 18:00</option>
          <option>Завтра, 10:00–13:00</option>
          <option>Завтра, 14:00–18:00</option>
          <option>Другое время — уточним</option>
        </select>
      </label>
      <label className="form-honeypot" aria-hidden="true">
        <span>Ваш сайт</span>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {status === "error" && (
        <div className="form-error" role="alert">
          <strong>Не удалось отправить заявку</strong>
          <span>{error}</span>
        </div>
      )}
      <button
        className={`button button-light ${status === "sending" ? "is-loading" : ""}`}
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? (
          <>
            <i className="button-spinner" aria-hidden="true" />
            Сохраняем заявку
          </>
        ) : (
          <>
            Получить план <span>→</span>
          </>
        )}
      </button>
      <small className="form-legal">
        Нажимая кнопку, вы соглашаетесь с{" "}
        <a href="/privacy">политикой конфиденциальности</a>.
      </small>
    </form>
  );
}

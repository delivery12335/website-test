"use client";

import { useState } from "react";

export type PipelineLead = {
  id: number;
  name: string;
  contact: string;
  role: string;
  preferredTime: string | null;
  status: string;
  notes: string | null;
  emailDelivered: number;
  telegramDelivered: number;
  createdAt: string;
};

const statuses = [
  ["new", "Новая"],
  ["contacted", "Связались"],
  ["qualified", "Квалифицирована"],
  ["proposal", "Предложение"],
  ["won", "Сделка"],
  ["lost", "Неактуальна"],
] as const;

export function LeadPipeline({ initialLeads }: { initialLeads: PipelineLead[] }) {
  const [items, setItems] = useState(initialLeads);
  const [saving, setSaving] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function updateLead(id: number, status: string, notes: string) {
    setSaving(id);
    setError("");
    const previous = items;
    setItems((current) =>
      current.map((lead) => (lead.id === id ? { ...lead, status, notes } : lead)),
    );
    try {
      const response = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      });
      if (!response.ok) throw new Error("Не удалось сохранить изменения.");
    } catch (updateError) {
      setItems(previous);
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Не удалось сохранить изменения.",
      );
    } finally {
      setSaving(null);
    }
  }

  if (!items.length) {
    return (
      <div className="pipeline-empty">
        <small>CRM / READY</small>
        <strong>Первая заявка появится здесь.</strong>
        <span>Контакт, направление и удобное время сохранятся автоматически.</span>
      </div>
    );
  }

  return (
    <div className="pipeline">
      {error && <p className="pipeline-error">{error}</p>}
      {items.map((lead) => (
        <article className="lead-card" key={lead.id}>
          <div className="lead-card-head">
            <div>
              <small>LEAD #{String(lead.id).padStart(4, "0")}</small>
              <h3>{lead.name}</h3>
              <a href={contactHref(lead.contact)}>{lead.contact}</a>
            </div>
            <time>{formatDate(lead.createdAt)}</time>
          </div>
          <div className="lead-card-meta">
            <span>{lead.role}</span>
            <span>{lead.preferredTime || "Время уточнить"}</span>
            <span>
              {lead.emailDelivered ? "Email ✓" : "CRM ✓"}
              {lead.telegramDelivered ? " · Telegram ✓" : ""}
            </span>
          </div>
          <div className="lead-card-controls">
            <label>
              <span>Этап</span>
              <select
                value={lead.status}
                disabled={saving === lead.id}
                onChange={(event) =>
                  updateLead(lead.id, event.target.value, lead.notes || "")
                }
              >
                {statuses.map(([value, label]) => (
                  <option value={value} key={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Заметка</span>
              <textarea
                defaultValue={lead.notes || ""}
                placeholder="Что обсудили, следующий шаг…"
                onBlur={(event) =>
                  updateLead(lead.id, lead.status, event.target.value)
                }
              />
            </label>
          </div>
        </article>
      ))}
    </div>
  );
}

function contactHref(contact: string) {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) return `mailto:${contact}`;
  const telegram = contact.match(/^@([a-zA-Z0-9_]{5,32})$/);
  if (telegram) return `https://t.me/${telegram[1]}`;
  return `tel:${contact.replace(/[^\d+]/g, "")}`;
}

function formatDate(value: string) {
  const date = new Date(value.endsWith("Z") ? value : `${value}Z`);
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Chisinau",
  }).format(date);
}

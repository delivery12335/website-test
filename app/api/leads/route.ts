import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { leads } from "@/db/schema";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_RECIPIENT = "maxw20640@gmail.com";
const DEFAULT_SENDER = "SYNTRA Leads <onboarding@resend.dev>";
const ALLOWED_ROLES = new Set([
  "Продажи",
  "Поддержка клиентов",
  "Рекрутинг",
  "Бизнес-ассистент",
  "AI-консультант",
  "Работа с документами",
  "Другое",
]);
const ALLOWED_TIMES = new Set([
  "",
  "Сегодня после 18:00",
  "Завтра, 10:00–13:00",
  "Завтра, 14:00–18:00",
  "Другое время — уточним",
]);

type LeadPayload = {
  name?: unknown;
  contact?: unknown;
  role?: unknown;
  preferredTime?: unknown;
  website?: unknown;
};

type RuntimeEnvironment = {
  RESEND_API_KEY?: string;
  LEADS_EMAIL?: string;
  LEADS_FROM?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
};

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ error: "Не удалось проверить источник заявки." }, { status: 403 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 12_000) {
    return Response.json({ error: "Заявка слишком большая." }, { status: 413 });
  }

  let payload: LeadPayload;
  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return Response.json({ error: "Проверьте данные формы и попробуйте ещё раз." }, { status: 400 });
  }

  const name = cleanText(payload.name, 80);
  const contact = cleanText(payload.contact, 140);
  const role = cleanText(payload.role, 80);
  const preferredTime = cleanText(payload.preferredTime, 80);
  const website = cleanText(payload.website, 200);

  if (website) return Response.json({ ok: true });
  if (name.length < 2) {
    return Response.json({ error: "Укажите имя — минимум 2 символа." }, { status: 400 });
  }
  if (contact.length < 3) {
    return Response.json({ error: "Укажите телефон, email или Telegram." }, { status: 400 });
  }
  if (!ALLOWED_ROLES.has(role)) {
    return Response.json({ error: "Выберите направление автоматизации." }, { status: 400 });
  }
  if (!ALLOWED_TIMES.has(preferredTime)) {
    return Response.json({ error: "Выберите удобное время для связи." }, { status: 400 });
  }

  const db = getDb();
  const inserted = await db
    .insert(leads)
    .values({ name, contact, role, preferredTime: preferredTime || null })
    .returning({ id: leads.id });
  const leadId = inserted[0]?.id;

  if (!leadId) {
    return Response.json(
      { error: "Не удалось сохранить заявку. Попробуйте ещё раз." },
      { status: 500 },
    );
  }

  const runtime = env as unknown as RuntimeEnvironment;
  const submittedAt = new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Europe/Chisinau",
  }).format(new Date());
  const contactAction = getContactAction(contact);

  const [emailDelivered, telegramDelivered] = await Promise.all([
    deliverEmail(runtime, {
      leadId,
      name,
      contact,
      role,
      preferredTime,
      submittedAt,
      contactAction,
    }),
    deliverTelegram(runtime, {
      leadId,
      name,
      contact,
      role,
      preferredTime,
      submittedAt,
    }),
  ]);

  await db
    .update(leads)
    .set({
      emailDelivered: emailDelivered ? 1 : 0,
      telegramDelivered: telegramDelivered ? 1 : 0,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(leads.id, leadId));

  return Response.json({
    ok: true,
    leadId,
    stored: true,
    notified: emailDelivered || telegramDelivered,
  });
}

async function deliverEmail(
  runtime: RuntimeEnvironment,
  lead: LeadEmailData & { leadId: number },
) {
  if (!runtime.RESEND_API_KEY) {
    console.warn("SYNTRA: RESEND_API_KEY is missing; lead is stored in CRM.");
    return false;
  }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${runtime.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `syntra-lead-${lead.leadId}`,
      },
      body: JSON.stringify({
        from: runtime.LEADS_FROM || DEFAULT_SENDER,
        to: [runtime.LEADS_EMAIL || DEFAULT_RECIPIENT],
        subject: `Новая заявка #${lead.leadId} — ${lead.role} / ${lead.name}`,
        html: renderLeadEmail(lead),
        text: renderLeadText(lead),
        ...(lead.contactAction?.type === "email"
          ? { reply_to: lead.contactAction.address }
          : {}),
        tags: [
          { name: "source", value: "syntra-website" },
          { name: "lead_role", value: roleTag(lead.role) },
        ],
      }),
    });
    if (!response.ok) {
      console.error(`SYNTRA email failed with status ${response.status}.`);
    }
    return response.ok;
  } catch (error) {
    console.error("SYNTRA email delivery failed.", error);
    return false;
  }
}

async function deliverTelegram(
  runtime: RuntimeEnvironment,
  lead: Omit<LeadEmailData, "contactAction"> & { leadId: number },
) {
  if (!runtime.TELEGRAM_BOT_TOKEN || !runtime.TELEGRAM_CHAT_ID) return false;
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${runtime.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: runtime.TELEGRAM_CHAT_ID,
          parse_mode: "HTML",
          disable_web_page_preview: true,
          text: [
            `<b>Новая заявка SYNTRA #${lead.leadId}</b>`,
            "",
            `<b>Имя:</b> ${escapeHtml(lead.name)}`,
            `<b>Контакт:</b> ${escapeHtml(lead.contact)}`,
            `<b>Направление:</b> ${escapeHtml(lead.role)}`,
            `<b>Время:</b> ${escapeHtml(lead.preferredTime || "уточнить")}`,
            `<b>Получена:</b> ${escapeHtml(lead.submittedAt)}`,
          ].join("\n"),
        }),
      },
    );
    if (!response.ok) {
      console.error(`SYNTRA Telegram failed with status ${response.status}.`);
    }
    return response.ok;
  } catch (error) {
    console.error("SYNTRA Telegram delivery failed.", error);
    return false;
  }
}

function isSameOriginRequest(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function cleanText(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[
        character
      ] ?? character,
  );
}

function roleTag(role: string) {
  const tags: Record<string, string> = {
    Продажи: "sales",
    "Поддержка клиентов": "support",
    Рекрутинг: "recruiting",
    "Бизнес-ассистент": "assistant",
    "AI-консультант": "consultant",
    "Работа с документами": "documents",
    Другое: "other",
  };
  return tags[role] ?? "other";
}

function getContactAction(contact: string) {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
    return {
      type: "email" as const,
      address: contact,
      href: `mailto:${encodeURIComponent(contact)}`,
      label: "Ответить клиенту",
    };
  }
  const telegram = contact.match(/^@([a-zA-Z0-9_]{5,32})$/);
  if (telegram) {
    return {
      type: "telegram" as const,
      address: contact,
      href: `https://t.me/${telegram[1]}`,
      label: "Открыть Telegram",
    };
  }
  const phone = contact.replace(/[^\d+]/g, "");
  if (phone.replace(/\D/g, "").length >= 7) {
    return {
      type: "phone" as const,
      address: contact,
      href: `tel:${phone}`,
      label: "Позвонить клиенту",
    };
  }
  return null;
}

type LeadEmailData = {
  name: string;
  contact: string;
  role: string;
  preferredTime: string;
  submittedAt: string;
  contactAction: ReturnType<typeof getContactAction>;
};

function renderLeadEmail({
  name,
  contact,
  role,
  preferredTime,
  submittedAt,
  contactAction,
}: LeadEmailData) {
  const action = contactAction
    ? `<tr><td style="padding:28px 0 0"><a href="${escapeHtml(contactAction.href)}" style="display:inline-block;background:#367BFF;color:#fff;text-decoration:none;font-family:Arial,sans-serif;font-size:14px;font-weight:700;line-height:54px;padding:0 24px;border-radius:10px">${escapeHtml(contactAction.label)} &nbsp;→</a></td></tr>`
    : "";
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Новая заявка SYNTRA</title></head>
  <body style="margin:0;background:#070A0D;color:#E8EFF5"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#070A0D"><tr><td align="center" style="padding:36px 16px">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px"><tr><td style="padding:0 0 22px;font-family:Arial,sans-serif;font-size:17px;font-weight:800;letter-spacing:4px">SYNTRA <span style="float:right;font-family:monospace;font-size:10px;color:#83ADFF">NEW LEAD / ONLINE</span></td></tr>
  <tr><td style="border:1px solid #263440;border-radius:18px;background:#0E1419;overflow:hidden"><div style="height:4px;background:#367BFF"></div><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td style="padding:42px 42px 18px"><div style="font-family:monospace;font-size:10px;letter-spacing:2px;color:#83ADFF;margin-bottom:16px">ЗАЯВКА С САЙТА</div><h1 style="margin:0;font-family:Arial,sans-serif;font-size:34px;line-height:1.15;color:#F7FAFC;font-weight:500">Новый разговор<br>для SYNTRA.</h1><p style="margin:18px 0 0;font-family:Arial,sans-serif;font-size:14px;line-height:1.65;color:#8FA0AB">Клиент оставил контакты и ждёт ответа. Все данные собраны ниже.</p></td></tr>
  <tr><td style="padding:18px 42px 42px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #263440">${emailRow("ИМЯ", name)}${emailRow("КОНТАКТ", contact)}${emailRow("НАПРАВЛЕНИЕ", role)}${emailRow("УДОБНОЕ ВРЕМЯ", preferredTime || "уточнить")}${emailRow("ПОЛУЧЕНА", submittedAt)}${action}</table></td></tr>
  <tr><td style="padding:20px 42px;border-top:1px solid #263440;background:#0B1015;font-family:monospace;font-size:9px;letter-spacing:1.2px;color:#607581">SYNTRA / AI WORKFORCE / LEAD CAPTURE</td></tr></table></td></tr>
  <tr><td style="padding:18px 4px 0;font-family:Arial,sans-serif;font-size:11px;line-height:1.55;color:#52636E">Автоматическое уведомление с сайта SYNTRA. Не пересылайте письмо: оно содержит контактные данные клиента.</td></tr></table></td></tr></table></body></html>`;
}

function emailRow(label: string, value: string) {
  return `<tr><td style="padding:18px 0;border-bottom:1px solid #263440"><div style="font-family:monospace;font-size:9px;letter-spacing:1.6px;color:#607581;margin-bottom:7px">${label}</div><div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.45;color:#E8EFF5">${escapeHtml(value)}</div></td></tr>`;
}

function renderLeadText({
  name,
  contact,
  role,
  preferredTime,
  submittedAt,
}: LeadEmailData) {
  return [
    "Новая заявка SYNTRA",
    "",
    `Имя: ${name}`,
    `Контакт: ${contact}`,
    `Направление: ${role}`,
    `Удобное время: ${preferredTime || "уточнить"}`,
    `Получена: ${submittedAt}`,
  ].join("\n");
}

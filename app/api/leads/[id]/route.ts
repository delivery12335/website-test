import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { leads } from "@/db/schema";
import { getOwnerUser, isOwnerEmail } from "../../../owner-auth";

const STATUSES = new Set([
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
]);

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getOwnerUser();
  if (!user || !isOwnerEmail(user.email)) {
    return Response.json({ error: "Доступ запрещён." }, { status: 403 });
  }

  const { id: idValue } = await context.params;
  const id = Number(idValue);
  if (!Number.isSafeInteger(id) || id < 1) {
    return Response.json({ error: "Некорректный номер заявки." }, { status: 400 });
  }

  let payload: { status?: unknown; notes?: unknown };
  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return Response.json({ error: "Некорректные данные." }, { status: 400 });
  }

  const status = typeof payload.status === "string" ? payload.status : "";
  const notes =
    typeof payload.notes === "string" ? payload.notes.trim().slice(0, 2000) : "";
  if (!STATUSES.has(status)) {
    return Response.json({ error: "Некорректный статус." }, { status: 400 });
  }

  await getDb()
    .update(leads)
    .set({ status, notes: notes || null, updatedAt: new Date().toISOString() })
    .where(eq(leads.id, id));

  return Response.json({ ok: true });
}

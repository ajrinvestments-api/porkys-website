import {
  findByCode,
  firstName,
  formatCentral,
  json,
  methodNotAllowed,
  normalizeCode,
  readJson,
  requireDb,
  requirePin,
} from "../_lib/offers.js";

export async function onRequestGet() {
  return methodNotAllowed();
}

export async function onRequestPost(context) {
  const dbError = requireDb(context.env);
  if (dbError) return dbError;

  const body = await readJson(context.request);
  if (!body || typeof body !== "object") {
    return json({ ok: false, error: "Send the redeem request as JSON." }, 400);
  }

  const pinError = requirePin(context.env, body.pin);
  if (pinError) return pinError;

  const code = normalizeCode(body.code);
  if (code.length !== 6) {
    return json({ ok: false, error: "Code not found", status: "missing" }, 404);
  }

  const db = context.env.OFFERS_DB;
  const existing = await findByCode(db, code);
  if (!existing) {
    return json({ ok: false, error: "Code not found", status: "missing" }, 404);
  }

  const update = await db
    .prepare(
      "UPDATE signups SET redeemed_at = datetime('now') WHERE code = ? AND redeemed_at IS NULL",
    )
    .bind(code)
    .run();

  const changed = Number(update?.meta?.changes || 0);
  const row = (await findByCode(db, code)) || existing;

  if (changed === 1) {
    return json({
      ok: true,
      code: row.code,
      firstName: firstName(row.name),
      item: row.item,
      status: "redeemed",
      justRedeemed: true,
      redeemedAt: row.redeemed_at,
      redeemedAtCentral: formatCentral(row.redeemed_at),
    });
  }

  return json({
    ok: false,
    error: `ALREADY REDEEMED on ${formatCentral(row.redeemed_at)}`,
    code: row.code,
    firstName: firstName(row.name),
    item: row.item,
    status: "redeemed",
    justRedeemed: false,
    redeemedAt: row.redeemed_at,
    redeemedAtCentral: formatCentral(row.redeemed_at),
  });
}

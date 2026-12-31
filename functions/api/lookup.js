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
    return json({ ok: false, error: "Send the lookup as JSON." }, 400);
  }

  const pinError = requirePin(context.env, body.pin);
  if (pinError) return pinError;

  const code = normalizeCode(body.code);
  if (!code) {
    return json({ ok: true, pinOk: true });
  }
  if (code.length !== 6) {
    return json({ ok: false, error: "Code not found", status: "missing" }, 404);
  }

  const row = await findByCode(context.env.OFFERS_DB, code);
  if (!row) {
    return json({ ok: false, error: "Code not found", status: "missing" }, 404);
  }

  const redeemed = Boolean(row.redeemed_at);
  return json({
    ok: true,
    code: row.code,
    firstName: firstName(row.name),
    item: row.item,
    status: redeemed ? "redeemed" : "ready",
    redeemedAt: row.redeemed_at || null,
    redeemedAtCentral: redeemed ? formatCentral(row.redeemed_at) : null,
  });
}

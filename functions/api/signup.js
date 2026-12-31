import {
  findByContact,
  generateCode,
  isHoneypotFilled,
  json,
  methodNotAllowed,
  normalizeContact,
  normalizeItem,
  normalizeName,
  publicSignup,
  readJson,
  requireDb,
} from "../_lib/offers.js";

export async function onRequestGet() {
  return methodNotAllowed();
}

export async function onRequestPost(context) {
  const dbError = requireDb(context.env);
  if (dbError) return dbError;

  const body = await readJson(context.request);
  if (!body || typeof body !== "object") {
    return json({ ok: false, error: "Send the signup form as JSON." }, 400);
  }

  if (isHoneypotFilled(body.company) || isHoneypotFilled(body.website)) {
    return json({ ok: false, error: "Unable to complete signup." }, 400);
  }

  const nameResult = normalizeName(body.name);
  if (nameResult.error) return json({ ok: false, error: nameResult.error }, 400);

  const contactResult = normalizeContact(body.contact);
  if (contactResult.error) return json({ ok: false, error: contactResult.error }, 400);

  const itemResult = normalizeItem(body.item);
  if (itemResult.error) return json({ ok: false, error: itemResult.error }, 400);

  const db = context.env.OFFERS_DB;
  const existing = await findByContact(db, contactResult.contact);
  if (existing) {
    return json(
      publicSignup(existing, {
        alreadySignedUp: true,
        note: "You've already signed up",
      }),
    );
  }

  for (let attempt = 0; attempt < 8; attempt += 1) {
    const code = generateCode();
    try {
      await db
        .prepare("INSERT INTO signups (code, name, contact, item) VALUES (?, ?, ?, ?)")
        .bind(code, nameResult.name, contactResult.contact, itemResult.item)
        .run();
      const created = await findByCodeSafe(db, code);
      return json(publicSignup(created || { code, name: nameResult.name, item: itemResult.item }));
    } catch (error) {
      const raced = await findByContact(db, contactResult.contact);
      if (raced) {
        return json(
          publicSignup(raced, {
            alreadySignedUp: true,
            note: "You've already signed up",
          }),
        );
      }
      const message = String(error?.message || error || "");
      if (/UNIQUE/i.test(message)) continue;
      return json({ ok: false, error: "Could not save this signup. Try again." }, 500);
    }
  }

  return json({ ok: false, error: "Could not create a unique code. Try again." }, 500);
}

async function findByCodeSafe(db, code) {
  return db
    .prepare(
      "SELECT id, code, name, contact, item, created_at, redeemed_at FROM signups WHERE code = ? LIMIT 1",
    )
    .bind(code)
    .first();
}

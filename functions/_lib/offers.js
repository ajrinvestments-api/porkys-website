const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const CODE_LENGTH = 6;
const NAME_MAX = 80;
const CONTACT_MAX = 120;

export const ITEMS = {
  ice: {
    id: "ice",
    coupon: "FREE BAG OF ICE",
    pluLabel: "WEB FREE ICE",
  },
  fountain: {
    id: "fountain",
    coupon: "FREE FOUNTAIN DRINK",
    pluLabel: "WEB FREE FOUNTAIN",
  },
};

export function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export function methodNotAllowed() {
  return json({ ok: false, error: "Method not allowed." }, 405);
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export function normalizeName(value) {
  const name = String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
  if (!name) return { error: "Enter your name." };
  if (name.length > NAME_MAX) return { error: "Name is too long." };
  return { name };
}

export function firstName(name) {
  return String(name || "")
    .trim()
    .split(/\s+/)[0] || "";
}

export function normalizeContact(value) {
  const raw = String(value ?? "").trim();
  if (!raw) return { error: "Enter a phone number or email." };
  if (raw.length > CONTACT_MAX) return { error: "Phone or email is too long." };

  if (raw.includes("@")) {
    const email = raw.toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: "Enter a valid email address." };
    }
    return { contact: email };
  }

  let digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  if (digits.length < 10 || digits.length > 15) {
    return { error: "Enter a valid phone number or email." };
  }
  return { contact: digits };
}

export function normalizeItem(value) {
  const item = String(value ?? "")
    .trim()
    .toLowerCase();
  if (item === "ice" || item === "fountain") return { item };
  return { error: "Choose a free bag of ice or a free fountain drink." };
}

export function normalizeCode(value) {
  return String(value ?? "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

export function isHoneypotFilled(value) {
  return String(value ?? "").trim().length > 0;
}

export function generateCode() {
  const bytes = new Uint8Array(CODE_LENGTH);
  crypto.getRandomValues(bytes);
  let code = "";
  for (const byte of bytes) {
    code += CODE_ALPHABET[byte % CODE_ALPHABET.length];
  }
  return code;
}

export function pinsMatch(provided, expected) {
  const a = new TextEncoder().encode(String(provided ?? ""));
  const b = new TextEncoder().encode(String(expected ?? ""));
  const len = Math.max(a.length, b.length);
  let diff = a.length === b.length ? 0 : 1;
  for (let i = 0; i < len; i += 1) {
    diff |= (a[i] || 0) ^ (b[i] || 0);
  }
  return diff === 0 && b.length > 0;
}

export function requirePin(env, provided) {
  const expected = env?.REDEEM_PIN;
  if (!expected) {
    return json({ ok: false, error: "Redeem PIN is not configured." }, 500);
  }
  if (!pinsMatch(provided, expected)) {
    return json({ ok: false, error: "Wrong PIN." }, 401);
  }
  return null;
}

export function requireDb(env) {
  if (!env?.OFFERS_DB) {
    return json({ ok: false, error: "Offers database is not configured." }, 500);
  }
  return null;
}

export function publicSignup(row, extra = {}) {
  return {
    ok: true,
    code: row.code,
    name: row.name,
    item: row.item,
    coupon: ITEMS[row.item]?.coupon || row.item,
    redeemed: Boolean(row.redeemed_at),
    redeemedAt: row.redeemed_at || null,
    ...extra,
  };
}

export function formatCentral(sqliteUtc) {
  if (!sqliteUtc) return "";
  const iso = String(sqliteUtc).includes("T")
    ? String(sqliteUtc)
    : `${String(sqliteUtc).replace(" ", "T")}Z`;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return String(sqliteUtc);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export async function findByContact(db, contact) {
  return db
    .prepare(
      "SELECT id, code, name, contact, item, created_at, redeemed_at FROM signups WHERE contact = ? LIMIT 1",
    )
    .bind(contact)
    .first();
}

export async function findByCode(db, code) {
  return db
    .prepare(
      "SELECT id, code, name, contact, item, created_at, redeemed_at FROM signups WHERE code = ? LIMIT 1",
    )
    .bind(code)
    .first();
}

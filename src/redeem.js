import { site } from "../site.config.js";

const PIN_KEY = "porkys-redeem-pin";
const pinPanel = document.querySelector("#pin-panel");
const scanPanel = document.querySelector("#scan-panel");
const pinForm = document.querySelector("#pin-form");
const pinInput = document.querySelector("#pin-input");
const pinError = document.querySelector("#pin-error");
const codeForm = document.querySelector("#code-form");
const codeInput = document.querySelector("#code-input");
const codeError = document.querySelector("#code-error");
const result = document.querySelector("#redeem-result");
const nameEl = document.querySelector("#redeem-name");
const itemEl = document.querySelector("#redeem-item");
const statusEl = document.querySelector("#redeem-status");
const redeemBtn = document.querySelector("#redeem-btn");
const reminderEl = document.querySelector("#redeem-reminder");

const ITEMS = {
  ice: { label: "FREE BAG OF ICE", pluName: "WEB FREE ICE", plu: site.offers?.icePlu || "9001" },
  fountain: {
    label: "FREE FOUNTAIN DRINK",
    pluName: "WEB FREE FOUNTAIN",
    plu: site.offers?.fountainPlu || "9002",
  },
};

let currentCode = "";

function storedPin() {
  return sessionStorage.getItem(PIN_KEY) || "";
}

function showPinError(message) {
  pinError.hidden = !message;
  pinError.textContent = message || "";
}

function showCodeError(message) {
  codeError.hidden = !message;
  codeError.textContent = message || "";
}

function showScan() {
  pinPanel.hidden = true;
  scanPanel.hidden = false;
  codeInput.value = "";
  codeInput.focus();
}

async function postJson(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  return { response, data };
}

function reminderText(item) {
  const info = ITEMS[item] || ITEMS.ice;
  return `Ring up PLU ${info.plu} for ${info.pluName} ($0.00) on Passport`;
}

function renderLookup(data) {
  result.hidden = false;
  nameEl.textContent = data.firstName || "";
  itemEl.textContent = ITEMS[data.item]?.label || data.item || "";
  reminderEl.hidden = true;
  reminderEl.textContent = "";
  redeemBtn.hidden = true;
  statusEl.className = "redeem-status";

  if (data.status === "redeemed") {
    statusEl.classList.add("is-used");
    statusEl.textContent = `ALREADY REDEEMED on ${data.redeemedAtCentral || data.redeemedAt || ""}`;
    return;
  }

  statusEl.classList.add("is-ready");
  statusEl.textContent = "Ready to redeem";
  redeemBtn.hidden = false;
}

async function lookupCode(code) {
  showCodeError("");
  result.hidden = true;
  const pin = storedPin();
  const { response, data } = await postJson("/api/lookup", { pin, code });
  if (response.status === 401) {
    sessionStorage.removeItem(PIN_KEY);
    pinPanel.hidden = false;
    scanPanel.hidden = true;
    showPinError("Wrong PIN.");
    pinInput.focus();
    return;
  }
  if (response.status === 404 || data.status === "missing") {
    showCodeError("Code not found");
    codeInput.select();
    return;
  }
  if (!response.ok || !data.ok) {
    showCodeError(data.error || "Could not look up that code.");
    return;
  }
  currentCode = data.code;
  renderLookup(data);
}

pinForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  showPinError("");
  const pin = String(pinInput.value || "");
  if (!pin) {
    showPinError("Enter the store PIN.");
    return;
  }
  const { response, data } = await postJson("/api/lookup", { pin, code: "" });
  if (response.status === 401) {
    showPinError("Wrong PIN.");
    pinInput.select();
    return;
  }
  if (!response.ok || !data.ok) {
    showPinError(data.error || "Could not check the PIN.");
    return;
  }
  sessionStorage.setItem(PIN_KEY, pin);
  pinInput.value = "";
  showScan();
});

codeForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const code = String(codeInput.value || "").trim();
  if (!code) {
    showCodeError("Scan or type a code.");
    codeInput.focus();
    return;
  }
  await lookupCode(code);
});

redeemBtn?.addEventListener("click", async () => {
  if (!currentCode) return;
  redeemBtn.disabled = true;
  try {
    const { response, data } = await postJson("/api/redeem", {
      pin: storedPin(),
      code: currentCode,
    });
    if (response.status === 401) {
      sessionStorage.removeItem(PIN_KEY);
      pinPanel.hidden = false;
      scanPanel.hidden = true;
      showPinError("Wrong PIN.");
      return;
    }
    if (response.status === 404 || data.status === "missing") {
      showCodeError("Code not found");
      result.hidden = true;
      return;
    }
    result.hidden = false;
    nameEl.textContent = data.firstName || nameEl.textContent;
    itemEl.textContent = ITEMS[data.item]?.label || itemEl.textContent;
    redeemBtn.hidden = true;
    if (data.justRedeemed) {
      statusEl.className = "redeem-status is-ready";
      statusEl.textContent = "Redeemed";
      reminderEl.hidden = false;
      reminderEl.textContent = reminderText(data.item);
    } else {
      statusEl.className = "redeem-status is-used";
      statusEl.textContent =
        data.error || `ALREADY REDEEMED on ${data.redeemedAtCentral || data.redeemedAt || ""}`;
    }
  } catch {
    showCodeError("Could not redeem that code. Try again.");
  } finally {
    redeemBtn.disabled = false;
    codeInput.focus();
  }
});

if (storedPin()) {
  showScan();
} else {
  pinInput?.focus();
}

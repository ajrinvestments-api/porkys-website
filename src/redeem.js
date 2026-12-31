import JsBarcode from "jsbarcode";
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
const upcPanel = document.querySelector("#redeem-upc");
const upcLabel = document.querySelector("#redeem-upc-label");
const upcBarcode = document.querySelector("#redeem-upc-barcode");
const upcDigits = document.querySelector("#redeem-upc-digits");

const ITEMS = {
  ice: {
    label: "FREE BAG OF ICE",
    scanLabel: "Scan into Passport: WEB FREE ICE ($0.00)",
    upc: site.offers?.iceUpc || "400000090016",
  },
  fountain: {
    label: "FREE FOUNTAIN DRINK",
    scanLabel: "Scan into Passport: WEB FREE FOUNTAIN ($0.00)",
    upc: site.offers?.fountainUpc || "400000090023",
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

function hideUpc() {
  upcPanel.hidden = true;
  upcLabel.textContent = "";
  upcDigits.textContent = "";
  upcBarcode.innerHTML = "";
}

function showUpc(item) {
  const info = ITEMS[item] || ITEMS.ice;
  upcPanel.hidden = false;
  upcLabel.textContent = info.scanLabel;
  upcDigits.textContent = info.upc;
  JsBarcode(upcBarcode, info.upc, {
    format: "UPC",
    displayValue: false,
    width: 3.2,
    height: 140,
    margin: 24,
    background: "#ffffff",
    lineColor: "#000000",
  });
  upcBarcode.setAttribute("aria-label", `UPC-A barcode ${info.upc}`);
}

function setRedeemButton({ visible, enabled }) {
  redeemBtn.hidden = !visible;
  redeemBtn.disabled = !enabled;
}

function renderLookup(data) {
  result.hidden = false;
  nameEl.textContent = data.firstName || "";
  itemEl.textContent = ITEMS[data.item]?.label || data.item || "";
  hideUpc();
  statusEl.className = "redeem-status";

  if (data.status === "redeemed") {
    statusEl.classList.add("is-used");
    statusEl.textContent = `ALREADY REDEEMED on ${data.redeemedAtCentral || data.redeemedAt || ""}`;
    setRedeemButton({ visible: false, enabled: false });
    return;
  }

  statusEl.classList.add("is-ready");
  statusEl.textContent = "Ready to redeem";
  setRedeemButton({ visible: true, enabled: true });
}

async function lookupCode(code) {
  showCodeError("");
  result.hidden = true;
  hideUpc();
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
  if (!currentCode || redeemBtn.disabled) return;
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
      hideUpc();
      return;
    }
    result.hidden = false;
    nameEl.textContent = data.firstName || nameEl.textContent;
    itemEl.textContent = ITEMS[data.item]?.label || itemEl.textContent;
    if (data.justRedeemed) {
      statusEl.className = "redeem-status is-ready";
      statusEl.textContent = "Redeemed";
      setRedeemButton({ visible: true, enabled: false });
      showUpc(data.item);
    } else {
      statusEl.className = "redeem-status is-used";
      statusEl.textContent =
        data.error || `ALREADY REDEEMED on ${data.redeemedAtCentral || data.redeemedAt || ""}`;
      hideUpc();
      setRedeemButton({ visible: false, enabled: false });
    }
  } catch {
    showCodeError("Could not redeem that code. Try again.");
    setRedeemButton({ visible: true, enabled: true });
  } finally {
    codeInput.focus();
  }
});

if (storedPin()) {
  showScan();
} else {
  pinInput?.focus();
}

import JsBarcode from "jsbarcode";

const form = document.querySelector("#signup-form");
const errorEl = document.querySelector("#signup-error");
const panel = document.querySelector("#signup-panel");
const coupon = document.querySelector("#coupon");
const couponItem = document.querySelector("#coupon-item");
const couponCode = document.querySelector("#coupon-code");
const couponNote = document.querySelector("#coupon-note");
const barcode = document.querySelector("#coupon-barcode");

const COUPONS = {
  ice: "FREE BAG OF ICE",
  fountain: "FREE FOUNTAIN DRINK",
};

function showError(message) {
  errorEl.hidden = !message;
  errorEl.textContent = message || "";
}

function showCoupon(data) {
  panel.hidden = true;
  coupon.hidden = false;
  couponItem.textContent = COUPONS[data.item] || data.coupon || "FREE ITEM";
  couponCode.textContent = data.code;
  if (data.alreadySignedUp) {
    couponNote.hidden = false;
    couponNote.textContent = data.note || "You've already signed up";
  } else {
    couponNote.hidden = true;
    couponNote.textContent = "";
  }
  JsBarcode(barcode, data.code, {
    format: "CODE128",
    displayValue: false,
    height: 88,
    margin: 8,
    background: "#ffffff",
    lineColor: "#041e42",
    width: 2.4,
  });
  barcode.setAttribute("aria-label", `Code 128 barcode for ${data.code}`);
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  showError("");

  const data = new FormData(form);
  const payload = {
    name: String(data.get("name") || "").trim(),
    contact: String(data.get("contact") || "").trim(),
    item: String(data.get("item") || "").trim(),
    company: String(data.get("company") || ""),
  };

  if (!payload.name) {
    showError("Enter your name.");
    return;
  }
  if (!payload.contact) {
    showError("Enter a phone number or email.");
    return;
  }
  if (payload.item !== "ice" && payload.item !== "fountain") {
    showError("Choose a free bag of ice or a free fountain drink.");
    return;
  }

  const submit = form.querySelector("button[type='submit']");
  submit.disabled = true;
  try {
    const response = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) {
      showError(result.error || "Could not complete signup. Try again.");
      return;
    }
    showCoupon(result);
  } catch {
    showError("Could not reach the store. Try again.");
  } finally {
    submit.disabled = false;
  }
});

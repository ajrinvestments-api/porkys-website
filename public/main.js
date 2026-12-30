const apple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);

const lightbox = document.querySelector("#promo-lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxCaption = lightbox?.querySelector(".promo-lightbox-caption");

document.querySelectorAll("[data-enlarge-src]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lightboxImage.src = button.getAttribute("data-enlarge-src") || "";
    lightboxImage.alt = button.getAttribute("data-enlarge-alt") || "";
    lightboxCaption.textContent = button.getAttribute("data-enlarge-caption") || "";
    lightbox.showModal();
  });
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

if (apple) {
  const query = document.querySelector("[data-directions]")?.getAttribute("href");
  if (query) {
    const destination = new URL(query).searchParams.get("destination");
    if (destination) {
      const appleUrl = `https://maps.apple.com/?daddr=${encodeURIComponent(destination)}`;
      document.querySelectorAll("[data-directions]").forEach((link) => {
        link.setAttribute("href", appleUrl);
      });
    }
  }
}

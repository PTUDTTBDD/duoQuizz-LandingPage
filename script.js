const dialog = document.getElementById("screen-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");

if (dialog && lightboxImg && lightboxTitle && lightboxDesc) {
  const triggers = document.querySelectorAll("[data-lightbox-src]");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const src = trigger.getAttribute("data-lightbox-src");
      const title = trigger.getAttribute("data-lightbox-title") || "Ảnh giao diện DuoQuiz";
      const desc = trigger.getAttribute("data-lightbox-desc") || "";
      if (!src) return;

      lightboxImg.setAttribute("src", src);
      lightboxImg.setAttribute("alt", title);
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = desc;

      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        window.open(src, "_blank", "noopener,noreferrer");
      }
    });
  });

  dialog.querySelector("[data-lightbox-close]")?.addEventListener("click", () => {
    dialog.close();
  });

  // Đóng khi bấm ra vùng nền tối xung quanh
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

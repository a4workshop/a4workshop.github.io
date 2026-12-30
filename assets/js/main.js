document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");

  if (toggle && navigation) {
    toggle.addEventListener("click", () => {
      const open = navigation.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Chrome treats local files as separate origins and ignores download on file: links.
  if (location.protocol !== "file:") return;
  document.querySelectorAll(".book-download").forEach((book) => {
    book.addEventListener("click", (event) => {
      event.preventDefault();
      if (book.hasAttribute("aria-busy")) return;
      book.setAttribute("aria-busy", "true");

      const script = document.createElement("script");
      script.src = book.href + ".local.js";
      const finish = () => {
        script.remove();
        book.removeAttribute("aria-busy");
      };
      script.onload = () => {
        try {
          const binary = atob(script.pdfBase64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);

          const file = new Blob([bytes], { type: "application/octet-stream" });
          const save = document.createElement("a");
          save.href = URL.createObjectURL(file);
          save.download = book.download;
          document.body.append(save);
          save.click();
          save.remove();
          setTimeout(() => URL.revokeObjectURL(save.href), 30000);
        } finally {
          finish();
        }
      };
      script.onerror = () => {
        finish();
        alert("Offline download data is missing. Open the workshop website to download this book.");
      };
      document.head.append(script);
    });
  });
});

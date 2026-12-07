document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation: the desktop navigation is hidden on smaller screens.
  const header = document.querySelector("header");
  const menuButton = header?.querySelector('button[aria-label="Open menu"]');
  const desktopNav = header?.querySelector('nav[aria-label="Main navigation"]');

  if (header && menuButton && desktopNav) {
    const mobileNav = desktopNav.cloneNode(true);
    mobileNav.className = "mobile-navigation";
    mobileNav.id = "mobile-navigation";
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
    header.appendChild(mobileNav);
    menuButton.setAttribute("aria-controls", mobileNav.id);
    menuButton.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
  }

  // The enquiry form opens WhatsApp with the visitor's details pre-filled.
  const enquiryForm = document.querySelector("form");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const labels = [...enquiryForm.querySelectorAll("label")];
      const name = labels[0]?.querySelector("input")?.value.trim() || "";
      const college = labels[1]?.querySelector("input")?.value.trim() || "";
      const room = labels[2]?.querySelector("select")?.value || "";
      const message = labels[3]?.querySelector("textarea")?.value.trim() || "";

      if (!name) {
        labels[0]?.querySelector("input")?.focus();
        return;
      }

      const text = [
        "Hi My Stay Premium! I'm interested in a room.",
        `Name: ${name}`,
        college ? `College: ${college}` : "",
        `Room type: ${room}`,
        message ? `Message: ${message}` : "",
        "Please share availability and pricing."
      ].filter(Boolean).join("\n");

      const whatsappUrl = `https://wa.me/919589544830?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
});

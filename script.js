const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("backToTop");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
  let current = "home";
  document.querySelectorAll("main section[id]").forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const subject = form.elements.subject.value;
  const message = form.elements.message.value.trim();

  if (!name || !email || !subject || !message) return;

  const body = `Name: ${name}\nEmail: ${email}\nEnquiry: ${subject}\n\n${message}`;
  const feedback = document.getElementById("formFeedback");
  // Replace the placeholder address below with YCM's official email to enable mail-app handoff.
  const ycmEmail = "";
  if (!ycmEmail) {
    feedback.textContent = "The form is ready, but YCM's official email address must be added before messages can be sent.";
    return;
  }
  window.location.href = `mailto:${ycmEmail}?subject=${encodeURIComponent(`YCM website enquiry: ${subject}`)}&body=${encodeURIComponent(body)}`;
});

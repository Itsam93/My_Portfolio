const progress = document.querySelector(".progress");
const navLinks = [...document.querySelectorAll("nav a")];
const sections = navLinks
  .map((a) => document.querySelector(a.hash))
  .sort((a, b) => a.offsetTop - b.offsetTop);
const reveals = document.querySelectorAll(".reveal");

function onScroll() {
  reveals.forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight * 0.85) el.classList.add("in");
  });

  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max ? scrollY / max : 0})`;

  const atEnd = scrollY >= max - 2;
  const current = atEnd
    ? sections.at(-1)
    : sections.filter((s) => s.getBoundingClientRect().top < innerHeight / 2).at(-1);
  navLinks.forEach((a) => a.classList.toggle("active", a.hash === `#${current?.id}`));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  document.querySelectorAll(".shot").forEach((shot) => {
    shot.addEventListener("pointermove", (e) => {
      const r = shot.getBoundingClientRect();
      shot.style.setProperty("--x", `${(0.5 - (e.clientX - r.left) / r.width) * 3}%`);
      shot.style.setProperty("--y", `${(0.5 - (e.clientY - r.top) / r.height) * 3}%`);
    });
    shot.addEventListener("pointerleave", () => shot.removeAttribute("style"));
  });
}

const form = document.getElementById("myForm");
const status = document.getElementById("status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const { name, email, message } = form.elements;
  const checks = [
    [name, name.value.trim(), "Enter your name."],
    [email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()), "Enter a valid email address."],
    [message, message.value.trim().length > 2, "Write a slightly longer message."],
  ];
  checks.forEach(([field, ok]) => field.setAttribute("aria-invalid", !ok));

  const failed = checks.find(([, ok]) => !ok);
  if (failed) {
    status.textContent = failed[2];
    failed[0].focus();
    return;
  }

  const subject = encodeURIComponent(`Portfolio message from ${name.value.trim()}`);
  const body = encodeURIComponent(`${message.value.trim()}\n\nReply to: ${email.value.trim()}`);
  location.href = `mailto:samogleks@gmail.com?subject=${subject}&body=${body}`;
  status.textContent = "Your email app should open. Press send there to finish.";
});

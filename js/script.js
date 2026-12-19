const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const copyButton = document.getElementById("copy-email");
const emailLink = document.getElementById("contact-email");
const copyToast = document.getElementById("copy-toast");
let toastTimer;

const sunIcon =
  '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>';
const moonIcon =
  '<path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/>';
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  const isDark = theme === "dark";
  root.dataset.theme = theme;
  themeToggle.setAttribute(
    "title",
    isDark ? "Switch to light theme" : "Switch to dark theme",
  );
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeIcon.innerHTML = isDark ? sunIcon : moonIcon;
  themeColor.setAttribute("content", isDark ? "#080d19" : "#edf1f9");
}

// Dark is the first-visit default. A saved preference takes precedence.
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("sumit-profile-theme");
} catch {
  /* Storage may be unavailable. */
}
applyTheme(
  savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark",
);

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("sumit-profile-theme", nextTheme);
  } catch {
    /* Theme still changes for this visit. */
  }
});

function showCopyToast(message, kind) {
  window.clearTimeout(toastTimer);
  copyToast.textContent = message;
  copyToast.dataset.kind = kind;
  copyToast.classList.remove("is-visible");
  // Restart the entrance transition when a new result arrives quickly.
  window.requestAnimationFrame(() => copyToast.classList.add("is-visible"));
  toastTimer = window.setTimeout(
    () => copyToast.classList.remove("is-visible"),
    2800,
  );
}

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailLink.textContent.trim());
    showCopyToast("Email copied to clipboard.", "success");
  } catch {
    showCopyToast("Could not copy the email. Please try again.", "error");
  }
});

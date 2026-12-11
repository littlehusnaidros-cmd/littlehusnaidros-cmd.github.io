const welcomeView = document.getElementById("welcomeView");
const formView = document.getElementById("formView");
const successView = document.getElementById("successView");
const form = document.getElementById("visitorForm");
const toast = document.getElementById("toast");

function showView(view) {
  [welcomeView, formView, successView].forEach((item) => item.classList.add("hidden"));
  view.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openForm(type) {
  document.getElementById("formEyebrow").textContent =
    type === "walk-in" ? "WALK-IN ASSIST" : "APPOINTMENT CHECK-IN";
  document.getElementById("visitPurpose").value =
    type === "walk-in" ? "Personal visit" : "";
  showView(formView);
  setTimeout(() => document.getElementById("visitorName").focus(), 350);
}

document.getElementById("checkInButton").addEventListener("click", () => openForm("appointment"));
document.getElementById("walkInButton").addEventListener("click", () => openForm("walk-in"));
document.getElementById("backButton").addEventListener("click", () => showView(welcomeView));
document.getElementById("doneButton").addEventListener("click", () => {
  form.reset();
  showView(welcomeView);
});

document.getElementById("callReception").addEventListener("click", () => {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  const number = Math.floor(1000 + Math.random() * 9000);
  document.getElementById("successName").textContent =
    name ? `Welcome, ${name}` : "Welcome";
  document.getElementById("visitNumber").textContent = `V-${number}`;
  showView(successView);
});

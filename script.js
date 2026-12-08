// SeekhoHub - script.js
// Chhota sa JavaScript: menu, course filter, pricing toggle, form message.
// Site bina JS ke bhi dikhti hai, bas ye extra features kaam nahi karenge.

// ---------- mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

menuBtn.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

// link dabane par menu band ho jaye
mainNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ---------- course filter ----------
const fLevel = document.getElementById("fLevel");
const fPrice = document.getElementById("fPrice");
const fCat = document.getElementById("fCat");
const courses = document.querySelectorAll("#courseGrid .course");
const emptyMsg = document.getElementById("emptyMsg");

function filterCourses() {
  let shown = 0;
  courses.forEach(function (c) {
    const okLevel = fLevel.value === "all" || c.dataset.level === fLevel.value;
    const okPrice = fPrice.value === "all" || c.dataset.price === fPrice.value;
    const okCat = fCat.value === "all" || c.dataset.cat === fCat.value;
    const show = okLevel && okPrice && okCat;
    c.hidden = !show;
    if (show) shown++;
  });
  emptyMsg.hidden = shown !== 0;
}

[fLevel, fPrice, fCat].forEach(function (el) {
  el.addEventListener("change", filterCourses);
});

// category cards se filter set karna
document.querySelectorAll(".category-grid a").forEach(function (a) {
  a.addEventListener("click", function () {
    fCat.value = a.dataset.cat;
    filterCourses();
  });
});

// ---------- pricing toggle ----------
const btnMonthly = document.getElementById("btnMonthly");
const btnYearly = document.getElementById("btnYearly");
const amounts = document.querySelectorAll(".amt");

function setBilling(yearly) {
  amounts.forEach(function (a) {
    const value = yearly ? a.dataset.year : a.dataset.month;
    a.textContent = "\u20B9" + value;
  });
  btnMonthly.classList.toggle("on", !yearly);
  btnYearly.classList.toggle("on", yearly);
  btnMonthly.setAttribute("aria-pressed", !yearly);
  btnYearly.setAttribute("aria-pressed", yearly);
}

btnMonthly.addEventListener("click", function () { setBilling(false); });
btnYearly.addEventListener("click", function () { setBilling(true); });

// ---------- contact form ----------
const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // backend nahi hai, isliye page reload nahi karna
  const name = document.getElementById("name").value.trim();
  statusMsg.textContent = "Thanks, " + name + ". We will reply within one working day.";
  form.reset();
});

// ---------- footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();

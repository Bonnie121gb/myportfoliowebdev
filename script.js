const roles = ["Tech Enthusiast", "Web Developer", "IT Student at KyU", "Problem Solver"];
const roleEl = document.getElementById("role");
let r = 0, c = 0, del = false;

(function loop() {
  const word = roles[r];
  c = del ? c - 1 : c + 1;
  roleEl.textContent = word.slice(0, c);

  let wait = del ? 50 : 100;
  if (!del && c === word.length) { wait = 1400; del = true; }
  else if (del && c === 0) { del = false; r = (r + 1) % roles.length; wait = 300; }
  setTimeout(loop, wait);
})();

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".links a");
window.addEventListener("scroll", () => {
  let cur = "";
  sections.forEach(s => { if (scrollY >= s.offsetTop - 120) cur = s.id; });
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${cur}`));
});

const form = document.getElementById("form");
const msg = document.getElementById("msg");
form.addEventListener("submit", e => {
  e.preventDefault();
  const n = document.getElementById("name").value.trim();
  const em = document.getElementById("email").value.trim();
  const sub = document.getElementById("subject").value.trim();
  const body = document.getElementById("message").value.trim();
  if (!n || !em || !sub || !body) {
    msg.textContent = "Please fill in all fields.";
    msg.style.color = "#f87171";
  } else {
    msg.textContent = `Thanks, ${n}! Message noted for bonifacecheruiyot121@gmail.com.`;
    msg.style.color = "#6ee7b7";
    form.reset();
  }
  msg.classList.remove("hide");
});

document.getElementById("up").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

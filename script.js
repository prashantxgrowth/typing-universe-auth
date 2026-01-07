/* =========================================================
   TYPING UNIVERSE AUTH — FINAL CLEAN FULL SCRIPT
   (Paste this FULL file into script.js)
   ========================================================= */

const canvas = document.getElementById("universe");
const ctx = canvas.getContext("2d");

/* ================= CANVAS RESIZE ================= */
let w, h;
function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

/* ================= BACKGROUND FLOW (LIGHT BLUE) ================= */
let bgTime = 0;
function drawBackground() {
  bgTime += 0.002;

  const grad = ctx.createLinearGradient(
    0,
    h * 0.5 + Math.sin(bgTime) * 200,
    w,
    h * 0.5 + Math.cos(bgTime) * 200
  );

  grad.addColorStop(0, "#0b0f1a");
  grad.addColorStop(0.5, "#12203a");
  grad.addColorStop(1, "#0b0f1a");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

/* ================= UNIVERSE CORE ================= */
let particles = [];
const MAX_PARTICLES = 300;

class Particle {
  constructor(x, y, deep = false) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * (deep ? 3 : 1.5);
    this.vy = (Math.random() - 0.5) * (deep ? 3 : 1.5);
    this.life = 1;
    this.size = deep ? 4 : 2 + Math.random() * 2;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= 0.003;
    this.vx *= 0.99;
    this.vy *= 0.99;
  }

  draw() {
    ctx.fillStyle = `rgba(170,190,255,${this.life})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* ================= FOCUS ZONE ================= */
let focusX = w / 2;
let focusY = h / 2;

function spawn(count, deep = false) {
  for (let i = 0; i < count; i++) {
    particles.push(
      new Particle(
        focusX + (Math.random() - 0.5) * 140,
        focusY + (Math.random() - 0.5) * 140,
        deep
      )
    );
  }

  if (particles.length > MAX_PARTICLES) {
    particles.splice(0, particles.length - MAX_PARTICLES);
  }
}

/* ================= CONNECTION LINES ================= */
function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 90) {
        ctx.strokeStyle = `rgba(140,170,255,${0.15 - dist / 600})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

/* ================= MAIN ANIMATION LOOP ================= */
let driftAngle = 0;

function animate() {
  drawBackground();

  driftAngle += 0.002;
  particles.forEach(p => {
    p.vx += Math.cos(driftAngle) * 0.0008;
    p.vy += Math.sin(driftAngle) * 0.0008;
  });

  drawConnections();

  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.update();
    p.draw();
  });

  requestAnimationFrame(animate);
}
animate();

/* ================= INPUT INTERACTIONS ================= */
document.querySelectorAll("input").forEach(input => {

  input.addEventListener("focus", () => {
    const r = input.getBoundingClientRect();
    focusX = r.left + r.width / 2;
    focusY = r.top + r.height / 2;
  });

  input.addEventListener("input", () => {
    if (input.type === "password") {
      spawn(4, true);
    } else {
      spawn(2);
    }
  });

  input.addEventListener("keydown", e => {
    if (e.key === "Backspace") {
      particles.forEach(p => {
        p.life -= 0.05;
        p.vx *= 0.6;
        p.vy *= 0.6;
      });
    }
  });
});

/* ================= IDLE BACKGROUND FLOW ================= */
setInterval(() => {
  if (particles.length < 40) {
    spawn(1);
  }
}, 1200);

/* ================= LOGIN / SIGNUP TOGGLE ================= */
let isSignup = false;

const card = document.querySelector(".auth-card");
const nameInput = document.getElementById("name");
const title = document.getElementById("formTitle");
const toggle = document.getElementById("toggleForm");
const submitBtn = document.getElementById("submit");

nameInput.style.display = "none";

toggle.addEventListener("click", () => {
  isSignup = !isSignup;

  if (isSignup) {
    nameInput.style.display = "block";
    title.innerText = "Create Your Universe";
    toggle.innerText = "Already have an account? Login";
    submitBtn.innerText = "Create Universe";
    spawn(20, true);
  } else {
    nameInput.style.display = "none";
    title.innerText = "Login to Your Universe";
    toggle.innerText = "New here? Create account";
    submitBtn.innerText = "Enter Universe";
    spawn(10);
  }
});

/* ================= SUBMIT + THANK YOU ================= */
function showThankYou() {
  card.innerHTML = `
    <h2>Thank You</h2>
    <p style="margin-top:10px;font-size:14px;">
      ${isSignup ? "Your universe has been created." : "Welcome back to your universe."}
    </p>
  `;
  spawn(50, true);
}

function resetFormUI() {
  card.innerHTML = `
    <h2 id="formTitle">${isSignup ? "Create Your Universe" : "Login to Your Universe"}</h2>
    <input type="text" id="name" placeholder="Name" style="display:${isSignup ? "block" : "none"}">
    <input type="email" id="email" placeholder="Email">
    <input type="password" id="password" placeholder="Password">
    <button id="submit">${isSignup ? "Create Universe" : "Enter Universe"}</button>
    <p class="toggle" id="toggleForm">
      ${isSignup ? "Already have an account? Login" : "New here? Create account"}
    </p>
  `;
  particles.length = 0;
}

document.addEventListener("click", e => {
  if (e.target && e.target.id === "submit") {
    showThankYou();
    setTimeout(resetFormUI, 2500);
  }
});
/* ================= AUTO DEMO AUTOMATION ================= */

function typeText(input, text, speed = 120, callback) {
  let i = 0;
  input.focus();

  const interval = setInterval(() => {
    input.value += text[i];
    input.dispatchEvent(new Event("input"));
    i++;

    if (i >= text.length) {
      clearInterval(interval);
      if (callback) setTimeout(callback, 400);
    }
  }, speed);
}

function runDemo() {
  // force signup mode
  if (!isSignup) toggle.click();

  setTimeout(() => {
    typeText(
      document.getElementById("name"),
      "Prashant",
      120,
      () => {
        typeText(
          document.getElementById("email"),
          "demo@universe.com",
          90,
          () => {
            typeText(
              document.getElementById("password"),
              "••••••••",
              140,
              () => {
                setTimeout(() => {
                  document.getElementById("submit").click();
                }, 600);
              }
            );
          }
        );
      }
    );
  }, 600);
}

/* auto start demo */
setTimeout(runDemo, 1200);

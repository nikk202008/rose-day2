/* URL CUSTOMIZATION */
const params = new URLSearchParams(window.location.search);
const name = params.get("name") || "Someone Special";
const msg = params.get("msg") || "You make my world brighter every day 💖";

document.getElementById("customText").innerText = Dear ${name},\n\n${msg};

/* Typing */
const text = "A rose for you… because you deserve something beautiful 🌹";
let i = 0;

function typeText() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeText, 60);
  }
}

/* Start */
function startExperience() {
  document.querySelector(".start-btn").style.display = "none";
  document.getElementById("card").classList.remove("hidden");
  document.getElementById("music").play();
  typeText();
}

/* Open letter */
function openLetter() {
  document.getElementById("letter").classList.remove("hidden");
}

/* Share */
function share() {
  navigator.share({
    title: "A Rose For You 🌹",
    text: "Someone made this just for you 💖",
    url: window.location.href
  });
}

/* Falling roses */
const roses = document.querySelector(".roses");
for (let i = 0; i < 30; i++) {
  const r = document.createElement("span");
  r.innerHTML = "🌹";
  r.style.left = Math.random() * 100 + "vw";
  r.style.fontSize = 14 + Math.random() * 24 + "px";
  r.style.animationDuration = 6 + Math.random() * 6 + "s";
  roses.appendChild(r);
}
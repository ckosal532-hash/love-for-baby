// កែឈ្មោះនៅទីនេះ
const CONFIG = {
  toName: "មនុស្សពិសេស",       // ឈ្មោះអ្នកទទួល
  fromName: "Someone who cares" // ឈ្មោះអ្នកផ្ញើ
};

document.getElementById("toName").textContent = CONFIG.toName;
document.getElementById("fromName").textContent = CONFIG.fromName;

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const success = document.getElementById("success");
const heartsLayer = document.querySelector(".floating-hearts");

// ប៊ូតុង NO រត់គេចពេល Mouse ឬម្រាមដៃខិតទៅជិត
function escapeNoButton() {
  const margin = 18;
  const buttonWidth = noBtn.offsetWidth || 100;
  const buttonHeight = noBtn.offsetHeight || 48;
  const maxX = Math.max(margin, window.innerWidth - buttonWidth - margin);
  const maxY = Math.max(margin, window.innerHeight - buttonHeight - margin);

  noBtn.style.position = "fixed";
  noBtn.style.left = (margin + Math.random() * (maxX - margin)) + "px";
  noBtn.style.top = (margin + Math.random() * (maxY - margin)) + "px";
  noBtn.style.zIndex = "20";
}

noBtn.addEventListener("mouseenter", escapeNoButton);
noBtn.addEventListener("touchstart", (event) => {
  event.preventDefault();
  escapeNoButton();
}, { passive: false });
noBtn.addEventListener("focus", escapeNoButton);
window.addEventListener("resize", () => {
  if (noBtn.style.position === "fixed") escapeNoButton();
});

yesBtn.addEventListener("click", () => {
  success.classList.remove("hidden");
  burstHearts(34);
});

document.getElementById("againBtn").addEventListener("click", () => {
  success.classList.add("hidden");
});

function burstHearts(count) {
  const symbols = ["💗", "💕", "💖", "❤️", "💘"];
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (16 + Math.random() * 24) + "px";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";
    heart.style.animationDelay = (Math.random() * .8) + "s";
    heartsLayer.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}

// បេះដូងអណ្តែតជាបន្តបន្ទាប់នៅផ្ទៃខាងក្រោយ
setInterval(() => {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = ["♡", "💗", "💕"][Math.floor(Math.random() * 3)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (14 + Math.random() * 16) + "px";
  heart.style.animationDuration = (7 + Math.random() * 5) + "s";
  heartsLayer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}, 650);

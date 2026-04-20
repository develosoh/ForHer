const dialogues = [
  "Hey you...",
  "Was I able to make you smile?",
  "Will you remember me from time to time?",
  "My affections and wishes have not changed...",
  "but one word from you will silence me forever.",
  "If, however, your feelings have changed...",
  "I will have to tell you:",
  "you have bewitched me, body and soul...",
  "and I Love................."
];

const backgrounds = [
  "url('your-lie-in-april-3840x3070-21018.jpg')",
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(to right, #f093fb 0%, #f5576c 100%)",
  "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f5576c 100%)"
];

let currentDialogue = 0;
let backgroundIndex = 0;
let dialogueComplete = false;
let finalDialogueShown = false;

function startSite() {
  document.getElementById("dialog").style.display = "none";
  document.getElementById("main").classList.remove("hidden");

  const music = document.getElementById("bgMusic");
  music.volume = 0.5;
  music.play();

  showDialogue();
  generateFireflies();
  startRain();
  startPetals();

  document.addEventListener("click", spawnMemory);
}

/* 💬 Dialogue system */
function showDialogue() {
  const quote = document.getElementById("quote");
  const bg = document.querySelector(".bg");

  if (!finalDialogueShown) {
    quote.classList.remove("hidden");

    // Reset animation so the text fades in cleanly
    quote.classList.remove("dialogue-pop");
    void quote.offsetWidth;
    quote.classList.add("dialogue-pop");

    quote.textContent = dialogues[currentDialogue];

    if (currentDialogue === dialogues.length - 1) {
      finalDialogueShown = true;
    } else {
      currentDialogue += 1;
    }
  } else {
   
    quote.classList.add("hidden");
    bg.style.background = "url('css/your-lie-in-april-3840x2160-21021.jpg') no-repeat center/cover";
    bg.style.backgroundSize = "cover";
    bg.style.backgroundPosition = "center";

    dialogueComplete = true;
    finalDialogueShown = false;
    currentDialogue = 0;
  }
}

/* 🎨 Background changer */
function changeBackground() {
  const bg = document.querySelector(".bg");
  backgroundIndex = (backgroundIndex + 1) % backgrounds.length;
  bg.style.background = backgrounds[backgroundIndex];
  bg.style.backgroundSize = "cover";
  bg.style.backgroundPosition = "center";
}

/* Click to change dialogue */
document.addEventListener("click", () => {
  showDialogue();
});

/* ✨ Memory bubbles */
function spawnMemory(e) {
  const bubble = document.createElement("div");
  bubble.className = "memory";

  bubble.style.left = e.clientX + "px";
  bubble.style.top = e.clientY + "px";

  document.body.appendChild(bubble);

  setTimeout(() => bubble.remove(), 2000);
}

/* 🟡 Fireflies */
function generateFireflies() {
  const container = document.querySelector(".fireflies");

  for (let i = 0; i < 30; i++) {
    let f = document.createElement("span");
    f.style.left = Math.random() * 100 + "%";
    f.style.top = Math.random() * 100 + "%";
    f.style.animationDuration = (Math.random() * 6 + 4) + "s";
    container.appendChild(f);
  }
}

/* 🌧️ Rain */
function startRain() {
  const canvas = document.getElementById("rainCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let drops = [];

  for (let i = 0; i < 250; i++) {
    drops.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      length: Math.random() * 20,
      speed: Math.random() * 4 + 3
    });
  }

  function drawRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(255,255,255,0.15)";

    drops.forEach(d => {
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x, d.y + d.length);
      ctx.stroke();

      d.y += d.speed;
      if (d.y > canvas.height) {
        d.y = -20;
        d.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(drawRain);
  }

  drawRain();
}

/* 🌸 Petals */
function startPetals() {
  setInterval(() => {
    let petal = document.createElement("div");
    petal.className = "petal";

    petal.style.left = Math.random() * window.innerWidth + "px";

    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), 6000);
  }, 300);
}
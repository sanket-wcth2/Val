/* ===== BACKGROUND MUSIC ===== */
const bgMusic = document.getElementById("bg-music");
let musicStarted = false;

/* ===== MUSIC SETUP (FIXED) ===== */
document.addEventListener("DOMContentLoaded", () => {
  const bgMusic = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");

  let musicStarted = false;

  // Start music on first user interaction
  document.addEventListener("click", function startMusicOnce() {
    if (!musicStarted) {
      bgMusic.volume = 0.4;
      bgMusic.play().catch(() => {});
      musicBtn.textContent = "🔈";
      musicStarted = true;
    }
    document.removeEventListener("click", startMusicOnce);
  });

  // Toggle music
  musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
      bgMusic.play();
      musicBtn.textContent = "🔈";
    } else {
      bgMusic.pause();
      musicBtn.textContent = "🔊";
    }
  });

  // OPTIONAL: expose for Yes button
  window.bgMusic = bgMusic;
});

const slides = [
  { image: "images/ananya-1.jpg", text: "Ananya ❤️" },
  { image: "images/ananya-2.jpg", text: "It has only been 81 days, yet my heart knows you." },
  { image: "images/together-1.jpg", text: "Finding you feels rarer than the All Blue." },
  { image: "images/together-2.jpg", text: "I don't know what storms await us…" },
  { image: "images/together-3.jpg", text: "But with you, I feel brave." },
  { image: "images/forever.jpg", text: "Will you walk beside me, always?" }
];

let step = 0;
let noClicks = 0;
const maxNoClicks = 5;

const img = document.getElementById("slide-image");
const text = document.getElementById("slide-text");
const nextBtn = document.getElementById("next-btn");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const finalMsg = document.getElementById("final-message");

/* Next slide */
nextBtn.addEventListener("click", () => {

  // 🔊 Start music ONLY on first Continue click
  if (!musicStarted) {
    bgMusic.volume = 0.4;
    bgMusic.play().catch(() => {});
    musicStarted = true;
  }

  step++;
  img.src = slides[step].image;
  text.innerText = slides[step].text;

  if (step === slides.length - 1) {
    nextBtn.classList.add("hidden");
    yesBtn.classList.remove("hidden");
    noBtn.classList.remove("hidden");
    resetButtonSizes();
  }
});

/* No button click */
noBtn.addEventListener("click", () => {
  noClicks++;
  
  if (noClicks === 1) {
    noBtn.classList.add("shrink");
    yesBtn.classList.add("grow");
  } else if (noClicks === 2) {
    noBtn.classList.remove("shrink");
    noBtn.classList.add("shrink-more");
    yesBtn.classList.remove("grow");
    yesBtn.classList.add("grow-more");
  } else if (noClicks === 3) {
    noBtn.classList.remove("shrink-more");
    noBtn.classList.add("shrink-vanish");
    yesBtn.classList.remove("grow-more");
    yesBtn.classList.add("grow-big");
  } else if (noClicks === 4) {
    noBtn.classList.remove("shrink-vanish");
    noBtn.classList.add("shrink-gone");
    yesBtn.classList.remove("grow-big");
    yesBtn.classList.add("grow-huge");
  } else if (noClicks >= maxNoClicks) {
    noBtn.style.display = "none";
    text.innerText = "Nice try! But my heart only knows 'Yes' 😉\nWill you walk beside me, always?";
  }
  
  const funMessages = ["Are you sure?", "Really sure?", "Think again!", "Last chance!", "Okay, I'll make it easy..."];
  if (noClicks <= funMessages.length) {
    noBtn.innerText = funMessages[noClicks - 1];
  }
});

/* Yes button click - CORRECTED */
yesBtn.addEventListener("click", () => {
  // Remove any transform classes first
  const shrinkClasses = ["shrink", "shrink-more", "shrink-vanish", "shrink-gone"];
  const growClasses = ["grow", "grow-more", "grow-big", "grow-huge"];
  
  shrinkClasses.forEach(cls => noBtn.classList.remove(cls));
  growClasses.forEach(cls => yesBtn.classList.remove(cls));
  
  // Reset transforms
  noBtn.style.transform = "";
  yesBtn.style.transform = "";
  
  // Hide everything
  img.classList.add("hidden");
  text.classList.add("hidden");
  yesBtn.classList.add("hidden");
  noBtn.classList.add("hidden");
  
  // Show final message
  finalMsg.classList.remove("hidden");
});

/* Floating hearts */
const heartsContainer = document.querySelector(".hearts");
for (let i = 0; i < 7; i++) {
  const heart = document.createElement("span");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.animationDelay = Math.random() * 5 + "s";
  heartsContainer.appendChild(heart);
}

/* Helper function */
function resetButtonSizes() {
  noClicks = 0;
  noBtn.style.display = "inline-block";
  noBtn.innerText = "No";
  
  const shrinkClasses = ["shrink", "shrink-more", "shrink-vanish", "shrink-gone"];
  const growClasses = ["grow", "grow-more", "grow-big", "grow-huge"];
  
  shrinkClasses.forEach(cls => noBtn.classList.remove(cls));
  growClasses.forEach(cls => yesBtn.classList.remove(cls));
  
  // Reset inline styles
  noBtn.style.transform = "";
  yesBtn.style.transform = "";
  noBtn.style.opacity = "";
  yesBtn.style.opacity = "";
}

/* Initialize Lucide icons */
lucide.createIcons();

/* Surprise button logic */
const surpriseBtn = document.getElementById("surprise-btn");
const hugSlide = document.getElementById("hug-slide");

surpriseBtn.addEventListener("click", () => {
  finalMsg.classList.add("hidden");
  hugSlide.classList.remove("hidden");
});

const openSurprise = document.getElementById("openSurprise");
const toast = document.getElementById("toast");
const floatingLayer = document.getElementById("floatingLayer");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function makeHearts(amount = 18) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 22) + "px";
    heart.style.animationDuration = (3.5 + Math.random() * 3) + "s";
    floatingLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }
}

openSurprise.addEventListener("click", () => {
  makeHearts(28);
  document.getElementById("intro").scrollIntoView({ behavior: "smooth" });
  showToast("A little world, made just for you ♡");
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("show"));
});

const modal = document.getElementById("photoModal");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
document.querySelectorAll(".photo-card").forEach(card => {
  card.addEventListener("click", () => {
    const image = card.querySelector("img");
    modalImage.src = image.src;
    modalCaption.textContent = card.querySelector(".photo-caption").textContent;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});
function closePhoto() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("closeModal").addEventListener("click", closePhoto);
modal.addEventListener("click", event => { if (event.target === modal) closePhoto(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closePhoto(); });

const letter = document.getElementById("letterText");
const originalLetter = letter.textContent;
document.getElementById("revealLetter").addEventListener("click", () => {
  letter.textContent = "";
  let index = 0;
  const timer = setInterval(() => {
    letter.textContent += originalLetter[index] || "";
    index++;
    if (index >= originalLetter.length) clearInterval(timer);
  }, 18);
});

document.getElementById("yesButton").addEventListener("click", () => {
  document.getElementById("answerMessage").textContent = "Best answer. I'd pick you in every lifetime. ♡";
  makeHearts(35);
});

setInterval(() => {
  if (document.visibilityState === "visible") {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = "♡";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = "14px";
    heart.style.animationDuration = "6s";
    floatingLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 6500);
  }
}, 1800);


// Anniversary countdown: 1 January 2026
const anniversaryDate = new Date(2026, 0, 1);
function updateAnniversaryCountdown() {
  const today = new Date();
  const start = new Date(anniversaryDate.getFullYear(), anniversaryDate.getMonth(), anniversaryDate.getDate());
  const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const daysTogether = Math.max(0, Math.floor((now - start) / 86400000));
  let next = new Date(today.getFullYear(), 0, 1);
  if (next <= now) next = new Date(today.getFullYear() + 1, 0, 1);
  const daysLeft = Math.ceil((next - now) / 86400000);
  const daysEl = document.getElementById("daysTogether");
  const nextEl = document.getElementById("nextAnniversary");
  if (daysEl) daysEl.textContent = daysTogether.toLocaleString();
  if (nextEl) nextEl.textContent = daysLeft.toLocaleString();
}
updateAnniversaryCountdown();

// Background music. Add your own licensed audio file at assets/our-song.mp3.
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

if (music && musicToggle) {
  musicToggle.addEventListener("click", async () => {
    if (music.paused) {
      try {
        await music.play();
        musicToggle.innerHTML = '♫ <span>Music on</span>';
        showToast("A little soundtrack for us ♡");
      } catch (error) {
        showToast("Add your song as assets/our-song.mp3 first.");
      }
    } else {
      music.pause();
      musicToggle.innerHTML = '♫ <span>Music off</span>';
    }
  });
}

// Special Places
const specialPlaces = [
  {
    name: "Our first meeting",
    note: "Where our story began ❤️",
    query: "Reliance Trends, Sambalpur, Odisha, India"
  },
  {
    name: "Our favourite spot",
    note: "A place that feels like ours ❤️",
    query: "Hotel SR Paark, Kavali, Andhra Pradesh, India"
  },
  {
    name: "A special adventure",
    note: "A memory we will keep ❤️",
    query: "Bhubaneswar, Odisha, India"
  }
];

const placesList = document.getElementById("placesList");

if (placesList) {
  placesList.innerHTML = "";

  specialPlaces.forEach(place => {
    const item = document.createElement("div");
    item.className = "place-item";

    const details = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = place.name;

    const note = document.createElement("small");
    note.textContent = place.note;

    details.append(title, note);

    const link = document.createElement("a");
    link.href =
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(place.query);

    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Find on map ↗";

    item.append(details, link);
    placesList.appendChild(item);
  });
}

// Secret notes and virtual gift
const reveal = document.getElementById("surpriseReveal");
const giftBox = document.getElementById("giftBox");
const secretOne = document.getElementById("secretOne");
const secretTwo = document.getElementById("secretTwo");

if (reveal && giftBox && secretOne && secretTwo) {

  giftBox.addEventListener("click", () => {
    reveal.textContent =
      "🎁 Your gift is a promise: more spontaneous dates, more laughter, more adventures, and a lifetime of choosing you, Riya. Love, Sourav. ♡";

    makeHearts(18);
  });

  secretOne.addEventListener("click", () => {
    reveal.textContent =
      "Riya… even on the most ordinary days, you are still my favourite place. ♡";
  });

  secretTwo.addEventListener("click", () => {
    reveal.textContent =
      "A little secret: I still get happy just thinking about all the memories we have yet to make, specially our wedding";
  });

} else {
  console.error("Surprise elements are missing from index.html");
}
// ===================================================================
// DATA & CONFIGURATION
// ===================================================================

// Date ideas data
const dateIdeas = [
  {
    icon: "🌄",
    title: "Sunrise Together",
    description:
      "Wake up early, grab a coffee, and watch the sunrise and  just us no one else.",
  },
  {
    icon: "🌇",
    title: "Sunset Together",
    description:
      "Wake up early, grab a coffee, and watch the sunrise and  just us no one else.",
  },
  {
    icon: "🍝",
    title: "Dinner Date",
    description:
      "Your favorite restaurant anywhere and my attention is on you.",
  },
  {
    icon: "🌉",
    title: "Night Walk",
    description:
      "Long Walk with good you, talking about everything, and nothing.",
  },
  {
    icon: "🎬",
    title: "Movie Night",
    description:
      "You can pick the movie, my arms will around you, and endless snacks.",
  },
  {
    icon: "☕",
    title: "Cafe Morning",
    description:
      "Cozy cafe, warm drinks, deep conversations, and beautiful moments.",
  },
  {
    icon: "🎨",
    title: "Art & Creativity",
    description:
      "Painting, pottery, or just being silly together creating something.",
  },
  {
    icon: "🌸",
    title: "Nature Walk",
    description:
      "A peaceful walk in the park, holding hands, no rush, just relaxing.",
  },
  {
    icon: "🎵",
    title: "Sing & Dance",
    description:
      "A soft soothing music, dancing together, and sharing our favorite songs.",
  },
];

// Memory carousel data
// TODO: Replace these with your actual image paths and captions
const memoryData = [
  {
    image: "first_date.jpg",
    caption: "💕 Our First Date",
    message:
      "The day everything changed - I knew you were special from the first moment. Your smile made my heart skip a beat.",
  },
  {
    image: "handshake_bond.jpg",
    caption: "🤝 Our Bond",
    message:
      "From a simple handshake to holding hands forever. This is where our journey began, and I wouldn't change a thing.",
  },
  {
    image: "together_bond.jpg",
    caption: "💑 Together Forever",
    message:
      "Every moment with you is my favorite moment. You and me, that's how it should always be. Forever grateful for us.",
  },
];

// Playlist data - Your Valentine's Special Playlist with Spotify Embeds
const playlistData = [
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    spotifyEmbed:
      "https://open.spotify.com/embed/track/0tgVpDi06FyKpA1z0VMD4v?si=dc66830213f046ff",
    cover: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
  },
  {
    title: "Until I Fond You",
    artist: "Stephen Sanchez",
    spotifyEmbed:
      "https://open.spotify.com/embed/track/1Y3LN4zO1Edc2EluIoSPJN?si=a04ae1073f17419d",
    cover: "https://i.scdn.co/image/ab67616d0000b2737e1eeb0d7cc374a168369c80",
  },
  {
    title: "Arz Kiya Hai",
    artist: "Anuv Jain",
    spotifyEmbed:
      "https://open.spotify.com/embed/track/1bMkimTb47umgNP6xCi4A1?si=2a8c4206355a4c83",
    cover: "https://i.scdn.co/image/ab67616d0000b273879e9318cb9f4e05ee552ac9",
  },
  {
    title: "A Thousand Years",
    artist: "Christina Perry",
    spotifyEmbed:
      "https://open.spotify.com/embed/track/6lanRgr6wXibZr8KgzXxBl?si=974611bb4e4f4dd1",
    cover: "https://i.scdn.co/image/ab67616d00001e02be82d6249e8d09657835004f",
  },
  {
    title: "Somewhere only We Know",
    artist: "Rhianne",
    spotifyEmbed:
      "https://open.spotify.com/embed/track/1avbaACTs8QOtkAVD5YIiT?si=0e747b489cf34d5d",
    cover: "https://i.scdn.co/image/ab67616d00001e02b5a3d8cb4ee0b8565f66b3c9",
  },
];

// Reasons I love you - Keep it short and sweet
// TODO: Customize with your own specific reasons
let reasonsList = [
  "The way you smile when you see me 😊",
  "How you laugh at my silly jokes 😂",
  "Your cute morning voice 💝",
  "When you get excited about little things ✨",
  "Your amazing hugs that feel like home 🤗",
  "The sparkle in your eyes when you're happy 💫",
  "How you always know what I need 💕",
  "Your adorable sleepy face 😴",
  "The way you hold my hand 🤝",
  "How you make everything better 🌟",
];

// Random cute messages for YES modal
const cuteMessages = [
  "You + me = forever together 💕",
  "Yay! Officially mine now, no returns! 😘",
  "I knew you couldn't resist me 😌",
  "Best decision ever, meri jaan! 🥰",
  "Aww baby, you made me so happy! 💖",
];

// YES button progressive messages
const yesButtonMessages = [
  "YES 😊",
  "Come on baby 😇",
  "You know you want to 💖",
  "Please mere bacha? 🥺",
  "Just say yes na 🙏",
  "I'm waiting for you... 😌",
  "You're mine already 💕",
  "Don't make me wait 🥰",
];

// ===================================================================
// STATE VARIABLES
// ===================================================================
let noAttempts = 0;
let yesScaleLevel = 1;
let currentYesMessageIndex = 0;
let currentSlide = 0;
let currentSongIndex = 0;

// ===================================================================
// INITIALIZATION
// ===================================================================
document.addEventListener("DOMContentLoaded", function () {
  initFloatingHearts();
  initCursorSparkles();
  initProgressBar();
  generateDateCards();
  generateCarousel();
  generatePlaylist();
  generateReasons();

  // NO button stays in place - no initialization needed

  // Event Listeners
  document.getElementById("yesBtn").addEventListener("click", handleYesClick);
  document.getElementById("noBtn").addEventListener("click", handleNoClick);
  document
    .getElementById("noBtn")
    .addEventListener("touchstart", handleNoTouch);
  document.getElementById("changeMindbtn").addEventListener("click", () => {
    closeModal("modalYes");
    openModal("modalNoTakebacks");
  });
  document.getElementById("continueBtn").addEventListener("click", () => {
    closeModal("modalYes");
    document.getElementById("mainContent").classList.add("visible");
    document.getElementById("secretSurpriseBtn").classList.add("visible");

    // Animate sections
    setTimeout(() => animateSections(), 300);
  });
  document.getElementById("backToFunBtn").addEventListener("click", () => {
    closeModal("modalNoTakebacks");
    document.getElementById("mainContent").classList.add("visible");
    document.getElementById("secretSurpriseBtn").classList.add("visible");

    // Animate sections
    setTimeout(() => animateSections(), 300);
  });

  // Load Tenor embed script
  if (!document.querySelector('script[src="https://tenor.com/embed.js"]')) {
    const tenorScript = document.createElement("script");
    tenorScript.type = "text/javascript";
    tenorScript.async = true;
    tenorScript.src = "https://tenor.com/embed.js";
    document.body.appendChild(tenorScript);
  }
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
});

// ===================================================================
// FLOATING HEARTS
// ===================================================================
function initFloatingHearts() {
  const container = document.getElementById("floatingHearts");
  const heartEmojis = ["💖", "💕", "💗", "💓", "💝", "❤️", "💘"];

  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent =
      heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = Math.random() * 10 + 10 + "s";
    heart.style.animationDelay = Math.random() * 5 + "s";
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 20000);
  }, 2000);
}

// ===================================================================
// CURSOR SPARKLES
// ===================================================================
function initCursorSparkles() {
  if (window.matchMedia("(hover: none)").matches) return; // Skip on touch devices

  const customCursor = document.getElementById("customCursor");
  const sparkleContainer = document.getElementById("sparkleContainer");
  let sparkles = [];

  // Move custom cursor
  document.addEventListener("mousemove", (e) => {
    customCursor.style.left = e.pageX + "px";
    customCursor.style.top = e.pageY + "px";

    // Create sparkle trail (throttled)
    if (Math.random() > 0.7) {
      // Only create sparkle 30% of the time
      const sparkle = document.createElement("div");
      sparkle.className = "cursor-sparkle";
      sparkle.style.left = e.pageX + "px";
      sparkle.style.top = e.pageY + "px";
      sparkleContainer.appendChild(sparkle);
      sparkles.push(sparkle);

      // Fade out and remove
      setTimeout(() => {
        sparkle.style.opacity = "0";
      }, 100);

      setTimeout(() => {
        sparkle.remove();
        sparkles = sparkles.filter((s) => s !== sparkle);
      }, 600);

      // Limit number of sparkles
      if (sparkles.length > 15) {
        sparkles[0].remove();
        sparkles.shift();
      }
    }
  });
}

// ===================================================================
// PROGRESS BAR
// ===================================================================
function initProgressBar() {
  const progressBar = document.getElementById("progressBar");

  window.addEventListener("scroll", () => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollPercentage =
      (scrollTop / (documentHeight - windowHeight)) * 100;

    progressBar.style.width = scrollPercentage + "%";
  });
}

// ===================================================================
// THEME TOGGLE
// ===================================================================
function toggleTheme() {
  const body = document.body;
  const themeToggle = document.getElementById("themeToggle");
  const currentTheme = body.getAttribute("data-theme");

  if (currentTheme === "light") {
    body.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️ Light Mode";
  } else {
    body.setAttribute("data-theme", "light");
    themeToggle.textContent = "🌙 Dark Mode";
  }
}

// ===================================================================
// YES/NO BUTTON LOGIC
// ===================================================================
function handleYesClick() {
  // Show modal
  openModal("modalYes");

  // Show random cute message
  const randomMessage =
    cuteMessages[Math.floor(Math.random() * cuteMessages.length)];
  document.getElementById("randomLine").textContent = randomMessage;

  // Trigger confetti
  createConfetti();

  // Don't auto-close - let user control with button
  // Modal stays open until user clicks continue or change mind button
}

function handleNoClick(e) {
  e.preventDefault();
  growYesButton();
}

function handleNoHover() {
  // No hover action - button stays in place
}

function handleNoTouch(e) {
  e.preventDefault();
  growYesButton();
}

function growYesButton() {
  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");

  noAttempts++;

  // Shake NO button to show it was clicked
  noBtn.classList.add("shake");
  setTimeout(() => noBtn.classList.remove("shake"), 300);

  // Grow YES button
  yesScaleLevel += 0.15;
  yesBtn.style.transform = `scale(${yesScaleLevel})`;

  // Change YES button text progressively
  if (currentYesMessageIndex < yesButtonMessages.length - 1) {
    currentYesMessageIndex++;
    yesBtn.textContent = yesButtonMessages[currentYesMessageIndex];
  }
}

// ===================================================================
// MODAL FUNCTIONS
// ===================================================================
function openModal(modalId) {
  document.getElementById(modalId).classList.add("active");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove("active");

  // Stop and reset any videos in the modal
  const videos = modal.querySelectorAll("video");
  videos.forEach((video) => {
    video.pause();
    video.currentTime = 0; // Reset to beginning
  });
}

// ===================================================================
// CONFETTI
// ===================================================================
function createConfetti() {
  const colors = ["#ec4899", "#a855f7", "#f472b6", "#c084fc", "#fbbf24"];
  const confettiCount = 100;

  for (let i = 0; i < confettiCount; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "%";
      confetti.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 0.5 + "s";
      confetti.classList.add("active");
      document.body.appendChild(confetti);

      setTimeout(() => confetti.remove(), 3000);
    }, i * 20);
  }
}

// ===================================================================
// ANIMATE SECTIONS
// ===================================================================
function animateSections() {
  const sections = document.querySelectorAll(".section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
        }
      });
    },
    { threshold: 0.1 },
  );

  sections.forEach((section) => observer.observe(section));
}

// ===================================================================
// GENERATE DATE CARDS
// ===================================================================
function generateDateCards() {
  const grid = document.getElementById("dateGrid");

  dateIdeas.forEach((date) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
                    <div class="card-icon">${date.icon}</div>
                    <h3 class="card-title">${date.title}</h3>
                    <p class="card-description">${date.description}</p>
                    <button class="card-btn" onclick="pickDate('${date.title}')">Pick this</button>
                `;
    grid.appendChild(card);
  });
}

function pickDate(title) {
  showToast(`${title} saved 💘`);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

// ===================================================================
// SECRET NOTE
// ===================================================================
function revealSecret() {
  const lockIcon = document.getElementById("lockIcon");
  const secretContent = document.getElementById("secretContent");

  lockIcon.style.display = "none";
  secretContent.classList.add("revealed");
}

// ===================================================================
// CAROUSEL
// ===================================================================
function generateCarousel() {
  const track = document.getElementById("carouselTrack");

  memoryData.forEach((memory) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    slide.innerHTML = `
                    <div class="carousel-image" style="position: relative; overflow: hidden; box-shadow: 0 15px 40px rgba(236, 72, 153, 0.3); border: 3px solid rgba(236, 72, 153, 0.2);">
                        <img src="${memory.image}" alt="Memory" style="width: 100%; height: 100%; object-fit: cover; border-radius: 15px;">
                    </div>
                    <h3 style="color: var(--primary-pink); font-size: 1.5rem; margin: 1rem 0 0.5rem 0; font-weight: 700;">${memory.caption}</h3>
                    <p class="carousel-caption" style="font-size: 1.05rem; line-height: 1.6; font-style: italic; color: var(--text-light);">${memory.message}</p>
                `;
    track.appendChild(slide);
  });
}

function nextSlide() {
  const track = document.getElementById("carouselTrack");
  const totalSlides = memoryData.length;

  currentSlide = (currentSlide + 1) % totalSlides;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function prevSlide() {
  const track = document.getElementById("carouselTrack");
  const totalSlides = memoryData.length;

  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// ===================================================================
// MUSIC PLAYER
// ===================================================================
function generatePlaylist() {
  const playlist = document.getElementById("playlist");

  playlistData.forEach((song, index) => {
    const container = document.createElement("div");
    container.className = "spotify-embed-container";

    container.innerHTML = `
                    <div class="song-header">
                        <div class="song-number">${index + 1}</div>
                        <div class="song-header-info">
                            <div class="song-title">${song.title}</div>
                            <div class="song-artist">${song.artist}</div>
                        </div>
                    </div>
                    <iframe 
                        style="border-radius:12px" 
                        src="${song.spotifyEmbed}?utm_source=generator&theme=0" 
                        width="100%" 
                        height="152" 
                        frameborder="0" 
                        allowfullscreen="" 
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                        loading="lazy">
                    </iframe>
                `;

    playlist.appendChild(container);
  });
}

// ===================================================================
// REASONS
// ===================================================================
function generateReasons() {
  const container = document.getElementById("reasonsContainer");
  container.innerHTML = "";

  reasonsList.forEach((reason) => {
    const chip = document.createElement("div");
    chip.className = "reason-chip";
    chip.textContent = reason;
    container.appendChild(chip);
  });
}

function shuffleReasons() {
  // Shuffle array
  for (let i = reasonsList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [reasonsList[i], reasonsList[j]] = [reasonsList[j], reasonsList[i]];
  }

  // Regenerate with smooth animation
  const container = document.getElementById("reasonsContainer");
  const chips = container.querySelectorAll(".reason-chip");

  // Fade out with stagger
  chips.forEach((chip, index) => {
    setTimeout(() => {
      chip.style.opacity = "0";
      chip.style.transform = "translateY(-30px) scale(0.8)";
    }, index * 30);
  });

  setTimeout(
    () => {
      generateReasons();
      const newChips = container.querySelectorAll(".reason-chip");

      // Fade in with stagger
      newChips.forEach((chip, index) => {
        chip.style.opacity = "0";
        chip.style.transform = "translateY(30px) scale(0.8)";
        chip.style.transition = "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)";

        setTimeout(() => {
          chip.style.opacity = "1";
          chip.style.transform = "translateY(0) scale(1)";
        }, index * 40);
      });
    },
    chips.length * 30 + 200,
  );
}

// ===================================================================
// SECRET SURPRISE
// ===================================================================
function activateSecretSurprise() {
  createConfetti();
  openModal("modalSecretSurprise");
}

function downloadCoupon() {
  const couponText = `
═══════════════════════════════════
        💝 LOVE COUPON 💝
═══════════════════════════════════

Good for: One amazing date of your choice!

Valid: Forever ♾️

Redeemable by: My Valentine

Terms: Must be used with love and joy

═══════════════════════════════════
        Made with ❤️
═══════════════════════════════════
            `;

  const blob = new Blob([couponText], { type: "text/plain" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "love_coupon.txt";
  a.click();
  window.URL.revokeObjectURL(url);

  showToast("Coupon downloaded! 💖");
}

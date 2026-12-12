const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openLetter");
const letterSection = document.getElementById("letter");

function openEnvelope() {
  envelope.classList.add("open");
  window.setTimeout(() => letterSection.scrollIntoView({ behavior: "smooth" }), 450);
}
envelope.addEventListener("click", openEnvelope);
openButton.addEventListener("click", openEnvelope);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "PAUSE OUR SONG";
      musicToggle.classList.add("playing");
    } catch (error) {
      musicLabel.textContent = "ADD YOUR SONG";
    }
  } else {
    music.pause();
    musicLabel.textContent = "PLAY OUR SONG";
    musicToggle.classList.remove("playing");
  }
});

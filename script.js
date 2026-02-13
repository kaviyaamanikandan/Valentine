const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

const question = document.getElementById("question");
const story = document.getElementById("story");
const gallery = document.getElementById("gallery");

const slides = document.querySelectorAll(".text-slide");
const nextSlideBtn = document.querySelector(".next-slide");

let currentSlide = 0;

/* NO button teasing */
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

/* YES button */
yesBtn.addEventListener("click", () => {
  question.classList.add("hidden");
  story.classList.remove("hidden");
  slides[0].classList.add("active");
});

/* Slide navigation */
nextSlideBtn.addEventListener("click", () => {
  slides[currentSlide].classList.remove("active");
  currentSlide++;

  if (currentSlide < slides.length) {
    slides[currentSlide].classList.add("active");
  } else {
    story.classList.add("hidden");
    gallery.classList.remove("hidden");
  }
});

/* Floating hearts */
function createHeart() {
  const heart = document.createElement("span");
  heart.innerHTML = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 3 + Math.random() * 3 + "s";
  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 300);

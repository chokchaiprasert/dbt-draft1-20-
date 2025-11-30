const track = document.getElementById("track");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const dotsBox = document.getElementById("dots");

const slides = Array.from(track.children);
let index = 0;

// Create dots
slides.forEach((_, i) => {
    const b = document.createElement("button");
    if (i === 0) b.classList.add("active");
    dotsBox.appendChild(b);
});
const dots = Array.from(dotsBox.children);

// Change slide
function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(d => d.classList.remove("active"));
    dots[index].classList.add("active");
}

// Buttons
next.onclick = () => goTo(index + 1);
prev.onclick = () => goTo(index - 1);

// Dot click
dots.forEach((dot, i) => {
    dot.onclick = () => goTo(i);
});

// Auto play
setInterval(() => {
    goTo(index + 1);
}, 6000);

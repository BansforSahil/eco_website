// ══ CAROUSEL ══
const track = document.getElementById('carouselTrack');
const slides = Array.from(track.querySelectorAll('.carousel-slide'));
const total = slides.length;
let current = 1;
let isAnimating = false;

// ✅ Clone first and last slide for smooth infinite loop
const firstClone = slides[0].cloneNode(true);
const lastClone = slides[total - 1].cloneNode(true);
track.appendChild(firstClone);   // clone of first goes at END
track.insertBefore(lastClone, slides[0]); // clone of last goes at START

// Start at position 1 (skip the cloned last slide at position 0)
track.style.transition = 'none';
track.style.transform = `translateX(-${current * 100}%)`;

function goTo(index) {
  if (isAnimating) return;  // ✅ prevents fast clicking getting stuck
  isAnimating = true;

  current = index;
  track.style.transition = 'transform 0.8s ease-in-out';
  track.style.transform = `translateX(-${current * 100}%)`;

  setTimeout(() => {
    // ✅ If reached clone of first at the end — snap to real first
    if (current === total + 1) {
      track.style.transition = 'none';
      current = 1;
      track.style.transform = `translateX(-${current * 100}%)`;
    }
    // ✅ If reached clone of last at the start — snap to real last
    if (current === 0) {
      track.style.transition = 'none';
      current = total;
      track.style.transform = `translateX(-${current * 100}%)`;
    }
    isAnimating = false;
  }, 800); // must match transition duration
}

document.getElementById('nextBtn').addEventListener('click', () => goTo(current + 1));
document.getElementById('prevBtn').addEventListener('click', () => goTo(current - 1));

// Auto-play every 6 seconds
setInterval(() => goTo(current + 1), 6000);



// ══ BOTTOM SCROLL STRIP ══
const strip = document.getElementById('scrollStrip');
const scrollAmt = 1500;

document.getElementById('scrollLeft').addEventListener('click', () => {
  strip.scrollLeft -= scrollAmt;
});
document.getElementById('scrollRight').addEventListener('click', () => {
  strip.scrollLeft += scrollAmt;
});
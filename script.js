document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelector(".slides");
  const images = document.querySelectorAll(".slides img");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  let index = 0;
  const total = images.length;
  let slideInterval;

  // Function to show specific slide
  function showSlide(n) {
    index = (n + total) % total;
    slides.style.transform = `translateX(-${index * 100}%)`;
  }

  // Auto slide function
  function startAutoSlide() {
    slideInterval = setInterval(() => {
      showSlide(index + 1);
    }, 60000); // 1 minute interval
  }

  // Stop + Restart Auto Slide
  function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
  }

  // Manual Buttons
  prev.addEventListener("click", () => {
    showSlide(index - 1);
    resetAutoSlide();
  });

  next.addEventListener("click", () => {
    showSlide(index + 1);
    resetAutoSlide();
  });

  // Initialize
  showSlide(0);
  startAutoSlide();
});

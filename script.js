const cards = document.querySelectorAll(".work-card");

cards.forEach(card => {
  const iframe = card.querySelector(".video-frame");
  const videoSrc = card.getAttribute("data-video");

  // Hover → autoplay muted
  card.addEventListener("mouseenter", () => {
    iframe.src = videoSrc + "?autoplay=1&mute=1";
  });

  // Leave → stop video
  card.addEventListener("mouseleave", () => {
    iframe.src = "";
  });

  // Click → play with sound
  card.addEventListener("click", () => {
    iframe.src = videoSrc + "?autoplay=1";
  });
});


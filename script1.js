const sliderRail = document.getElementById("sliderRail");
const prevBtn = document.getElementById("slidePrev");
const nextBtn = document.getElementById("slideNext");
const dotsContainer = document.getElementById("sliderDots");

const slideItems = Array.from(document.querySelectorAll(".mobile-slide"));
let activeSlide = 2; // "How will you use Runner Pro?" starts centered

function renderSlideOrder(targetIdx) {
  activeSlide = (targetIdx + slideItems.length) % slideItems.length;

  // Trigger a smooth slide-in pulse on the rail
  sliderRail.style.transform = "translateX(8px)";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      sliderRail.style.transform = "translateX(0px)";
    });
  });

  // Rotate slides so the selected screen moves smoothly into the center spotlight
  const total = slideItems.length;
  const ordered = [];
  for (let offset = -1; offset <= total - 2; offset++) {
    const idx = (activeSlide + offset + total) % total;
    ordered.push(slideItems[idx]);
  }

  ordered.forEach((slideEl) => {
    const isCurrent = Number(slideEl.dataset.idx) === activeSlide;
    slideEl.classList.toggle("is-active", isCurrent);
    sliderRail.appendChild(slideEl);
  });

  Array.from(dotsContainer.children).forEach((dot, idx) => {
    dot.classList.toggle("active", idx === activeSlide);
  });
}

slideItems.forEach((slideEl, idx) => {
  const dot = document.createElement("button");
  dot.className = `s-dot${idx === activeSlide ? " active" : ""}`;
  dot.setAttribute("aria-label", `View screen ${idx + 1}`);
  dot.addEventListener("click", () => renderSlideOrder(idx));
  dotsContainer.appendChild(dot);

  slideEl.addEventListener("click", () => {
    renderSlideOrder(Number(slideEl.dataset.idx));
  });
});

prevBtn?.addEventListener("click", () => renderSlideOrder(activeSlide - 1));
nextBtn?.addEventListener("click", () => renderSlideOrder(activeSlide + 1));

renderSlideOrder(activeSlide);

document.getElementById("requestNowBtn")?.addEventListener("click", (e) => {
  e.preventDefault();
  alert("Connect this button to your delivery booking form or modal.");
});
function slider(track, dotsBox, prev, next, delay) {
  const total = track.children.length;
  if (total < 2) return;

  const box = track.parentElement;
  const dots = [];
  let position = 1;
  let busy = false;
  let timer;

  track.prepend(track.children[total - 1].cloneNode(true));
  track.append(track.children[1].cloneNode(true));

  function move(to) {
    position = to;
    track.style.transform = `translateX(-${position * 100}%)`;
    const current = (position - 1 + total) % total;
    dots.forEach((dot, n) => dot.classList.toggle("active", n === current));
  }

  function jump(to) {
    track.style.transition = "none";
    move(to);
    void track.offsetHeight;
    track.style.transition = "";
  }

  function slide(to) {
    if (busy) return;
    busy = true;
    move(to);
  }

  function stop() {
    clearInterval(timer);
  }

  function start() {
    stop();
    if (delay) {
      timer = setInterval(() => slide(position + 1), delay);
    }
  }

  function go(to) {
    slide(to);
    if (!box.matches(":hover")) start();
  }

  track.addEventListener("transitionend", (e) => {
    if (e.target !== track) return;
    if (position === 0) jump(total);
    if (position === total + 1) jump(1);
    busy = false;
  });

  for (let i = 0; i < total; i++) {
    const dot = document.createElement("span");
    dot.addEventListener("click", () => go(i + 1));
    dotsBox.appendChild(dot);
    dots.push(dot);
  }

  prev.addEventListener("click", () => go(position - 1));
  next.addEventListener("click", () => go(position + 1));
  box.addEventListener("mouseenter", stop);
  box.addEventListener("mouseleave", start);

  jump(1);
  start();
}

document.querySelectorAll(".hack-carousel").forEach((carousel, i) => {
  slider(
    carousel.querySelector(".carousel-track"),
    carousel.querySelector(".carousel-dots"),
    carousel.querySelector(".left"),
    carousel.querySelector(".right"),
    4000 + i * 700
  );
});

const cert = document.querySelector(".cert-carousel-wrapper");
slider(
  cert.querySelector(".cert-track"),
  document.querySelector(".cert-dots"),
  cert.querySelector(".cert-arrow.left"),
  cert.querySelector(".cert-arrow.right"),
  5000
);
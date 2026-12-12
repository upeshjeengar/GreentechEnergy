const $ = (s) => document.querySelector(s);
const menu = $("#menu");
function toggle(open) {
  $("nav").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggle(!$("nav").classList.contains("open"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $("nav").classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("header")) toggle(false);
});
function slider(root, count, render) {
  let index = 0;
  function move(step) {
    index = (index + step + count) % count;
    render(index);
  }
  root.querySelector('[aria-label="Previous photo"]').onclick = () => move(-1);
  root.querySelector('[aria-label="Next photo"]').onclick = () => move(1);
  root.onkeydown = (e) => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  };
  return (i) => {
    index = i;
    move(0);
  };
}
if ($(".hero")) {
  const slides = [
    ["2p", "Panel rows beneath clouds"],
    [7, "Aerial view of a rooftop solar installation"],
    [14, "Solar panels across a factory complex"],
    [6, "Solar array on a red industrial building"],
    [3, "Long parallel rooftop arrays"],
  ];
  const pick = slider($(".hero"), slides.length, (i) => {
    $(".hero img").src =
      "assets/" + slides[i][0] + (i ? "-large.webp" : ".webp");
    $(".hero img").alt = slides[i][1];
    $(".hero output").value = "0" + (i + 1);
    $("progress").value = i + 1;
    $(".hero").classList.toggle("aerial", i !== 0);
    document
      .querySelectorAll(".previews button")
      .forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    if (moving())
      gsap.fromTo(
        $(".hero>img"),
        { opacity: 0.4 },
        { opacity: 1, duration: 0.5, overwrite: "auto" },
      );
  });
  document
    .querySelectorAll(".previews button")
    .forEach((b, i) => (b.onclick = () => pick(i)));
}
const photos = [...document.querySelectorAll(".zoom")];
const modal = $("dialog");
const show = slider(modal, photos.length, (i) => {
  const image = photos[i].firstElementChild;
  const viewer = $("dialog img");
  viewer.src = image.src;
  const original = new Image();
  original.onload = () => {
    if (modal.open && $("dialog a").href === original.src)
      viewer.src = original.src;
  };
  original.src = photos[i].href;
  if (moving())
    gsap.fromTo(
      $("dialog img"),
      { scale: 0.92, opacity: 0.35 },
      { scale: 1, opacity: 1, duration: 0.32, overwrite: true },
    );
  $("dialog img").alt = image.alt;
  $("dialog a").href = photos[i].href;
  $("dialog output").value = i + 1 + " / " + photos.length;
});
photos.forEach(
  (a, i) =>
    (a.onclick = (e) => {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      show(i);
      modal.showModal();
    }),
);
$("dialog button").onclick = () => closeViewer();
modal.onclick = (e) => {
  if (e.target === modal) closeViewer();
};
const form = $("form");
if (form)
  form.onsubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const msg =
      "Hello Greentech Energy, I would like a quote for " +
      data.service +
      ".\n" +
      data.person +
      "\n" +
      data.phone +
      "\n" +
      data.message;
    location.href =
      "https://wa.me/916375792684?text=" + encodeURIComponent(msg);
  };
const preference = matchMedia("(prefers-reduced-motion: reduce)");
const pause = $(".motion");
document.body.append(pause);
const moving = () =>
  !preference.matches &&
  !document.body.classList.contains("paused") &&
  window.gsap;
function closeViewer() {
  if (!moving()) return modal.close();
  gsap.to(modal, {
    opacity: 0,
    scale: 0.94,
    duration: 0.2,
    overwrite: true,
    onComplete() {
      modal.close();
      gsap.set(modal, { clearProps: "opacity,transform" });
    },
  });
}
modal.oncancel = (e) => {
  e.preventDefault();
  closeViewer();
};
let start;
modal.addEventListener("touchstart", (e) => {
  start = e.touches.length === 1 ? e.touches[0] : null;
});
modal.addEventListener("touchend", (e) => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX,
    dy = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy))
    modal
      .querySelector(
        dx < 0 ? '[aria-label="Next photo"]' : '[aria-label="Previous photo"]',
      )
      .click();
  start = null;
});
const sticky = () => $("header").classList.toggle("solid", scrollY > 40);
sticky();
addEventListener("scroll", sticky, { passive: true });
const stages = [...document.querySelectorAll(".stages button")];
stages.forEach((button, i) => {
  button.onclick = () => {
    stages.forEach((b) => b.setAttribute("aria-pressed", b === button));
    $(".stages i").style.left = 10 + i * 20 + "%";
    $(".track").scrollTo({
      left:
        button.offsetLeft +
        button.offsetWidth / 2 -
        $(".track").clientWidth / 2,
      behavior: moving() ? "smooth" : "instant",
    });
    $(".readout h3").textContent = button.textContent.split(" / ")[1];
    $(".readout p").textContent = button.dataset.copy;
    if (moving())
      gsap.fromTo(
        $(".readout>div"),
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, overwrite: true },
      );
  };
  button.onkeydown = (e) => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const next = stages[(i + (e.key === "ArrowRight" ? 1 : 4)) % 5];
    next.focus({ preventScroll: true });
    next.click();
  };
});
photos.forEach((a) => {
  a.onpointermove = (e) => {
    if (!moving() || e.pointerType !== "mouse") return;
    const box = a.getBoundingClientRect();
    a.style.setProperty(
      "--rx",
      (0.5 - (e.clientY - box.top) / box.height) * 6 + "deg",
    );
    a.style.setProperty(
      "--ry",
      ((e.clientX - box.left) / box.width - 0.5) * 6 + "deg",
    );
  };
  a.onpointerleave = () => {
    a.style.removeProperty("--rx");
    a.style.removeProperty("--ry");
  };
});
let context;
function animate() {
  context?.revert();
  if (!moving() || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  context = gsap.context(() => {
    for (const heading of document.querySelectorAll("h1,h2")) {
      const original = heading.innerHTML;
      const words = [];
      function split(node) {
        for (const part of [...node.childNodes]) {
          if (part.nodeType === 1) split(part);
          else if (part.nodeType === 3) {
            const fragments = part.textContent.split(/(\s+)/).map((word) => {
              if (!word.trim()) return document.createTextNode(word);
              let span = document.createElement("span");
              span.style.display = "inline-block";
              span.textContent = word;
              words.push(span);
              return span;
            });
            part.replaceWith(...fragments);
          }
        }
      }
      split(heading);
      gsap.from(words, {
        y: 20,
        opacity: 0,
        duration: 0.68,
        stagger: 0.055,
        ease: "power3.out",
        delay: heading.closest(".hero") ? 0.52 : 0,
        scrollTrigger: { trigger: heading, start: "top 98%", once: true },
      });
      if (words[0]?.textContent === "8+") {
        const n = { value: 0 };
        gsap.to(n, {
          value: 8,
          duration: 1.25,
          onUpdate: () => (words[0].textContent = Math.round(n.value) + "+"),
          scrollTrigger: { trigger: heading, start: "top 89%", once: true },
        });
      }

      heading.dataset.original = original;
    }
    for (const block of document.querySelectorAll(
      "section:not(.hero) .row, .cards, .grid, .readout, .partners",
    )) {
      gsap.from(block, {
        opacity: 0,
        y: 28,
        scale: 0.985,
        duration: 0.7,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: block, start: "top 97%", once: true },
      });
    }
    if ($(".hero"))
      gsap.to($(".hero>img"), {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: $(".hero"),
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    for (const img of document.querySelectorAll(".row img"))
      gsap.fromTo(
        img,
        { yPercent: -3 },
        {
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    return () =>
      document.querySelectorAll("[data-original]").forEach((h) => {
        h.innerHTML = h.dataset.original;
        delete h.dataset.original;
      });
  });
}
pause.onclick = () => {
  const stopped = document.body.classList.toggle("paused");
  pause.textContent = stopped ? "▶" : "Ⅱ";
  pause.setAttribute("aria-label", stopped ? "Resume motion" : "Pause motion");
  animate();
};
preference.addEventListener("change", animate);
document.fonts.ready.then(animate);

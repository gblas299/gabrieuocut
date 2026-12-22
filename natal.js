/* Promoção de Natal: liga a decoração, o vídeo de abertura e o preço até 31/12/2026, 23h59 de Brasília. */
(() => {
  "use strict";
  const COUPON = "NATAL1099";  // cupom da Kiwify: só no plano mensal, com data final 31/12/2026
  if (Date.now() >= Date.parse("2027-01-01T00:00:00-03:00")) return;
  const page = document.documentElement;
  page.classList.add("natal");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-cupom]").forEach((link) => { link.href += `?coupon=${COUPON}`; });
    const film = document.querySelector(".natal-filme");
    const video = film.querySelector("video");
    const sound = film.querySelector(".natal-som");

    const label = () => { sound.textContent = video.ended ? "Ver de novo" : video.muted ? "Ligar o som" : "Desligar o som"; };
    const open = (withSound) => {
      film.showModal();
      video.currentTime = 0;
      video.muted = !withSound;  // os navegadores só deixam começar sozinho sem som
      video.play().catch(() => { video.controls = true; });
      label();
    };
    sound.addEventListener("click", () => {
      if (video.ended || video.muted) {  // quem liga o som quer ouvir desde o começo
        video.currentTime = 0;
        video.muted = false;
        video.play();
      } else {
        video.muted = true;
      }
      label();
    });
    video.addEventListener("ended", label);
    video.addEventListener("click", () => { video.paused ? video.play() : video.pause(); });
    film.addEventListener("close", () => video.pause());
    film.addEventListener("click", (event) => { if (event.target === film) film.close(); });
    film.querySelectorAll("[data-fecha]").forEach((item) => item.addEventListener("click", () => film.close()));
    document.querySelector(".natal-ver").addEventListener("click", () => open(true));

    // Abre sozinho uma vez por visita; não abre para quem pediu menos movimento ou economia de dados.
    let seen = false;
    try { seen = sessionStorage.getItem("natal-visto") === "1"; sessionStorage.setItem("natal-visto", "1"); } catch { /* navegador sem armazenamento */ }
    if (!seen && !calm && !(navigator.connection && navigator.connection.saveData)) open(false);

    // Neve leve só no topo da página, parada quando não está à vista.
    const canvas = document.querySelector(".natal-neve");
    if (calm) return;
    const pen = canvas.getContext("2d");
    let flakes = [], running = false, last = 0;
    const size = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      flakes = Array.from({ length: Math.min(90, Math.round(canvas.width / 14)) }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: 1 + Math.random() * 2.4, s: 18 + Math.random() * 38, w: Math.random() * 6.3
      }));
    };
    const step = (now) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      pen.clearRect(0, 0, canvas.width, canvas.height);
      pen.fillStyle = "rgba(255,255,255,.75)";
      for (const f of flakes) {
        f.y += f.s * dt;
        if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
        pen.beginPath();
        pen.arc(f.x + Math.sin(now / 1400 + f.w) * 12, f.y, f.r, 0, 6.3);
        pen.fill();
      }
      requestAnimationFrame(step);
    };
    size();
    addEventListener("resize", size);
    new IntersectionObserver(([entry]) => {
      const start = entry.isIntersecting && !running;
      running = entry.isIntersecting;
      if (start) { last = performance.now(); requestAnimationFrame(step); }
    }).observe(canvas);
  });
})();

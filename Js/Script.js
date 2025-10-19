// Carrusel básico
(() => {
  const rutas = [
    "IMG/Coming soon.png",
    "IMG/Coming soon.png",
    "IMG/Coming soon.png"
  ];
  const altText = [
    "Área del restaurante 1",
    "Área del restaurante 2",
    "Área del restaurante 3"
  ];

  const img  = document.getElementById("slide");
  const prev = document.querySelector(".carrusel .prev");
  const next = document.querySelector(".carrusel .next");
  const dots = Array.from(document.querySelectorAll(".paginacion button"));
  let i = 0;

  function actualizar(){
    img.src = rutas[i];
    img.alt = altText[i];
    dots.forEach((d,idx)=>d.classList.toggle("activo", idx===i));
  }
  function anterior(){ i = (i - 1 + rutas.length) % rutas.length; actualizar(); }
  function siguiente(){ i = (i + 1) % rutas.length; actualizar(); }

  prev.addEventListener("click", anterior);
  next.addEventListener("click", siguiente);

  dots.forEach(d => d.addEventListener("click", e => {
    i = Number(e.currentTarget.dataset.i);
    actualizar();
  }));

  document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") anterior();
    if (e.key === "ArrowRight") siguiente();
  });

  // Swipe en móvil
  let startX = null;
  img.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive:true });
  img.addEventListener("touchmove", e => {
    if (startX === null) return;
    const dx = e.touches[0].clientX - startX;
    if (Math.abs(dx) > 40){ dx > 0 ? anterior() : siguiente(); startX = null; }
  }, { passive:true });
})();

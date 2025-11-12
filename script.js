// efecto suave de brillo al pasar el ratón por los títulos
document.querySelectorAll("h2").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    el.style.textShadow = "0 0 20px #ff7ae0";
  });
  el.addEventListener("mouseleave", () => {
    el.style.textShadow = "none";
  });
});


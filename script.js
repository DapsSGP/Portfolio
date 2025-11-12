// efecto suave de brillo al pasar el ratón por los títulos
document.querySelectorAll("h2").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    el.style.textShadow = "0 0 20px #ff7ae0";
  });
  el.addEventListener("mouseleave", () => {
    el.style.textShadow = "none";
  });
});

// ✨ Efecto de partículas mágicas al mover el ratón
document.addEventListener("mousemove", (e) => {
  const sparkle = document.createElement("span");
  sparkle.className = "sparkle";
  sparkle.style.left = e.pageX + "px";
  sparkle.style.top = e.pageY + "px";
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1000);
});

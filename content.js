(function() {
  const banner = document.createElement("div");
  banner.className = "warning-produccion";
  banner.innerText = "⚠️ WARNING: TE ENCUENTRAS EN EL ENTORNO DE PRODUCCIÓN ⚠️";
  document.body.prepend(banner);
})();
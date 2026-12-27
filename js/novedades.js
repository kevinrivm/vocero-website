/* Copiar el mensaje para el agente. Si el navegador no deja, lo selecciona. */
(function () {
  "use strict";
  var btn = document.getElementById("copiarPrompt");
  var msg = document.getElementById("promptFork");
  var estado = document.getElementById("copiarEstado");
  if (!btn || !msg) return;
  var texto = btn.textContent;
  var avisar = function (t, voz) {
    btn.textContent = t;
    estado.textContent = voz;
    setTimeout(function () { btn.textContent = texto; estado.textContent = ""; }, 2400);
  };
  btn.addEventListener("click", function () {
    var copia = navigator.clipboard ? navigator.clipboard.writeText(msg.textContent) : Promise.reject();
    copia.then(function () {
      avisar("¡Copiado!", "Mensaje copiado");
    }).catch(function () {
      window.getSelection().selectAllChildren(msg);
      avisar("Usa Ctrl+C", "Mensaje seleccionado, cópialo con Ctrl+C");
    });
  });
})();

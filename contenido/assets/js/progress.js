/* ============================================================
   progress.js — progreso en localStorage (Griego III)
   Clave: "g3:semana-N:completed"
   Evento: CustomEvent("lesson:completed", { detail: { id, semana } })
   La plataforma puede escucharlo en la ventana contenedora (mismo
   origen) o en el iframe si se sirve desde el mismo dominio.
   ============================================================ */
(function (global) {
  "use strict";

  var PREFIJO = "g3:";

  function clave(id) { return PREFIJO + id + ":completed"; }

  function estaCompleta(id) {
    try {
      return global.localStorage.getItem(clave(id)) === "true";
    } catch (e) { return false; } /* file:// o iframe sin acceso */
  }

  function marcarCompleta(id, semana) {
    try {
      global.localStorage.setItem(clave(id), "true");
    } catch (e) { /* modo degradado: seguimos con el evento */ }
    global.dispatchEvent(new CustomEvent("lesson:completed", {
      detail: { id: id, semana: semana || id, paquete: "Griego III · Filipenses" }
    }));
  }

  function desmarcar(id) {
    try { global.localStorage.removeItem(clave(id)); } catch (e) {}
  }

  /* Enlaza un botón "Marcar como completada" de una lección */
  function initBoton(id, semana, btn) {
    if (!btn) return;
    function pintar() {
      if (estaCompleta(id)) {
        btn.closest(".lesson-cierre").classList.add("completada");
      }
    }
    btn.addEventListener("click", function () {
      marcarCompleta(id, semana);
      pintar();
    });
    pintar();
  }

  /* Resumen de avance (útil para la plataforma) */
  function resumen(totalSemanas) {
    var out = [];
    for (var n = 1; n <= (totalSemanas || 16); n++) {
      if (estaCompleta("semana-" + n)) out.push(n);
    }
    return { completadas: out, total: totalSemanas || 16 };
  }

  global.G3Progreso = {
    clave: clave,
    estaCompleta: estaCompleta,
    marcarCompleta: marcarCompleta,
    desmarcar: desmarcar,
    initBoton: initBoton,
    resumen: resumen
  };
})(window);

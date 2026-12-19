/* ============================================================
   quiz-engine.js — motor reutilizable de quizzes (Griego III)
   Uso:
     QuizEngine.render({ cont: elemento, preguntas: [
       { t: "Pregunta", o: ["a","b","c","d"], r: 0, e: "explicación" }
     ]});
   Feedback inmediato, puntuación final y botón Reintentar.
   ============================================================ */
(function (global) {
  "use strict";

  function barajar(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function escapar(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render(opts) {
    var cont = opts.cont;
    var preguntas = opts.preguntas || [];
    if (!cont || !preguntas.length) return;

    var aciertos = 0;
    var respondidas = 0;

    cont.innerHTML = "";
    cont.setAttribute("aria-label", "Autoevaluación de la lección");

    preguntas.forEach(function (q, qi) {
      var bloque = document.createElement("div");
      bloque.className = "qz-bloque";

      var titulo = document.createElement("p");
      titulo.className = "qz-pregunta";
      titulo.innerHTML = (qi + 1) + ". " + escapar(q.t);
      bloque.appendChild(titulo);

      var lista = document.createElement("ul");
      lista.className = "qz-opciones";
      // Barajar opciones, recordando cuál era la correcta
      var orden = barajar(q.o.map(function (txt, idx) { return { txt: txt, ok: idx === q.r }; }));
      orden.forEach(function (op) {
        var li = document.createElement("li");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.innerHTML = escapar(op.txt);
        btn.addEventListener("click", function () {
          if (lista.dataset.respondida === "1") return;
          lista.dataset.respondida = "1";
          respondidas++;
          if (op.ok) {
            aciertos++;
            btn.classList.add("correcta");
          } else {
            btn.classList.add("incorrecta");
            // Resaltar la correcta
            orden.forEach(function (o2, k) {
              if (o2.ok) lista.children[k].firstChild.classList.add("correcta");
            });
          }
          Array.prototype.forEach.call(lista.querySelectorAll("button"), function (b) {
            b.disabled = true;
          });
          var fb = document.createElement("div");
          fb.className = "qz-feedback";
          fb.setAttribute("role", "status");
          fb.innerHTML = (op.ok ? "✔ Correcto. " : "✘ Incorrecto. ") + escapar(q.e || "");
          bloque.appendChild(fb);
          if (respondidas === preguntas.length) finalizar();
        });
        li.appendChild(btn);
        lista.appendChild(li);
      });
      bloque.appendChild(lista);
      cont.appendChild(bloque);
    });

    function finalizar() {
      var res = document.createElement("div");
      res.className = "qz-resumen";
      var pct = Math.round((aciertos / preguntas.length) * 100);
      var msg = pct === 100 ? "¡Excelente! Dominas el contenido de la semana."
              : pct >= 60 ? "Bien. Revisa las preguntas falladas antes del examen seccional."
              : "Te recomendamos releer la lección y repasar el vocabulario.";
      res.innerHTML = "Puntuación: <strong>" + aciertos + " / " + preguntas.length +
        "</strong> (" + pct + "%).<br>" + msg;
      var btnRe = document.createElement("button");
      btnRe.type = "button";
      btnRe.textContent = "Reintentar";
      btnRe.addEventListener("click", function () { render(opts); });
      res.appendChild(document.createElement("br"));
      res.appendChild(btnRe);
      cont.appendChild(res);
      if (typeof opts.alFinalizar === "function") opts.alFinalizar(pct);
    }
  }

  global.QuizEngine = { render: render, barajar: barajar, escapar: escapar };
})(window);

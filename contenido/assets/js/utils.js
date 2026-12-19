/* ============================================================
   utils.js — helpers compartidos (Griego III)
   ============================================================ */
(function (global) {
  "use strict";

  /* Barajar una copia del arreglo (Fisher–Yates) */
  function shuffle(arr) {
    var a = Array.prototype.slice.call(arr);
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* Normalizar texto: minúsculas, sin acentos/diacríticos.
     Sirve para validaciones tolerantes (griego o español). */
  function normalizar(s) {
    return String(s == null ? "" : s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")   /* diacríticos latinos y griegos */
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  /* Escapar HTML para inserción segura */
  function escaparHTML(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Guardar / leer resultado de actividad: clave "g3:actividad:<nombre>" */
  function guardarActividad(nombre, datos) {
    try {
      global.localStorage.setItem(
        "g3:actividad:" + nombre,
        JSON.stringify(Object.assign({ fecha: new Date().toISOString() }, datos))
      );
    } catch (e) { /* almacenamiento no disponible */ }
  }

  function leerActividad(nombre) {
    try { return JSON.parse(global.localStorage.getItem("g3:actividad:" + nombre)); }
    catch (e) { return null; }
  }

  global.G3Utils = {
    shuffle: shuffle,
    normalizar: normalizar,
    escaparHTML: escaparHTML,
    guardarActividad: guardarActividad,
    leerActividad: leerActividad
  };
})(window);

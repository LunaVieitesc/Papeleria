"use strict";

const formulario = document.getElementById("formulario-contacto");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const producto = document.getElementById("producto").value;

  if (!nombre || !email) {
    mensaje.textContent = "Completa los campos obligatorios.";
    return;
  }

  mensaje.textContent = `¡Gracias, ${nombre}! Hemos recibido tu consulta sobre ${producto}. (Demo local)`;
  formulario.reset();
});

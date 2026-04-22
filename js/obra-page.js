(function () {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const obra = id ? getObraById(id) : OBRAS[0];
  const container = document.getElementById("contenidoObra");

  if (!obra) {
    container.innerHTML = "<p>Obra no encontrada.</p>";
    return;
  }

  document.title = obra.nombre + " - SubArt";
  let currentPrice = obra.precio;

  container.innerHTML =
    '<img src="' +
    obra.imagen +
    '" alt="' +
    obra.nombre +
    '" class="obra-image-large">' +
    "<h1>" +
    obra.nombre +
    "</h1>" +
    "<p>Artista: " +
    obra.artista +
    "</p>" +
    "<p>Estilo: " +
    obra.estilo +
    "</p>" +
    "<p>Año: " +
    obra.año +
    "</p>" +
    '<h2>Precio actual: $<span id="precioActual">' +
    currentPrice +
    "</span></h2>" +
    "<p>Tiempo restante: 2 días</p>" +
    '<div class="bid-buttons">' +
    '<button type="button" id="btnBid50">+50</button>' +
    '<button type="button" id="btnBid100">+100</button>' +
    '<button type="button" id="btnBid200">+200</button>' +
    "</div>" +
    '<div id="endBidWrap" class="end-bid-wrap" style="display:none">' +
    '<button type="button" id="btnEnd">End</button>' +
    "</div>" +
    "<h3>Descripción</h3>" +
    "<p>" +
    obra.descripcion +
    "</p>";

  const precioEl = document.getElementById("precioActual");
  const endBidWrap = document.getElementById("endBidWrap");

  function updatePrice() {
    precioEl.textContent = currentPrice;
  }

  function showEndButton() {
    endBidWrap.style.display = "block";
  }

  document.getElementById("btnBid50").addEventListener("click", function () {
    currentPrice += 50;
    updatePrice();
    showEndButton();
  });
  document.getElementById("btnBid100").addEventListener("click", function () {
    currentPrice += 100;
    updatePrice();
    showEndButton();
  });
  document.getElementById("btnBid200").addEventListener("click", function () {
    currentPrice += 200;
    updatePrice();
    showEndButton();
  });

  // Modal (contacto / finalizar)
  const modalOverlay = document.createElement("div");
  modalOverlay.id = "modalOverlay";
  modalOverlay.className = "modal-overlay";
  modalOverlay.innerHTML =
    '<div class="modal">' +
    '<h3 class="modal-title">Datos de contacto</h3>' +
    '<form id="formContacto" class="modal-form">' +
    '<label for="inputNombre">Nombre</label>' +
    '<input type="text" id="inputNombre" name="nombre" required placeholder="Tu nombre">' +
    '<label for="inputEmail">Email</label>' +
    '<input type="email" id="inputEmail" name="email" required placeholder="tu@email.com">' +
    '<label for="inputTelefono">Teléfono</label>' +
    '<input type="tel" id="inputTelefono" name="telefono" required placeholder="Tu teléfono">' +
    '<div class="modal-actions">' +
    '<button type="button" id="btnCancelar">Cancelar</button>' +
    '<button type="submit" id="btnEnviar">Enviar</button>' +
    "</div>" +
    "</form>" +
    "</div>";
  document.body.appendChild(modalOverlay);

  const form = document.getElementById("formContacto");
  const btnCancelar = document.getElementById("btnCancelar");
  const btnEnviar = document.getElementById("btnEnviar");

  document.getElementById("btnEnd").addEventListener("click", function () {
    modalOverlay.classList.add("is-open");
  });

  function closeModal() {
    modalOverlay.classList.remove("is-open");
  }

  btnCancelar.addEventListener("click", closeModal);

  modalOverlay.addEventListener("click", function (e) {
    if (e.target === modalOverlay) closeModal();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    closeModal();
    showNotification("Enviado exitosamente");
  });

  // Notification
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.setAttribute("aria-live", "polite");
  document.body.appendChild(notification);

  function showNotification(message) {
    notification.textContent = message;
    notification.classList.add("is-visible");
    setTimeout(function () {
      notification.classList.remove("is-visible");
    }, 3000);
  }
})();

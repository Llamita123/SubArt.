(function () {
  const destacadas = OBRAS.slice(0, 4);
  document.getElementById("destacadas").innerHTML = destacadas
    .map(
      (obra) => `
        <div class="card">
            <img src="${obra.imagen}" alt="${obra.nombre}" loading="lazy">
            <h3>${obra.nombre}</h3>
            <p>Artista: ${obra.artista}</p>
            <p>Precio: $${obra.precio}</p>
            <button onclick="location.href='obra.html?id=${obra.id}'">Ver detalle</button>
        </div>
    `
    )
    .join("");
})();

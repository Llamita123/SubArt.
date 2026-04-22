(function () {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const artista = id ? getArtistaById(parseInt(id, 10)) : ARTISTAS[0];
  const container = document.getElementById("contenidoArtista");

  if (artista) {
    document.title = artista.nombre + " - SubArt";
    const obrasArtista = OBRAS.filter((o) => o.artistaId === artista.id);
    const obrasHtml = obrasArtista.length
      ? obrasArtista
          .map(
            (o) => `
            <div class="card">
                <img src="${o.imagen}" alt="${o.nombre}" loading="lazy">
                <h3>${o.nombre}</h3>
                <p>Precio: $${o.precio}</p>
                <button onclick="location.href='obra.html?id=${o.id}'">Ver detalle</button>
            </div>
        `
          )
          .join("")
      : "<p>Sin obras en subasta por ahora.</p>";

    container.innerHTML = `
        <img src="${artista.imagen}" alt="${artista.nombre}" class="avatar-circle-200">
        <h1>${artista.nombre}</h1>
        <p>Estilo artístico: ${artista.estilo}</p>
        <p>${artista.bio}</p>
        <h2>Obras del artista</h2>
        <div class="grid">${obrasHtml}</div>
    `;
  } else {
    container.innerHTML = "<p>Artista no encontrado.</p>";
  }
})();

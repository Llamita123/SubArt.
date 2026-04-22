(function () {
  const grid = document.getElementById("gridArtistas");
  const searchArtista = document.getElementById("searchArtista");

  function renderArtistas(artistas) {
    grid.innerHTML = artistas
      .map(
        (a) => `
        <div class="card">
            <img src="${a.imagen}" alt="${a.nombre}" loading="lazy">
            <h3>${a.nombre}</h3>
            <p>Estilo: ${a.estilo}</p>
            <button onclick="location.href='artista.html?id=${a.id}'">Ver artista</button>
        </div>
    `
      )
      .join("");
  }

  searchArtista.addEventListener("keyup", () => {
    const filtro = searchArtista.value.toLowerCase();
    const list = ARTISTAS.filter(
      (a) =>
        a.nombre.toLowerCase().includes(filtro) ||
        a.estilo.toLowerCase().includes(filtro)
    );
    renderArtistas(list);
  });

  renderArtistas(ARTISTAS);
})();

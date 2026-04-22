(function () {
  const grid = document.getElementById("gridObras");
  const searchObra = document.getElementById("searchObra");
  const filterEstilo = document.getElementById("filterEstilo");

  function renderObras(obras) {
    grid.innerHTML = obras
      .map(
        (obra) => `
        <div class="card" data-nombre="${obra.nombre}" data-artista="${obra.artista}" data-estilo="${obra.estilo}" data-precio="${obra.precio}">
            <img src="${obra.imagen}" alt="${obra.nombre}" loading="lazy">
            <h3>${obra.nombre}</h3>
            <p>Artista: ${obra.artista}</p>
            <p>Precio: $${obra.precio}</p>
            <button onclick="location.href='obra.html?id=${obra.id}'">Ver detalle</button>
        </div>
    `
      )
      .join("");
  }

  function filtrar() {
    const filtro = searchObra.value.toLowerCase();
    const estilo = filterEstilo.value;
    const list = OBRAS.filter((o) => {
      const matchTexto =
        !filtro ||
        o.nombre.toLowerCase().includes(filtro) ||
        o.artista.toLowerCase().includes(filtro);
      const matchEstilo = !estilo || o.estilo === estilo;
      return matchTexto && matchEstilo;
    });
    renderObras(list);
  }

  searchObra.addEventListener("keyup", filtrar);
  filterEstilo.addEventListener("change", filtrar);
  renderObras(OBRAS);
})();

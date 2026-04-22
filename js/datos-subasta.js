/**
 * Datos de obras en subasta y artistas - SubArt
 * Imágenes desde Unsplash (uso permitido)
 */

const ARTISTAS = [
  { id: 1, nombre: "Sofia Ruiz", estilo: "Impresionismo", imagen: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop", bio: "Artista contemporánea enfocada en la exploración de la luz y el color." },
  { id: 2, nombre: "Carlos Vega", estilo: "Surrealismo", imagen: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop", bio: "Pintor surrealista con influencias del cine y la literatura." },
  { id: 3, nombre: "Elena Moreau", estilo: "Abstracto", imagen: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop", bio: "Exploradora del color y la forma en grandes formatos." },
  { id: 4, nombre: "Luca Benedetti", estilo: "Contemporáneo", imagen: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop", bio: "Artista multidisciplinar entre la pintura y la instalación." },
  { id: 5, nombre: "Marina Kostova", estilo: "Impresionismo", imagen: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop", bio: "Especialista en paisajes urbanos y atmósferas nocturnas." },
  { id: 6, nombre: "Theo Nakamura", estilo: "Minimalismo", imagen: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop", bio: "Minimalismo oriental y composición espacial." }
];

const OBRAS = [
  { id: 1, nombre: "Luz Interior", artistaId: 1, artista: "Sofia Ruiz", precio: 1200, imagen: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=600&fit=crop", estilo: "Impresionismo", año: 2023, descripcion: "Exploración visual de la interacción entre luz natural y emoción humana." },
  { id: 2, nombre: "Fragmentos", artistaId: 2, artista: "Carlos Vega", precio: 900, imagen: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=600&fit=crop", estilo: "Surrealismo", año: 2022, descripcion: "Composición onírica que une objetos cotidianos y paisajes imposibles." },
  { id: 3, nombre: "Amanecer en capas", artistaId: 1, artista: "Sofia Ruiz", precio: 1850, imagen: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=600&fit=crop", estilo: "Impresionismo", año: 2023, descripcion: "Capas de color que evocan el primer momento del día." },
  { id: 4, nombre: "Geometría del caos", artistaId: 3, artista: "Elena Moreau", precio: 2200, imagen: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=600&h=600&fit=crop", estilo: "Abstracto", año: 2024, descripcion: "Óleo abstracto donde el orden y el desorden dialogan." },
  { id: 5, nombre: "Paisaje de memoria", artistaId: 2, artista: "Carlos Vega", precio: 1500, imagen: "https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=600&h=600&fit=crop", estilo: "Surrealismo", año: 2022, descripcion: "Un lugar que solo existe en el recuerdo y en el cuadro." },
  { id: 6, nombre: "Sin título (serie azul)", artistaId: 3, artista: "Elena Moreau", precio: 950, imagen: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=600&h=600&fit=crop", estilo: "Abstracto", año: 2023, descripcion: "Serie dedicada al azul como emoción y espacio." },
  { id: 7, nombre: "Retrato en rojo", artistaId: 4, artista: "Luca Benedetti", precio: 3100, imagen: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&h=600&fit=crop", estilo: "Contemporáneo", año: 2024, descripcion: "Retrato contemporáneo con paleta limitada a rojos y sombras." },
  { id: 8, nombre: "Noche urbana", artistaId: 5, artista: "Marina Kostova", precio: 1680, imagen: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600&h=600&fit=crop", estilo: "Impresionismo", año: 2023, descripcion: "Ciudad al anochecer, luces y reflejos en la lluvia." },
  { id: 9, nombre: "Vacío blanco", artistaId: 6, artista: "Theo Nakamura", precio: 740, imagen: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600&h=600&fit=crop", estilo: "Minimalismo", año: 2023, descripcion: "Minimalismo que invita a habitar el espacio en blanco." },
  { id: 10, nombre: "Jardín secreto", artistaId: 5, artista: "Marina Kostova", precio: 1990, imagen: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=600&h=600&fit=crop", estilo: "Impresionismo", año: 2024, descripcion: "Un jardín que solo se revela al que mira con calma." }
];

function getArtistaById(id) {
  return ARTISTAS.find(a => a.id === id) || null;
}

function getObraById(id) {
  return OBRAS.find(o => o.id === parseInt(id, 10)) || null;
}

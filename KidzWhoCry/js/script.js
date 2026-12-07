/* Script - KidzWhoCry */

const LISTA_ALBUNS = [
  {
    id: "apenas-sentimentos",
    titulo: "Apenas Sentimentos",
    artista: "ydades",
    capa: "img/apenas-sentimentos.png",
    spotifyUrl: "https://open.spotify.com/intl-pt/album/5ev6xQE2DGVkDH5oyWCPQg?si=4DSxnz-URY-OlCftJ5z8KA"
  },
  {
    id: "eu-sonhei-com-um-anjo",
    titulo: "Eu Sonhei Com Um Anjo.",
    artista: "vini d yo",
    capa: "img/eu-sonhei-com-um-anjo.png",
    spotifyUrl: "https://open.spotify.com/intl-pt/album/6tA1RfHviNaJu8abXbwarP?si=4YR0civvQoWueE9cjsN9-A"
  },
  {
    id: "necrosis",
    titulo: "necrosis",
    artista: "BERNACHI",
    capa: "img/necrosis.png",
    spotifyUrl: "https://open.spotify.com/intl-pt/album/3K7Eve5qu6shxQ83uTiWxP?si=u8RErkQETEKZQolOBJ4gMw"
  },
  {
    id: "caixa-postal",
    titulo: "Caixa postal (vol.1)",
    artista: "ydades",
    capa: "img/caixa-postal.png",
    spotifyUrl: "https://open.spotify.com/intl-pt/album/2223YkFbdZNrzodL3Lhv6O?si=QIYnDFVtR1KnR_8v_iw5Ng"
  }
];

function renderizarPaginaAlbum() {
  const container = document.getElementById("album-detalhe");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const albumId = params.get("album");
  const album = LISTA_ALBUNS.find((item) => item.id === albumId) || LISTA_ALBUNS[0];

  document.title = `${album.titulo} — KidzWhoCry`;

  container.innerHTML = `
    <div class="album-detalhe-wrap">
      <article class="polaroid polaroid-unica">
        <div class="polaroid-foto">
          <img src="${album.capa}" alt="${album.titulo}">
        </div>
        <div class="polaroid-legenda">
          <span class="polaroid-titulo">${album.titulo}</span>
          <span class="polaroid-sub">${album.artista}</span>
        </div>
      </article>

      <a href="${album.spotifyUrl}" target="_blank" rel="noopener noreferrer" class="vinil-btn" aria-label="Abrir ${album.titulo} no Spotify">
        <div class="vinil-conjunto">
          <div class="vinil-disco" aria-hidden="true"></div>
          <div class="vinil-capa">
            <img src="${album.capa}" alt="Capa de vinil - ${album.titulo}">
          </div>
        </div>
        <span class="vinil-legenda">Entrar no álbum ↗</span>
      </a>
    </div>
  `;
}

function inicializarClipes() {
  const players = document.querySelectorAll(".video-box[data-youtube-id]");
  players.forEach((box) => {
    const videoId = box.getAttribute("data-youtube-id");
    const titulo = box.getAttribute("data-title") || "Clipe";

    box.addEventListener("click", () => {
      if (window.location.protocol === "file:") {
        window.open(`https://youtu.be/${videoId}`, "_blank", "noopener,noreferrer");
        return;
      }

      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      iframe.title = titulo;
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
      iframe.setAttribute("allowfullscreen", "");

      box.innerHTML = "";
      box.appendChild(iframe);
    }, { once: true });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarPaginaAlbum();
  inicializarClipes();
});

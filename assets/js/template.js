  async function loadHTML(id, file, callback) {
  const res = await fetch(file);
  document.getElementById(id).innerHTML = await res.text();
  if (callback) callback(); // roda JS depois que o HTML entrou
}

loadHTML("header", "../template/header.html", initHeader);
loadHTML("footer", "../template/footer.html");

// função para ativar o JS do header
function initHeader() {
  const abrirPerfil = document.querySelector('#abrirPerfil');
  const menu = document.querySelector('.menu');
  const perfilContainer = document.querySelector('.perfil');
  const fecharPerfil = document.querySelector('.fechar-Perfil');

  if (abrirPerfil && menu) {
    abrirPerfil.addEventListener('click', function (event) {
      if (window.innerWidth <= 850) {
        event.stopPropagation();
        menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
      }
    });
  }

  document.addEventListener('click', function (event) {
    if (window.innerWidth <= 850) {
      if (menu && !perfilContainer.contains(event.target)) {
        menu.style.display = 'none';
      }
    }
  });

  if (fecharPerfil) {
    fecharPerfil.addEventListener('click', function () {
      menu.style.display = 'none';
    });
  }
}

// document.addEventListener("DOMContentLoaded", () => {
//   const perg = document.getElementById('pergunta01');
//   const resp = document.getElementById('resposta01');

//   if (!perg || !resp) return;

//   perg.addEventListener('click', () => {
//     resp.classList.toggle('aberta'); 
//     });
// });
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('.faq-pergunta').forEach(pergunta => {
    pergunta.addEventListener('click', () => {
      const resposta = pergunta.nextElementSibling;
      resposta.classList.toggle('aberta');
    });
  });
});


document.addEventListener("DOMContentLoaded", function () {
    const abrirPerfil = document.querySelector('#abrirPerfil');
    const menu = document.querySelector('.menu');
    const perfilContainer = document.querySelector('.perfil');
    const fecharPerfil = document.querySelector('.fechar-Perfil');

    // Abrir e fechar o menu de perfil
    if (abrirPerfil && menu) {
        abrirPerfil.addEventListener('click', function (event) {
            // Só abre/fecha o menu se largura for <= 850px
            if (window.innerWidth <= 850) {
                event.stopPropagation();
                menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
            }
        });
    }

    // Fecha ao clicar fora do menu de perfil
    document.addEventListener('click', function (event) {
        if (window.innerWidth <= 850) {
            if (menu && !perfilContainer.contains(event.target)) {
                menu.style.display = 'none';
            }
        }
    });

    // Botão "Voltar"
    if (fecharPerfil) {
        fecharPerfil.addEventListener('click', function () {
            menu.style.display = 'none';
        });
    }
});

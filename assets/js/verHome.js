function initHeader() {
  // pega o nome da página atual (ex: "ly.html")
  const currentPage = window.location.pathname.split("/").pop();

  // pega todos os links do menu
  const navLinks = document.querySelectorAll("header ul li a");

  navLinks.forEach(link => {
    const href = link.getAttribute("href");

    if (href === currentPage) {
      // muda o texto do link atual para "Home"
      link.innerText = "Home";

      // move o LI desse link para a frente da lista
      const li = link.parentElement;
      const ul = li.parentElement;
      ul.insertBefore(li, ul.firstChild);
    }
  });
}

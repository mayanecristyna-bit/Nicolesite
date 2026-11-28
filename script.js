const botaoMenu = document.getElementById("botaoMenu");
const linksMenu = document.getElementById("linksMenu");

function fecharMenu() {
    linksMenu.classList.remove("ativo");
    botaoMenu.classList.remove("ativo");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
}

function abrirMenu() {
    linksMenu.classList.add("ativo");
    botaoMenu.classList.add("ativo");
    botaoMenu.setAttribute("aria-expanded", "true");
    botaoMenu.setAttribute("aria-label", "Fechar menu");
}

botaoMenu.addEventListener("click", function() {
    const aberto = linksMenu.classList.contains("ativo");
    if (aberto) {
        fecharMenu();
    } else {
        abrirMenu();
    }
});

// Fecha o menu quando clica em um link
const link = linksMenu.querySelectorAll("a");
links.forEach(function(link) {
    link.addEventListener("click", fecharMenu);
});

// Fecha quando clica fora do menu
document.addEventListener("click", function(e) {
    const clicouNoMenu = linksMenu.contains(e.target);
    const clicouNoBotao = botaoMenu.contains(e.target);
    if (linksMenu.classList.contains("ativo") && !clicouNoMenu && !clicouNoBotao) {
        fecharMenu();
    }
});

// Fecha com a tecla ESC
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        fecharMenu();
    }
});


// Fecha o menu quando clica em um link
const links = linksMenu.querySelectorAll("a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        linksMenu.classList.remove("ativo");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    });
});

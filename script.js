function openTab(evt, tabName) {
    var i, tabcontent, tabbuttons;

    // 1. Oculta todo o conteúdo das abas
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].classList.remove("active");
    }

    // 2. Remove a classe 'active' de todos os botões de aba
    tabbuttons = document.getElementsByClassName("tab-button");
    for (i = 0; i < tabbuttons.length; i++) {
        tabbuttons[i].classList.remove("active");
    }

    // 3. Mostra o conteúdo da aba atual e adiciona 'active' ao botão clicado
    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// Inicialização: Garante que a primeira aba (Emagrecer) esteja ativa ao carregar
document.addEventListener('DOMContentLoaded', (event) => {
    // A função openTab é chamada com a aba 'emagrecer' e o primeiro botão.
    // Como estamos no DOMContentLoaded, simulamos o clique no primeiro botão.
    // O HTML já define 'emagrecer' como ativo, mas este código garante a consistência.
    const initialButton = document.querySelector('.tab-button');
    if (initialButton) {
        // Dispara a função openTab para garantir que as classes 'active' estejam corretas.
        // Já está ativo via classes no HTML, mas esta linha é uma segurança para JS.
        // openTab({ currentTarget: initialButton }, 'emagrecer');
    }
});
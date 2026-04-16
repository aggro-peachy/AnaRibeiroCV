window.onload = () => {
    const overlay = document.querySelector('.transition-overlay');
    const anchors = document.querySelectorAll('a');

    // 1. Ao carregar, a cortina "sobe" para revelar o site
    setTimeout(() => {
        overlay.style.top = "100%"; // Move para baixo para sumir
    }, 100);

    // 2. Escuta cliques em links para animar a saída
    anchors.forEach(anchor => {
        anchor.addEventListener('click', e => {
            // Ignora links externos ou que abrem em nova aba
            if (anchor.hostname !== window.location.hostname || anchor.target === "_blank") return;

            e.preventDefault(); // Impede a mudança imediata
            let target = anchor.href;

            overlay.style.top = "0"; // A cortina desce cobrindo tudo

            // Espera o tempo da transição CSS (0.6s) para mudar de URL
            setTimeout(() => {
                window.location.href = target;
            }, 600);
        });
    });
};


/*
    CONFIGURAÇÃO DOS VÍDEOS

    1. Coloque o ID do vídeo do YouTube.
    2. Escolha a categoria.
    3. Edite título e descrição.

    Exemplo de link:
    https://www.youtube.com/watch?v=ABC123XYZ

    ID: ABC123XYZ
*/

const videos = [

    {
        id: "x0p6Vq-gYq0",
        number: "01",
        title: "Uma Pequena Mostra do Desfile - CETI José Euclides de Miranda",
        category: "Apresentações",
        description: "Porque nossas raízes contam histórias, nossa cultura expressa resistência e nossa identidade merece respeito!"
    },

    {
        id: "gktfSbiGwpk",
        number: "02",
        title: "Tela dos Artistas",
        category: "Apresentações",
        description: "Uma pequena visão de como estava a entrada do nosso evento da Consciência Negra no CETI Jose Euclides De Miranda"
    },

    {
        id: "zfbn4ouJavY",
        number: "03",
        title: "Abertura no telão",
        category: "Apresentações",
        description: "Uma pequena visualização da abertura no telão de led"
    },

    {
        id: "7Dm2aT2i4Cc",
        number: "04",
        title: "Jogo de Capoeira",
        category: "Apresentações",
        description: "Uma parte da mostra do jogo de capoeira"
    },

    {
        id: "XvY96m5gafU",
        number: "05",
        title: "Dança Cultural - Carimbo",
        category: "Apresentações",
        description: "Registro simbólico da IV Mostra Cultural da Consciência Negra, representando a valorização da cultura, da identidade e da história afro-brasileira."
    },

    {
        id: "dVh8vFBCqhA",
        number: "06",
        title: "Telas dos Artistas da Consciência Negra",
        category: "Apresentações",
        description: "Exposição artística que homenageia personalidades negras que marcaram a história por meio de suas obras, talentos e contribuições para a cultura, a arte e a sociedade."
    },

    {
        id: "MAtFPUF0lPc",
        number: "07",
        title: "Nossa cultura, nossa identidade",
        category: "Apresentações",
        description: "A expressão da ancestralidade, da diversidade e do orgulho de nossas raízes."
    },

    {
        id: "bYXPjfTrxlo",
        number: "08",
        title: "Cultura em movimento",
        category: "Apresentações",
        description: "Registros das apresentações e manifestações culturais da nossa mostra."
    }

];

// ELEMENTOS

const videoGrid = document.getElementById("videoGrid");
const filters = document.getElementById("filters");
const videoCount = document.getElementById("videoCount");

const modal = document.getElementById("videoModal");
const modalPlayer = document.getElementById("modalPlayer");

const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");


// VERIFICA SE O ID DO YOUTUBE É VÁLIDO

function hasVideo(video) {
    return video.id && !video.id.startsWith("COLOQUE_ID");
}


// CRIA OS CARDS

function renderVideos(category = "Todos") {

    const filteredVideos = category === "Todos"
        ? videos
        : videos.filter(video => video.category === category);

    videoGrid.innerHTML = "";

    videoCount.textContent = String(filteredVideos.length).padStart(2, "0");

    filteredVideos.forEach(video => {

        const card = document.createElement("article");
        card.className = "video-card";

        const thumbnail = hasVideo(video)
            ? `https://img.youtube.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`
            : "";

        card.innerHTML = `
            <div class="video-thumbnail"
                ${thumbnail ? `style="background-image: url('${thumbnail}')"` : ""}>

                <div class="play-button">▶</div>

                <span class="video-number">
                    ${video.number} / REGISTRO
                </span>

            </div>

            <div class="video-info">

                <span class="video-category">
                    ${video.category}
                </span>

                <h3>${video.title}</h3>

                <p>${video.description}</p>

                <span class="watch-link">
                    ASSISTIR VÍDEO <span>↗</span>
                </span>

            </div>
        `;

        card.addEventListener("click", () => {
            openVideo(video);
        });

        videoGrid.appendChild(card);

    });

}


// ABRE O VÍDEO

function openVideo(video) {

    if (!hasVideo(video)) {
        alert("Adicione o ID do vídeo no arquivo script.js primeiro.");
        return;
    }

    modalTitle.textContent = video.title;
    modalCategory.textContent = video.category;
    modalDescription.textContent = video.description;

    modalPlayer.innerHTML = `
        <iframe
            src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&rel=0"
            title="${video.title}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
        </iframe>
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";

}


// FECHA O VÍDEO

function closeVideo() {

    modal.classList.remove("open");

    // Interrompe a reprodução ao fechar
    modalPlayer.innerHTML = "";

    document.body.style.overflow = "";

}

document.getElementById("modalClose")
    .addEventListener("click", closeVideo);

modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeVideo();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeVideo();
    }

});


// FILTROS DA GALERIA

filters.addEventListener("click", event => {

    const button = event.target.closest(".filter");

    if (!button) return;

    document.querySelectorAll(".filter").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    renderVideos(button.dataset.filter);

});



// MENU PARA CELULAR

const menuToggle = document.getElementById("menuToggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const aberto = navigation.classList.toggle("show");

        // Anima o botão
        menuToggle.classList.toggle("active", aberto);

        // Acessibilidade
        menuToggle.setAttribute("aria-expanded", String(aberto));

        menuToggle.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );

    });

    // Fecha o menu ao clicar em um link
    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("show");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menu");

        });

    });

}

// INICIALIZAÇÃO

renderVideos();



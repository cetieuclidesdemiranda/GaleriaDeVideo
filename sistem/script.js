/*
    CONFIGURAÇÃO DOS VÍDEOS

    Cada vídeo tem um "type" (tipo):

    1) YouTube (padrão):
       { type: "youtube", id: "ABC123XYZ", ... }
       Link: https://www.youtube.com/watch?v=ABC123XYZ  ->  ID = ABC123XYZ

    2) Arquivo MP4 no próprio site:
       { type: "file", src: "sistem/videos/meu-video.mp4", thumb: "sistem/image/meu-video.jpg", ... }

    3) Google Drive:
       { type: "drive", id: "ID_DO_ARQUIVO", thumb: "sistem/image/capa.jpg", ... }
       Link: https://drive.google.com/file/d/ID_DO_ARQUIVO/view  (compartilhar: "Qualquer pessoa com o link")

    4) Foto do Google Drive (abre ampliada):
       { type: "photo", id: "ID_DA_FOTO", ... }

    "thumb" é a imagem de capa (obrigatória para file e drive; opcional no YouTube).
*/

const videos = [

    {
        type: "youtube",
        id: "x0p6Vq-gYq0",
        number: "01",
        title: "Uma Pequena Mostra do Desfile - CETI José Euclides de Miranda",
        category: "Apresentações",
        description: "Porque nossas raízes contam histórias, nossa cultura expressa resistência e nossa identidade merece respeito!"
    },

    {
        type: "youtube",
        id: "gktfSbiGwpk",
        number: "02",
        title: "Tela dos Artistas",
        category: "Apresentações",
        description: "Uma pequena visão de como estava a entrada do nosso evento da Consciência Negra no CETI Jose Euclides De Miranda"
    },

    {
        type: "youtube",
        id: "zfbn4ouJavY",
        number: "03",
        title: "Abertura no telão",
        category: "Apresentações",
        description: "Uma pequena visualização da abertura no telão de led"
    },

    {
        type: "youtube",
        id: "7Dm2aT2i4Cc",
        number: "04",
        title: "Jogo de Capoeira",
        category: "Apresentações",
        description: "Uma parte da mostra do jogo de capoeira"
    },

    {
        type: "youtube",
        id: "XvY96m5gafU",
        number: "05",
        title: "Dança Cultural - Carimbo",
        category: "Apresentações",
        description: "Registro simbólico da IV Mostra Cultural da Consciência Negra, representando a valorização da cultura, da identidade e da história afro-brasileira."
    },

    {
        type: "youtube",
        id: "dVh8vFBCqhA",
        number: "06",
        title: "Telas dos Artistas da Consciência Negra",
        category: "Apresentações",
        description: "Exposição artística que homenageia personalidades negras que marcaram a história por meio de suas obras, talentos e contribuições para a cultura, a arte e a sociedade."
    },

    {
        type: "youtube",
        id: "MAtFPUF0lPc",
        number: "07",
        title: "Nossa cultura, nossa identidade",
        category: "Apresentações",
        description: "A expressão da ancestralidade, da diversidade e do orgulho de nossas raízes."
    },

    {
        type: "youtube",
        id: "bYXPjfTrxlo",
        number: "08",
        title: "Cultura em movimento",
        category: "Apresentações",
        description: "Registros das apresentações e manifestações culturais da nossa mostra."
    },

    {
        type: "photo",
        id: "1504tF8ZNtIfSFC9w6r2Ofi-9hqVK2GO3",
        number: "09",
        title: "Orgulho e identidade",
        category: "Melhores momentos",
        description: "Um registro que mostra o orgulho de nossas raízes e da nossa identidade."
    },

    {
        type: "photo",
        id: "1LePCG6K8dxzxmPAe6Y5c3FWNTkzZ6wBu",
        number: "10",
        title: "Cultura em cena",
        category: "Melhores momentos",
        description: "Expressão, arte e movimento durante a IV Mostra Cultural da Consciência Negra."
    },

    {
        type: "photo",
        id: "19MTIPu3Ks3Yhq-L7JHtX2l8T_EV4UMRM",
        number: "11",
        title: "O Desfile: Beleza e Identidade",
        category: "Melhores momentos",
        description: "Estudantes desfilam com orgulho a estética, as cores e a identidade negra, mostrando que a nossa cultura merece ser vista e respeitada."
    },

    {
        type: "photo",
        id: "1QYLxn23ASe7V7SJZzFcOc6G_A6F3IXUv",
        number: "12",
        title: "Jogo de Capoeira: Luta, Dança e Resistência",
        category: "Melhores momentos",
        description: "Arte nascida da resistência do povo negro, a capoeira une movimento, música e ancestralidade na roda. Um jogo que conta história a cada golpe e a cada canto"
    },

    {
        type: "photo",
        id: "1-AwEe3Fjmy7MWvUIY06MjW-C0sgaJ0ao",
        number: "13",
        title: "Ancestralidade em destaque",
        category: "Melhores momentos",
        description: "Um momento que homenageia a história e a ancestralidade do povo negro."
    },

    {
        type: "photo",
        id: "1RjhkfllZaknnj8K2gZ0mnaj2NlL9e9Os",
        number: "14",
        title: "Carimbó: Ritmo e Tradição",
        category: "Melhores momentos",
        description: "Ao som dos tambores, a dança do carimbó celebra as raízes afro-brasileiras e indígenas do Norte do país."
    },


    {
        type: "photo",
        id: "1Xv44_amYTR-V1oTIcnLf9yr_2csphU9t",
        number: "15",
        title: "Tela dos Artistas",
        category: "Melhores momentos",
        description: "Obra que homenageia artistas negros que são referência na Consciência Negra, levando suas histórias e sua importância para a nossa mostra."
    },

    {
        type: "photo",
        id: "17LXdEp2Ka4zb_F0PsrrZYvgiThd8fYHY",
        number: "16",
        title: "Telas dos Artistas",
        category: "Melhores momentos",
        description: "Telas que reúnem artistas negros de referência, reconhecendo suas contribuições para a arte, a cultura e a luta por respeito e identidade."
    },

/*
    CONFIGURAÇÃO DOS VÍDEOS

    Cada vídeo tem um "type" (tipo):

    1) YouTube (padrão):
       { type: "youtube", id: "ABC123XYZ", ... }
       Link: https://www.youtube.com/watch?v=ABC123XYZ  ->  ID = ABC123XYZ

    2) Arquivo MP4 no próprio site:
       { type: "file", src: "sistem/videos/meu-video.mp4", thumb: "sistem/image/meu-video.jpg", ... }

    3) Google Drive:
       { type: "drive", id: "ID_DO_ARQUIVO", thumb: "sistem/image/capa.jpg", ... }
       Link: https://drive.google.com/file/d/ID_DO_ARQUIVO/view  (compartilhar: "Qualquer pessoa com o link")

    4) Foto do Google Drive (abre ampliada):
       { type: "photo", id: "ID_DA_FOTO", ... }

    "thumb" é a imagem de capa (obrigatória para file e drive; opcional no YouTube).
*/

const videos = [

    {
        type: "youtube",
        id: "x0p6Vq-gYq0",
        number: "01",
        title: "Uma Pequena Mostra do Desfile - CETI José Euclides de Miranda",
        category: "Apresentações",
        description: "Porque nossas raízes contam histórias, nossa cultura expressa resistência e nossa identidade merece respeito!"
    },

    {
        type: "youtube",
        id: "gktfSbiGwpk",
        number: "02",
        title: "Tela dos Artistas",
        category: "Apresentações",
        description: "Uma pequena visão de como estava a entrada do nosso evento da Consciência Negra no CETI Jose Euclides De Miranda"
    },

    {
        type: "youtube",
        id: "zfbn4ouJavY",
        number: "03",
        title: "Abertura no telão",
        category: "Apresentações",
        description: "Uma pequena visualização da abertura no telão de led"
    },

    {
        type: "youtube",
        id: "7Dm2aT2i4Cc",
        number: "04",
        title: "Jogo de Capoeira",
        category: "Apresentações",
        description: "Uma parte da mostra do jogo de capoeira"
    },

    {
        type: "youtube",
        id: "XvY96m5gafU",
        number: "05",
        title: "Dança Cultural - Carimbo",
        category: "Apresentações",
        description: "Registro simbólico da IV Mostra Cultural da Consciência Negra, representando a valorização da cultura, da identidade e da história afro-brasileira."
    },

    {
        type: "youtube",
        id: "dVh8vFBCqhA",
        number: "06",
        title: "Telas dos Artistas da Consciência Negra",
        category: "Apresentações",
        description: "Exposição artística que homenageia personalidades negras que marcaram a história por meio de suas obras, talentos e contribuições para a cultura, a arte e a sociedade."
    },

    {
        type: "youtube",
        id: "MAtFPUF0lPc",
        number: "07",
        title: "Nossa cultura, nossa identidade",
        category: "Apresentações",
        description: "A expressão da ancestralidade, da diversidade e do orgulho de nossas raízes."
    },

    {
        type: "youtube",
        id: "bYXPjfTrxlo",
        number: "08",
        title: "Cultura em movimento",
        category: "Apresentações",
        description: "Registros das apresentações e manifestações culturais da nossa mostra."
    },

    {
        type: "photo",
        id: "1504tF8ZNtIfSFC9w6r2Ofi-9hqVK2GO3",
        number: "09",
        title: "Orgulho e identidade",
        category: "Melhores momentos",
        description: "Um registro que mostra o orgulho de nossas raízes e da nossa identidade."
    },

    {
        type: "photo",
        id: "1LePCG6K8dxzxmPAe6Y5c3FWNTkzZ6wBu",
        number: "10",
        title: "Cultura em cena",
        category: "Melhores momentos",
        description: "Expressão, arte e movimento durante a IV Mostra Cultural da Consciência Negra."
    },

    {
        type: "photo",
        id: "19MTIPu3Ks3Yhq-L7JHtX2l8T_EV4UMRM",
        number: "11",
        title: "O Desfile: Beleza e Identidade",
        category: "Melhores momentos",
        description: "Estudantes desfilam com orgulho a estética, as cores e a identidade negra, mostrando que a nossa cultura merece ser vista e respeitada."
    },

    {
        type: "photo",
        id: "1QYLxn23ASe7V7SJZzFcOc6G_A6F3IXUv",
        number: "12",
        title: "Jogo de Capoeira: Luta, Dança e Resistência",
        category: "Melhores momentos",
        description: "Arte nascida da resistência do povo negro, a capoeira une movimento, música e ancestralidade na roda. Um jogo que conta história a cada golpe e a cada canto"
    },

    {
        type: "photo",
        id: "1-AwEe3Fjmy7MWvUIY06MjW-C0sgaJ0ao",
        number: "13",
        title: "Ancestralidade em destaque",
        category: "Melhores momentos",
        description: "Um momento que homenageia a história e a ancestralidade do povo negro."
    },

    {
        type: "photo",
        id: "1RjhkfllZaknnj8K2gZ0mnaj2NlL9e9Os",
        number: "14",
        title: "Carimbó: Ritmo e Tradição",
        category: "Melhores momentos",
        description: "Ao som dos tambores, a dança do carimbó celebra as raízes afro-brasileiras e indígenas do Norte do país."
    },


    {
        type: "photo",
        id: "1Xv44_amYTR-V1oTIcnLf9yr_2csphU9t",
        number: "15",
        title: "Tela dos Artistas",
        category: "Melhores momentos",
        description: "Obra que homenageia artistas negros que são referência na Consciência Negra, levando suas histórias e sua importância para a nossa mostra."
    },

    {
        type: "photo",
        id: "17LXdEp2Ka4zb_F0PsrrZYvgiThd8fYHY",
        number: "16",
        title: "Telas dos Artistas",
        category: "Melhores momentos",
        description: "Telas que reúnem artistas negros de referência, reconhecendo suas contribuições para a arte, a cultura e a luta por respeito e identidade."
    },
    
    {
        type: "photo",
        id: "1W6R-ofjmZziM-v_NxDHL7hcxxQ-OWmyN",
        number: "17",
        title: "O Desfile: Beleza e Identidade",
        category: "Melhores momentos",
        description: "Um momento que homenageia a história e a beleza negra"
    }

    /* EXEMPLOS (copie o modelo, cole acima e apague a vírgula sobrando):

    {
        type: "file",
        src: "sistem/videos/bastidores.mp4",
        thumb: "sistem/image/bastidores.jpeg",
        number: "09",
        title: "Bastidores da mostra",
        category: "Bastidores",
        description: "Os preparativos antes da apresentação."
    },

    {
        type: "drive",
        id: "ID_DO_ARQUIVO",
        thumb: "sistem/image/capa-drive.jpg",
        number: "10",
        title: "Vídeo do Drive",
        category: "Momentos",
        description: "Descrição do vídeo."
    }
    */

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


// TIPO DO VÍDEO (youtube é o padrão)

function getType(video) {
    return video.type || "youtube";
}

// VERIFICA SE O VÍDEO TEM O QUE PRECISA PARA TOCAR

function hasVideo(video) {
    if (getType(video) === "file") return Boolean(video.src);
    return Boolean(video.id) && !video.id.startsWith("COLOQUE_ID") && video.id !== "ID_DO_ARQUIVO";
}

// IMAGEM DE CAPA

function getThumbnail(video) {
    if (video.thumb) return video.thumb;
    if (getType(video) === "youtube" && hasVideo(video)) {
        return `https://img.youtube.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`;
    }
    if ((getType(video) === "photo" || getType(video) === "drive") && video.id) {
        return `https://drive.google.com/thumbnail?id=${encodeURIComponent(video.id)}&sz=w800`;
    }
    return "";
}

// CRIA O PLAYER CONFORME O TIPO

function buildPlayer(video) {

    const type = getType(video);

    if (type === "photo") {
        return `
            <img src="https://drive.google.com/thumbnail?id=${encodeURIComponent(video.id)}&sz=w1600"
                 alt="${video.title}"
                 style="width:100%;height:100%;object-fit:contain;background:#000">
        `;
    }

    if (type === "file") {
        return `
            <video controls autoplay playsinline preload="metadata"
                   style="width:100%;height:100%;background:#000"
                   src="${encodeURI(video.src)}">
                Seu navegador não suporta vídeo.
            </video>
        `;
    }

    const src = type === "drive"
        ? `https://drive.google.com/file/d/${encodeURIComponent(video.id)}/preview`
        : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&rel=0`;

    return `
        <iframe
            src="${src}"
            title="${video.title}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
        </iframe>
    `;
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

        const thumbnail = getThumbnail(video);

        card.innerHTML = `
            <div class="video-thumbnail"
                ${thumbnail ? `style="background-image: url('${encodeURI(thumbnail)}')"` : ""}>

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
                    ${getType(video) === "photo" ? "VER FOTO" : "ASSISTIR VÍDEO"} <span>↗</span>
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
        alert("Este vídeo ainda não foi configurado no arquivo script.js.");
        return;
    }

    modalTitle.textContent = video.title;
    modalCategory.textContent = video.category;
    modalDescription.textContent = video.description;

    modalPlayer.innerHTML = buildPlayer(video);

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

        menuToggle.classList.toggle("active", aberto);
        menuToggle.setAttribute("aria-expanded", String(aberto));
        menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");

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

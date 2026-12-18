const cover = document.getElementById("bookCover");
const book = document.getElementById("book");

const openButton = document.getElementById("openBook");
const backButton = document.getElementById("backCover");

const leftContent = document.getElementById("leftContent");
const rightContent = document.getElementById("rightContent");

const leftNumber = document.getElementById("leftNumber");
const rightNumber = document.getElementById("rightNumber");

const previousButton = document.getElementById("previousPage");
const nextButton = document.getElementById("nextPage");
const pageIndicator = document.getElementById("pageIndicator");

const mobileQuery = window.matchMedia("(max-width: 600px)");

let currentChapter = 0;
let isTurning = false;

/* =========================
   MOTOR DE PIXEL ART (<CANVAS>)
========================= */

function renderPixelCanvas(canvas, grid, palette, pixelSize = 4) {
  if (!canvas) return;
  const rows = grid.length;
  const cols = grid[0]?.length || 0;

  canvas.width = cols * pixelSize;
  canvas.height = rows * pixelSize;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < rows; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      const color = palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
    }
  }
}

const PIXEL_SPRITES = {
  heart: {
    pixelSize: 4,
    palette: {
      K: "#3b1520",
      R: "#c93b5b",
      L: "#ff85a1"
    },
    grid: [
      ".KK..KK.",
      "KRRKKRRK",
      "KRLRRRRK",
      "KRRRRRRK",
      "KRRRRRRK",
      ".KRRRRK.",
      "..KRRK..",
      "...KK..."
    ]
  },

  tree: {
    pixelSize: 4,
    palette: {
      K: "#241914",
      G: "#2f6b3c",
      F: "#4ca657",
      M: "#78c96b",
      B: "#6e4327",
      D: "#4a2b16",
      P: "#ff85a1",
      S: "#fff3b0"
    },
    grid: [
      "....GGGGGGGG....",
      "...GFFFFMFFFG...",
      "..GFFMMMMMFFFG..",
      ".GFFFFMMMPMFFFG.",
      ".GFFFMFFFFMFFFG.",
      "GFFFFFFFFFFMFFFG",
      "GFFMPFFFFFFPFFFG",
      "GFFFFFFFFFFFFFFG",
      ".GGGGGGGGGGGGGG.",
      "...KKKKBBBBKKKK.",
      ".......KBBK.....",
      ".......KDBK.....",
      ".......KBBK.....",
      "......KKBBKK....",
      "SSSSSSSSSSSSSSSS",
      "SSSSSSSSSSSSSSSS"
    ]
  },

  ring: {
    pixelSize: 4,
    palette: {
      K: "#2b1d0e",
      G: "#e5a93c",
      Y: "#ffd166",
      W: "#ffffff",
      C: "#90e0ef",
      B: "#48cae4"
    },
    grid: [
      "......KWK.......",
      ".....KWCWK......",
      "......KCBK......",
      "....KKKGGKKK....",
      "...KGYGGGGYGK...",
      "..KGYK....KYGK..",
      "..KGGK....KGGK..",
      "..KGYK....KYGK..",
      "...KGYGGGGYGK...",
      "....KKKKKKKK....",
      "................"
    ]
  },

  envelope: {
    pixelSize: 4,
    palette: {
      K: "#3a2229",
      P: "#fff8f0",
      S: "#f2dede",
      R: "#c93b5b"
    },
    grid: [
      "KKKKKKKKKKKKKK",
      "KPPPPPPPPPPPPK",
      "KPSPPPPPPPPSSK",
      "KPPSPPPPPPSSPK",
      "KPPPSPPPPSSPPK",
      "KPPPPSRRSSPPPK",
      "KPPPPPRRRPPPPK",
      "KPPPPPPPPPPPPK",
      "KKKKKKKKKKKKKK"
    ]
  },

  jar: {
    pixelSize: 4,
    palette: {
      K: "#2f2428",
      L: "#b87a56",
      G: "#e6f4f7",
      W: "#ffffff",
      R: "#c93b5b",
      P: "#ff85a1"
    },
    grid: [
      "...KKKKKKKK...",
      "...KLLLLLLK...",
      "...KKKKKKKK...",
      "..KGGGGGGGGK..",
      ".KGWGGGGGGGGK.",
      ".KGWGGPRRPPGK.",
      ".KGGGGPRRRPGK.",
      ".KGGGG.PRPGK..",
      ".KGGGG..PKGGK.",
      ".KGGGGGGGGGGK.",
      "..KKKKKKKKKK.."
    ]
  }
};

function createPixelCanvasHtml(spriteName, extraClass = "", ariaLabel = "") {
  const safeLabel = ariaLabel || `Arte em pixel art: ${spriteName}`;
  return `<canvas class="pixel-art ${extraClass}" data-pixel-sprite="${spriteName}" aria-label="${safeLabel}"></canvas>`;
}

function createPixelSceneHtml(spriteName, caption, ariaLabel = "") {
  return `
    <div class="pixel-scene-box">
      ${createPixelCanvasHtml(spriteName, "pixel-scene-canvas", ariaLabel || caption)}
      <span class="pixel-scene-caption">${caption}</span>
    </div>
  `;
}

function hydratePixelArt(root = document) {
  root.querySelectorAll("canvas[data-pixel-sprite]").forEach((canvas) => {
    const spriteKey = canvas.getAttribute("data-pixel-sprite");
    const sprite = PIXEL_SPRITES[spriteKey];
    if (!sprite) return;
    renderPixelCanvas(canvas, sprite.grid, sprite.palette, sprite.pixelSize);
  });
}

/* =========================
   HISTÓRIA DE PAULO E ALLANNA
========================= */

const chapters = [
  {
    left: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>Para minha neném...</h2>
      <p>
        Se você está lendo isso, é porque decidiu abrir um pedacinho
        da nossa história. Uma história que talvez tenha começado
        sem a gente perceber, mas que se tornou uma das coisas
        mais especiais da minha vida.
      </p>
      <p>
        Fiz esse livro para guardar um pouquinho de nós,
        das nossas lembranças e de tudo aquilo que ainda quero viver
        ao seu lado.
      </p>
    `,
    right: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>O começo de tudo</h2>
      <p>
        Quem diria que duas pessoas com tantas doideiras
        parecidas acabariam encontrando uma na outra
        um motivo tão bonito para sorrir?
      </p>
      <p>
        Eu não sabia exatamente onde aquilo ia dar,
        mas hoje tenho certeza de que conhecer você
        foi uma das melhores surpresas que a vida me deu.
      </p>
    `
  },

  {
    left: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>Onde tudo começou</h2>
      <p>
        Foi na capoeira que nossos caminhos se cruzaram.
        No meio de tantos momentos, conversas e brincadeiras,
        comecei a reparar em você.
      </p>
      <p>
        Acho que foram justamente suas doideiras,
        tão parecidas com as minhas, que fizeram
        eu perceber que a gente combinava.
      </p>
    `,
    right: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>Nosso primeiro beijo</h2>
      <p>
        E como esquecer aquela noite, debaixo daquela árvore?
        Um momento simples, mas que ficou guardado
        de um jeito muito especial.
      </p>
      <p>
        Foi você quem tomou a iniciativa...
        e ainda bem que tomou. Aquele beijo
        virou uma lembrança que eu nunca quero esquecer.
      </p>
      ${createPixelSceneHtml("tree", "Debaixo daquela árvore • nossa memória")}
    `
  },

  {
    left: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>Pequenas lembranças</h2>
      <p>
        Entre tantas coisas que vivemos, até as mais simples
        ganharam um significado diferente.
      </p>
      <p>
        Comer manga com sal juntos pode parecer pouca coisa
        para qualquer pessoa, mas para mim é uma daquelas
        lembranças que fazem a gente sorrir do nada.
      </p>
    `,
    right: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>Meu lugar favorito</h2>
      <p>
        Gosto de estar com você nos momentos grandes,
        mas também gosto de cada coisinha boba
        que acontece quando estamos juntos.
      </p>
      <p>
        Porque, no fim, não é sobre o que estamos fazendo.
        É sobre ter você comigo.
      </p>
    `
  },

  {
    left: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>23 de março de 2026</h2>
      <p>
        Nosso dia. O dia em que aquilo que já era especial
        ganhou um nome: namoro.
      </p>
      <p>
        E pensar que tudo aconteceu de um jeito tão espontâneo,
        do nosso jeitinho.
      </p>
    `,
    right: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>A surpresa no baú</h2>
      <p>
        Você queria andar na minha Biz, e a aliança estava
        guardadinha no baú, junto com o capacete.
      </p>
      <p>
        Perguntei se você queria o capacete...
        mas o que tirei de lá foi muito mais especial.
        Foi assim que começou oficialmente o nosso para sempre.
      </p>
      ${createPixelSceneHtml("ring", "A aliança guardadinha no baú • 23/03/2026")}
    `
  },

  {
    left: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>Seu sorriso</h2>
      <p>
        Uma das coisas que eu mais amo em você é o seu sorriso.
        Principalmente quando você sorri tanto
        que seus olhinhos acabam fechando.
      </p>
      <p>
        É um detalhe seu que talvez você nem perceba,
        mas que deixa meus dias muito mais felizes.
      </p>
    `,
    right: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>Fala comigo, bebêee</h2>
      <p>
        Fala comigo, bebêee!
      </p>
      <p>
        Nossa frase, nossas brincadeiras e nossas referências
        que talvez só a gente entenda.
      </p>
      <p>
        São essas pequenas coisas que fazem
        a nossa história ser tão nossa.
      </p>
    `
  },

  {
    left: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>O que ainda vem</h2>
      <p>
        Quero construir uma vida com você.
        Ter nossa casa, conquistar nossos objetivos
        e ver nossos sonhos se tornando realidade.
      </p>
      <p>
        Quero que a gente consiga nossos concursos,
        trabalhe junto, cresça junto e comemore
        cada conquista lado a lado.
      </p>
    `,
    right: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>Nosso futuro</h2>
      <p>
        Quero viajar com você, conhecer lugares novos,
        viver experiências e criar lembranças
        que um dia também vão parar neste livro.
      </p>
      <p>
        Não sei exatamente como será o futuro,
        mas sei com quem quero vivê-lo.
        Com você, minha Allanna.
      </p>
    `
  },

  {
    left: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>Uma música nossa</h2>
      <p>
        Tem músicas que fazem a gente lembrar de alguém.
        E tem aquelas que parecem guardar um pedacinho
        da nossa própria história.
      </p>
      <p>
        "Foi Assim", do Sotam, sempre vai ter
        um lugar especial nas minhas lembranças com você.
      </p>
    `,
    right: `
      <div class="page-ornament">${createPixelCanvasHtml("heart", "pixel-inline-heart", "Coração pixelado")}</div>
      <h2>Eu escolheria você</h2>
      <p>
        Entre tantas pessoas e tantos caminhos,
        eu fico feliz que nossos caminhos tenham se encontrado.
      </p>
      <p>
        Obrigado por ser minha parceira,
        minha neném, minha nega e meu amor.
      </p>
      <p>
        Ainda temos muitas páginas para escrever.
      </p>
    `
  }
];

/* =========================
   FOTOS POLAROID NAS PÁGINAS DE TEXTO
========================= */

const albumPhotos = [
  "A12AF1A9-F3D0-48D1-A759-817D94BB04CA.jpeg",
  "IMG_2079.jpeg",
  "IMG_2088.jpeg",
  "IMG_2229.jpeg",
  "IMG_2233.jpeg",
  "IMG_2234.jpeg",
  "IMG_2257.jpeg",
  "IMG_2259.jpeg",
  "IMG_2298.jpeg",
  "IMG_2364.jpeg",
  "IMG_4278.jpeg",
  "IMG_4344.jpeg",
  "IMG_4351.jpeg",
  "IMG_5217.jpeg",
  "IMG_6024.jpeg",
  "IMG_7127.jpeg",
  "IMG_7134.jpeg",
  "IMG_7972.jpeg",
  "IMG_8009.jpeg",
  "IMG_8010.jpeg",
  "IMG_8194.jpeg"
];

function createPolaroidItem(filename, number) {
  const imagePath = `assets/images/${filename}`;
  const tiltClass = number % 2 === 0 ? "polaroid-tilt-right" : "polaroid-tilt-left";

  return `
    <figure class="polaroid-mini ${tiltClass}">
      <a
        class="memory-photo-link"
        href="${imagePath}"
        target="_blank"
        rel="noopener"
        title="Abrir fotografia ${number}"
      >
        <div class="polaroid-mini-frame">
          <img
            src="${imagePath}"
            alt="Fotografia de uma lembrança nossa, número ${number}"
          >
        </div>
      </a>
      <figcaption class="memory-caption">
        Lembrança ${String(number).padStart(2, "0")} ♥
      </figcaption>
    </figure>
  `;
}

function buildPolaroidGrid(photosSlice, startIndex) {
  if (!photosSlice || photosSlice.length === 0) return "";

  const cards = photosSlice
    .map((filename, idx) => createPolaroidItem(filename, startIndex + idx + 1))
    .join("");

  return `
    <div class="page-polaroid-wall" aria-label="Fotografias da página">
      ${cards}
    </div>
  `;
}

const photoPlacements = [
  { chapterIndex: 1, side: "right", count: 4 },
  { chapterIndex: 2, side: "right", count: 4 },
  { chapterIndex: 3, side: "right", count: 4 },
  { chapterIndex: 4, side: "right", count: 4 },
  { chapterIndex: 5, side: "right", count: 3 },
  { chapterIndex: 6, side: "right", count: 2 }
];

let cursor = 0;

photoPlacements.forEach(({ chapterIndex, side, count }) => {
  const chapter = chapters[chapterIndex];
  if (!chapter) return;

  const slice = albumPhotos.slice(cursor, cursor + count);
  const wallHtml = buildPolaroidGrid(slice, cursor);
  cursor += slice.length;

  if (!wallHtml) return;

  chapter[side] = `
    <div class="story-with-photos">
      ${chapter[side]}
      ${wallHtml}
    </div>
  `;
});

/* =========================
   RENDERIZAÇÃO DAS PÁGINAS
========================= */

function renderSpread() {
  const chapter = chapters[currentChapter];
  const isMobile = mobileQuery.matches;

  leftContent.innerHTML = chapter.left;

  if (isMobile) {
    rightContent.innerHTML = chapter.left + chapter.right;
  } else {
    rightContent.innerHTML = chapter.right;
  }

  leftNumber.textContent = isMobile
    ? ""
    : String(currentChapter * 2 + 1);

  rightNumber.textContent = isMobile
    ? String(currentChapter + 1)
    : String(currentChapter * 2 + 2);

  pageIndicator.textContent =
    `${currentChapter + 1} / ${chapters.length}`;

  previousButton.disabled = currentChapter === 0;
  nextButton.disabled = currentChapter === chapters.length - 1;

  hydratePixelArt(book || document);
}

function goToChapter(chapterIndex) {
  if (chapterIndex < 0 || chapterIndex >= chapters.length) return;
  currentChapter = chapterIndex;
  renderSpread();
}

/* =========================
   ABRIR O LIVRO
========================= */

openButton.addEventListener("click", () => {
  cover.classList.add("opening");

  setTimeout(() => {
    cover.style.display = "none";
    book.hidden = false;

    currentChapter = 0;
    renderSpread();
  }, 650);
});

/* =========================
   VIRAR PÁGINAS
========================= */

function turnPage(direction) {
  if (isTurning) return;

  const nextChapter = currentChapter + direction;

  if (nextChapter < 0 || nextChapter >= chapters.length) {
    return;
  }

  isTurning = true;

  const spread = document.getElementById("bookSpread");
  const isMobile = mobileQuery.matches;

  const leaf = document.createElement("div");
  leaf.className = `page-flip-leaf ${direction > 0 ? "flip-next" : "flip-previous"}`;

  if (isMobile) {
    leaf.innerHTML = `<div class="page-content">${rightContent.innerHTML}</div>`;
  } else {
    leaf.innerHTML = `<div class="page-content">${
      direction > 0 ? rightContent.innerHTML : leftContent.innerHTML
    }</div>`;
  }

  spread.appendChild(leaf);
  hydratePixelArt(leaf);

  setTimeout(() => {
    currentChapter = nextChapter;
    renderSpread();
  }, 220);

  setTimeout(() => {
    leaf.remove();
    isTurning = false;
  }, 560);
}

nextButton.addEventListener("click", () => {
  turnPage(1);
});

previousButton.addEventListener("click", () => {
  turnPage(-1);
});

/* =========================
   VOLTAR À CAPA
========================= */

backButton.addEventListener("click", () => {
  book.hidden = true;

  cover.style.display = "block";

  setTimeout(() => {
    cover.classList.remove("opening");
  }, 50);

  currentChapter = 0;
  renderSpread();
});

/* =========================
   AJUSTE PARA CELULAR
========================= */

mobileQuery.addEventListener("change", () => {
  if (!book.hidden) {
    renderSpread();
  }
});

/* INICIALIZAÇÃO */

renderSpread();
hydratePixelArt(document);

/* =========================
   EXTRAS: CONTADOR, SUMÁRIO, ABRA QUANDO E POTE DE MOTIVOS
========================= */

(function initLoveBookExtras() {
  const START_DATE = new Date("2026-03-23T00:00:00");

  const openWhenLetters = [
    {
      title: "Abra quando sentir saudade",
      text: "Fecha os olhos por um segundo: eu tô pensando em você agora mesmo. A distância é só um detalhe perto de tudo o que estamos construindo."
    },
    {
      title: "Abra quando o dia estiver pesado",
      text: "Respira fundo, Allanna. Você não precisa carregar tudo sozinha — eu tô aqui do seu lado para te apoiar e te fazer sorrir."
    },
    {
      title: "Abra quando quiser rir",
      text: "Lembra das nossas conversas e das coisas bobas que viram piada interna? Você consegue transformar qualquer momento comum em memória boa."
    },
    {
      title: "Abra em qualquer data especial",
      text: "Cada dia ao seu lado já é motivo de celebração. Obrigado por fazer parte da minha história."
    }
  ];

  const loveReasons = [
    "O seu jeito de iluminar os meus dias mesmo quando tá tudo corrido.",
    "A cumplicidade e as conversas que fazem a hora passar voando.",
    "O cuidado nos pequenos detalhes que só você tem.",
    "A paz de saber que posso contar com você.",
    "Cada lembrança guardada aqui — e todas as que ainda vêm pela frente."
  ];

  const backdrop = document.getElementById("loveModalBackdrop");
  const modalTitle = document.getElementById("loveModalTitle");
  const modalBody = document.getElementById("loveModalBody");
  const closeBtn = document.getElementById("closeLoveModal");

  let timerInterval = null;

  function openModal(title, renderFn) {
    if (!backdrop || !modalTitle || !modalBody) return;
    clearInterval(timerInterval);
    modalTitle.textContent = title;
    renderFn(modalBody);
    hydratePixelArt(modalBody);
    backdrop.hidden = false;
  }

  function closeModal() {
    if (!backdrop) return;
    clearInterval(timerInterval);
    backdrop.hidden = true;
  }

  function formatElapsed(fromDate) {
    const now = new Date();
    const diffMs = Math.max(0, now - fromDate);
    const totalSeconds = Math.floor(diffMs / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return { days, hours, minutes, seconds };
  }

  function renderTimer(container) {
    const update = () => {
      const { days, hours, minutes, seconds } = formatElapsed(START_DATE);
      container.innerHTML = `
        <div class="pixel-modal-banner">
          ${createPixelCanvasHtml("heart", "", "Coração em pixel art")}
        </div>
        <p style="text-align:center;">Contando cada instante desde <strong>23 de março de 2026</strong>:</p>
        <div class="timer-grid">
          <div class="timer-box">
            <span class="timer-value">${days}</span>
            <span class="timer-label">Dias</span>
          </div>
          <div class="timer-box">
            <span class="timer-value">${String(hours).padStart(2, "0")}</span>
            <span class="timer-label">Horas</span>
          </div>
          <div class="timer-box">
            <span class="timer-value">${String(minutes).padStart(2, "0")}</span>
            <span class="timer-label">Minutos</span>
          </div>
        </div>
        <p style="text-align:center; margin-top:10px; font-size:15px;">
          + <strong>${String(seconds).padStart(2, "0")}</strong> segundos ao seu lado ♥
        </p>
      `;
      hydratePixelArt(container);
    };

    update();
    timerInterval = setInterval(update, 1000);
  }

  function renderToc(container) {
    const list = document.createElement("div");
    list.className = "toc-list";

    chapters.forEach((chap, idx) => {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = chap.left || "";
      const heading = tempDiv.querySelector("h2, h1")?.textContent?.trim();
      const label = heading || `Capítulo ${idx + 1}`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toc-item";
      btn.textContent = `${idx + 1}. ${label}`;
      btn.addEventListener("click", () => {
        goToChapter(idx);
        closeModal();
      });
      list.appendChild(btn);
    });

    container.innerHTML = "";
    container.appendChild(list);
  }

  function renderLetters(container) {
    const wrap = document.createElement("div");
    wrap.className = "letters-grid";

    const msgBox = document.createElement("div");
    msgBox.className = "letter-message";
    msgBox.textContent = "Escolha uma cartinha para abrir.";

    openWhenLetters.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "letter-btn";
      btn.innerHTML = `${createPixelCanvasHtml("envelope", "pixel-inline-heart", "Envelope pixelado")} ${item.title}`;
      btn.addEventListener("click", () => {
        msgBox.innerHTML = `<strong>${item.title}</strong><br><br>${item.text}`;
      });
      wrap.appendChild(btn);
    });

    container.innerHTML = `
      <div class="pixel-modal-banner">
        ${createPixelCanvasHtml("envelope", "", "Envelope em pixel art")}
      </div>
    `;
    container.appendChild(wrap);
    container.appendChild(msgBox);
  }

  function renderJar(container) {
    const pickReason = () => {
      const idx = Math.floor(Math.random() * loveReasons.length);
      return loveReasons[idx];
    };

    container.innerHTML = `
      <div class="pixel-modal-banner">
        ${createPixelCanvasHtml("jar", "", "Potinho de motivos em pixel art")}
      </div>
      <p style="text-align:center;">Tire um motivo do potinho sempre que quiser lembrar:</p>
      <div class="jar-note" id="jarNoteText">${pickReason()}</div>
      <div class="jar-actions">
        <button type="button" class="jar-draw-btn" id="drawReasonBtn">
          Sortear outro motivo ♥
        </button>
      </div>
    `;

    container.querySelector("#drawReasonBtn")?.addEventListener("click", () => {
      const noteEl = container.querySelector("#jarNoteText");
      if (noteEl) noteEl.textContent = pickReason();
    });
  }

  document.getElementById("openTimerModal")?.addEventListener("click", () => {
    openModal("Nosso Tempo Juntos", renderTimer);
  });

  document.getElementById("openTocModal")?.addEventListener("click", () => {
    openModal("Sumário do Livro", renderToc);
  });

  document.getElementById("openLettersModal")?.addEventListener("click", () => {
    openModal("Cartinhas — Abra Quando...", renderLetters);
  });

  document.getElementById("openJarModal")?.addEventListener("click", () => {
    openModal("Pote de Motivos", renderJar);
  });

  closeBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
})();

/* =========================
   MÚSICA DE FUNDO
========================= */

(function initBookMusic() {
  const toggleBtn = document.getElementById("toggleMusicBtn");
  const openBookBtn = document.getElementById("openBook");
  const htmlAudio = document.getElementById("bgMusic");

  if (!toggleBtn) return;

  const audio = htmlAudio || new Audio("assets/audio/musica.mp3");
  audio.loop = true;
  audio.volume = 0.35;

  function syncButtonState() {
    const playing = !audio.paused;
    toggleBtn.classList.toggle("is-playing", playing);
    toggleBtn.setAttribute("aria-pressed", String(playing));
    toggleBtn.textContent = playing ? "⏸ Pausar música" : "🎵 Música";
  }

  async function playAudioSafely() {
    try {
      if (audio.readyState === 0) {
        audio.load();
      }
      await audio.play();
      syncButtonState();
      return true;
    } catch (err) {
      console.warn("Não foi possível reproduzir o áudio:", err);
      return false;
    }
  }

  async function toggleMusic() {
    if (audio.paused) {
      const ok = await playAudioSafely();
      if (!ok) {
        alert(
          "Não consegui tocar assets/audio/musica.mp3. Veja se o arquivo existe e é um MP3 válido."
        );
      }
    } else {
      audio.pause();
      syncButtonState();
    }
  }

  toggleBtn.addEventListener("click", toggleMusic);

  openBookBtn?.addEventListener("click", () => {
    if (audio.paused) {
      playAudioSafely();
    }
  });

  audio.addEventListener("play", syncButtonState);
  audio.addEventListener("pause", syncButtonState);
})();
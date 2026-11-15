const prayers = [
  {
    title: "O Pai Nosso",
    category: "Orações Fundamentais",
    reference: "Mateus 6:9–13",
    description: "A oração ensinada por Jesus como modelo de comunhão com o Pai.",
    slug: "pai-nosso"
  },
  {
    title: "Oração de Consagração",
    category: "Orações Fundamentais",
    reference: "Romanos 12:1–2",
    description: "Uma oração de entrega, consagração e dedicação da vida a Deus.",
    slug: "oracao-de-consagracao"
  },
  {
    title: "Oração por Sabedoria",
    category: "Orações Fundamentais",
    reference: "Tiago 1:5",
    description: "Um pedido por sabedoria e direção divina nas decisões da vida.",
    slug: "oracao-por-sabedoria"
  },
  {
    title: "O Senhor é o Meu Pastor",
    category: "Salmos",
    reference: "Salmo 23",
    description: "Uma oração de confiança na proteção, provisão e cuidado do Senhor.",
    slug: "salmo-23"
  },
  {
    title: "Oração de Proteção",
    category: "Salmos",
    reference: "Salmo 91",
    description: "Uma declaração de confiança no esconderijo do Altíssimo.",
    slug: "salmo-91"
  },
  {
    title: "Oração da Manhã",
    category: "Salmos",
    reference: "Salmo 5:1–3",
    description: "Consagre ao Senhor o início de cada dia.",
    slug: "oracao-da-manha"
  },
  {
    title: "Oração da Armadura de Deus",
    category: "Batalha Espiritual",
    reference: "Efésios 6:10–18",
    description: "Uma oração fundamentada na armadura espiritual descrita por Paulo.",
    slug: "armadura-de-deus"
  },
  {
    title: "Oração por Libertação",
    category: "Batalha Espiritual",
    reference: "João 8:36",
    description: "Uma oração fundamentada na liberdade que Cristo concede.",
    slug: "oracao-por-libertacao"
  },
  {
    title: "Oração pelo Fruto do Espírito",
    category: "Vida Cristã",
    reference: "Gálatas 5:22–23",
    description: "Um pedido pelo desenvolvimento do caráter de Cristo em nós.",
    slug: "fruto-do-espirito"
  },
  {
    title: "Oração por Santificação",
    category: "Vida Cristã",
    reference: "1 Tessalonicenses 4:3",
    description: "Uma oração por uma vida separada para Deus.",
    slug: "oracao-por-santificacao"
  },
  {
    title: "Oração pela Igreja",
    category: "Igreja e Ministério",
    reference: "Efésios 3:14–21",
    description: "Uma oração pela unidade, fortalecimento e crescimento espiritual da Igreja.",
    slug: "oracao-pela-igreja"
  },
  {
    title: "Oração pelos Pastores",
    category: "Igreja e Ministério",
    reference: "Hebreus 13:17",
    description: "Intercessão por aqueles que cuidam do rebanho do Senhor.",
    slug: "oracao-pelos-pastores"
  }
];

const prayerGrid = document.getElementById("prayerGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-button");
const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "Todas";

function renderPrayers() {
  const searchTerm = searchInput.value
    .trim()
    .toLowerCase();

  const filteredPrayers = prayers.filter(prayer => {
    const matchesCategory =
      selectedCategory === "Todas" ||
      prayer.category === selectedCategory;

    const searchableText = [
      prayer.title,
      prayer.category,
      prayer.reference,
      prayer.description
    ].join(" ").toLowerCase();

    const matchesSearch = searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  prayerGrid.innerHTML = "";

  emptyMessage.hidden = filteredPrayers.length > 0;

  filteredPrayers.forEach(prayer => {
    const card = document.createElement("article");
    card.className = "prayer-card";

    const category = document.createElement("span");
    category.className = "card-category";
    category.textContent = prayer.category;

    const title = document.createElement("h3");
    title.textContent = prayer.title;

    const reference = document.createElement("p");
    reference.className = "card-reference";
    reference.textContent = prayer.reference;

    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = prayer.description;

    const link = document.createElement("a");
    link.className = "card-link";
    link.href = `flipbooks/${prayer.slug}.html`;
    link.textContent = "Estudar oração →";

    card.append(category, title, reference, description, link);
    prayerGrid.appendChild(card);
  });
}

searchInput.addEventListener("input", renderPrayers);

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    renderPrayers();
  });
});

renderPrayers();

// PLAYER DE ÁUDIO

const audio = document.getElementById("mainAudio");
const playButton = document.getElementById("playButton");
const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");
const audioStatus = document.getElementById("audioStatus");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "00:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return (
    String(minutes).padStart(2, "0") +
    ":" +
    String(remainingSeconds).padStart(2, "0")
  );
}

playButton.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
    } catch (error) {
      audioStatus.textContent = "Não foi possível reproduzir o áudio.";
    }
  } else {
    audio.pause();
  }
});

audio.addEventListener("play", () => {
  playButton.textContent = "Ⅱ";
  playButton.setAttribute("aria-label", "Pausar áudio");
  audioStatus.textContent = "Reproduzindo oração...";
});

audio.addEventListener("pause", () => {
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Reproduzir áudio");

  if (!audio.ended) {
    audioStatus.textContent = "Áudio pausado";
  }
});

audio.addEventListener("loadedmetadata", () => {
  durationDisplay.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  currentTimeDisplay.textContent = formatTime(audio.currentTime);

  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    progressBar.value =
      (audio.currentTime / audio.duration) * 100;
  }
});

progressBar.addEventListener("input", () => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    audio.currentTime =
      (progressBar.value / 100) * audio.duration;
  }
});

volumeBar.addEventListener("input", () => {
  audio.volume = Number(volumeBar.value);
});

audio.addEventListener("ended", () => {
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Reproduzir áudio");
  progressBar.value = 0;
  audioStatus.textContent = "Oração concluída";
});

audio.addEventListener("error", () => {
  audioStatus.textContent =
    "Áudio não encontrado. Verifique o arquivo em audios/pai-nosso.mp3.";
});
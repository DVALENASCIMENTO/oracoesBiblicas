
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // BIBLIOTECA DE MÚSICAS INSTRUMENTAIS
  // =====================================

  const musicTracks = [
    {
      name: "Poderoso Deus",
      file: "audios/instrumentais/poderosoDeus.mp3"
    },
    {
      name: "Kadosh",
      file: "audios/instrumentais/Kadosh.mp3"
    },
    {
      name: "Perto Quero Estar",
      file: "audios/instrumentais/pertoQueroEstar.mp3"
    },
    {
      name: "Eu Entro no Santo dos Santos",
      file: "audios/instrumentais/euEntroNoSantoDosSantos.mp3"
    },
    {
      name: "Instrumental de Adoração",
      file: "audios/instrumentais/instrumental-de-adoracao.mp3"
    }
  ];

  const music = document.getElementById("background-music");
  const musicSelect = document.getElementById("music-select");
  const musicName = document.getElementById("music-name");
  const musicPlay = document.getElementById("music-play");
  const previousTrack = document.getElementById("previous-track");
  const nextTrack = document.getElementById("next-track");
  const musicVolume = document.getElementById("music-volume");
  const musicRepeat = document.getElementById("music-repeat");

  let currentTrack = 0;

  if (
    music &&
    musicSelect &&
    musicName &&
    musicPlay &&
    previousTrack &&
    nextTrack &&
    musicVolume &&
    musicRepeat
  ) {

    // VOLUME E REPETIÇÃO INICIAIS
    music.volume = Number(musicVolume.value);
    music.loop = musicRepeat.checked;

    // =====================================
    // CARREGAR MÚSICA
    // =====================================

    function loadTrack(index, autoplay = false) {

      if (!musicTracks.length) return;

      currentTrack =
        (index + musicTracks.length) % musicTracks.length;

      const track = musicTracks[currentTrack];

      music.pause();

      music.src = track.file;
      musicName.textContent = track.name;
      musicSelect.value = String(currentTrack);

      music.load();

      musicPlay.textContent = "▶";

      if (autoplay) {
        playMusic();
      }
    }

    // =====================================
    // REPRODUZIR MÚSICA
    // =====================================

    function playMusic() {

      music.play()
        .then(() => {
          musicPlay.textContent = "Ⅱ";
        })
        .catch(error => {

          musicPlay.textContent = "▶";

          console.error(
            "Erro ao reproduzir música:",
            error
          );

          alert(
            "Não foi possível reproduzir a música. Verifique o nome do arquivo e o caminho da pasta."
          );
        });
    }

    // BOTÃO PLAY / PAUSE
    musicPlay.addEventListener("click", () => {

      if (music.paused) {
        playMusic();
      } else {
        music.pause();
      }

    });

    // =====================================
    // PRÓXIMA E ANTERIOR
    // =====================================

    nextTrack.addEventListener("click", () => {
      loadTrack(currentTrack + 1, true);
    });

    previousTrack.addEventListener("click", () => {
      loadTrack(currentTrack - 1, true);
    });

    // =====================================
    // SELECIONAR MÚSICA
    // =====================================

    musicSelect.addEventListener("change", () => {
      loadTrack(Number(musicSelect.value), true);
    });

    // =====================================
    // CONTROLE DE VOLUME
    // =====================================

    musicVolume.addEventListener("input", () => {
      music.volume = Number(musicVolume.value);
    });

    // =====================================
    // REPETIR MÚSICA
    // =====================================

    musicRepeat.addEventListener("change", () => {
      music.loop = musicRepeat.checked;
    });

    // =====================================
    // EVENTOS DO REPRODUTOR
    // =====================================

    music.addEventListener("play", () => {
      musicPlay.textContent = "Ⅱ";
    });

    music.addEventListener("pause", () => {
      musicPlay.textContent = "▶";
    });

    music.addEventListener("ended", () => {

      if (!music.loop) {
        loadTrack(currentTrack + 1, true);
      }

    });

    music.addEventListener("error", () => {

      console.error(
        "Arquivo de música não encontrado ou formato incompatível:",
        music.src
      );

      musicPlay.textContent = "▶";
    });

    // INICIALIZA A PRIMEIRA MÚSICA
    loadTrack(0, false);

  }


  // =====================================
  // BIBLIOTECA DE ORAÇÕES
  // =====================================

  const prayerSelect = document.getElementById("prayer-select");
  const prayerSearch = document.getElementById("prayer-search");
  const prayerTitle = document.getElementById("prayer-title");
  const prayerReference = document.getElementById("prayer-reference");
  const prayerAudio = document.getElementById("prayer-audio");
  const narrationVolume = document.getElementById("narration-volume");
  const flipbookLink = document.getElementById("flipbook-link");

  if (
    prayerSelect &&
    prayerTitle &&
    prayerReference &&
    prayerAudio &&
    narrationVolume &&
    flipbookLink
  ) {

    // =====================================
    // ATUALIZAR ORAÇÃO SELECIONADA
    // =====================================

    function updatePrayer() {

      const option = prayerSelect.selectedOptions[0];

      if (!option || !option.value) return;

      const slug = option.value;

      const title = option.textContent
        .trim()
        .replace(/^\d+\.\s*/, "");

      const reference =
        option.dataset.ref || "Referência bíblica";

      // ATUALIZA TÍTULO
      prayerTitle.textContent = title;

      // ATUALIZA REFERÊNCIA BÍBLICA
      prayerReference.textContent = reference;

      // INTERROMPE A NARRAÇÃO ANTERIOR
      prayerAudio.pause();

      // CARREGA O NOVO ÁUDIO OGG
      prayerAudio.src = `audios/oracoes/${slug}.ogg`;

      prayerAudio.load();

      // ATUALIZA O FLIPBOOK
      flipbookLink.href = `flipbooks/${slug}.html`;
    }

    prayerSelect.addEventListener("change", updatePrayer);

    // =====================================
    // AVANÇAR AUTOMATICAMENTE PARA A PRÓXIMA
    // ORAÇÃO QUANDO O ÁUDIO TERMINAR
    // =====================================

    function playNextPrayer() {

      const options = Array.from(prayerSelect.options)
        .filter(option => option.value && !option.hidden);

      const currentIndex = options.findIndex(
        option => option.value === prayerSelect.value
      );

      // VERIFICA SE EXISTE UMA PRÓXIMA ORAÇÃO
      if (
        currentIndex === -1 ||
        currentIndex >= options.length - 1
      ) {
        console.log("Todas as orações foram concluídas.");
        return;
      }

      // SELECIONA A PRÓXIMA ORAÇÃO
      const nextPrayer = options[currentIndex + 1];

      prayerSelect.value = nextPrayer.value;

      // ATUALIZA TÍTULO, REFERÊNCIA E ÁUDIO
      updatePrayer();

      // INICIA AUTOMATICAMENTE A PRÓXIMA NARRAÇÃO
      prayerAudio.play().catch(error => {

        console.error(
          "Não foi possível iniciar a próxima oração:",
          error
        );

      });
    }

    // EVENTO DISPARADO QUANDO A ORAÇÃO TERMINA
    prayerAudio.addEventListener("ended", playNextPrayer);

    // =====================================
    // VOLUME DA NARRAÇÃO
    // =====================================

    prayerAudio.volume = Number(narrationVolume.value);

    narrationVolume.addEventListener("input", () => {
      prayerAudio.volume = Number(narrationVolume.value);
    });

    // =====================================
    // ERRO NO ÁUDIO DA ORAÇÃO
    // =====================================

    prayerAudio.addEventListener("error", () => {

      console.error(
        "Áudio da oração não encontrado ou formato incompatível:",
        prayerAudio.src
      );

    });

    // =====================================
    // PESQUISA DE ORAÇÕES
    // =====================================

    if (prayerSearch) {

      function normalizeText(text) {

        return text
          .toLocaleLowerCase("pt-BR")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .trim();

      }

      prayerSearch.addEventListener("input", () => {

        const search = normalizeText(prayerSearch.value);

        const options = Array.from(prayerSelect.options);

        let firstMatch = null;

        options.forEach(option => {

          if (!option.value) {
            option.hidden = false;
            return;
          }

          const title = normalizeText(option.textContent);

          const reference = normalizeText(
            option.dataset.ref || ""
          );

          const matches =
            title.includes(search) ||
            reference.includes(search);

          option.hidden = !matches;

          if (matches && !firstMatch) {
            firstMatch = option;
          }

        });

        if (firstMatch) {

          prayerSelect.value = firstMatch.value;
          updatePrayer();

        }

      });

    }

    // =====================================
    // CARREGAR ORAÇÃO INICIAL
    // =====================================

    updatePrayer();

  }


  // =====================================
  // ANO AUTOMÁTICO NO RODAPÉ
  // =====================================

  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

});

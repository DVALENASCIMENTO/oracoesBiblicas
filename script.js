
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // BIBLIOTECA DE MÚSICAS INSTRUMENTAIS
  // =====================================

  const musicTracks = [
    {
      name: "Adoração e Intimidade",
      file: "audios/instrumentais/adoracao-e-intimidade.mp3"
    },
    {
      name: "Piano para Oração",
      file: "audios/instrumentais/piano-para-oracao.mp3"
    },
    {
      name: "Ambiente de Consagração",
      file: "audios/instrumentais/ambiente-de-consagracao.mp3"
    },
    {
      name: "Descanso na Presença de Deus",
      file: "audios/instrumentais/descanso-na-presenca-de-deus.mp3"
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

    music.volume = Number(musicVolume.value);
    music.loop = musicRepeat.checked;

    function loadTrack(index, autoplay = false) {

      currentTrack =
        (index + musicTracks.length) % musicTracks.length;

      const track = musicTracks[currentTrack];

      music.src = track.file;
      musicName.textContent = track.name;
      musicSelect.value = String(currentTrack);

      music.load();

      if (autoplay) {
        music.play()
          .then(() => {
            musicPlay.textContent = "Ⅱ";
          })
          .catch(() => {
            musicPlay.textContent = "▶";
            console.error("Não foi possível reproduzir:", track.file);
          });
      } else {
        musicPlay.textContent = "▶";
      }
    }

    musicPlay.addEventListener("click", () => {

      if (music.paused) {

        if (!music.src) {
          loadTrack(currentTrack);
        }

        music.play()
          .then(() => {
            musicPlay.textContent = "Ⅱ";
          })
          .catch(() => {
            musicPlay.textContent = "▶";
            alert(
              "Não foi possível reproduzir a música. Verifique se o arquivo existe."
            );
          });

      } else {

        music.pause();
        musicPlay.textContent = "▶";

      }
    });

    nextTrack.addEventListener("click", () => {
      loadTrack(currentTrack + 1, true);
    });

    previousTrack.addEventListener("click", () => {
      loadTrack(currentTrack - 1, true);
    });

    musicSelect.addEventListener("change", () => {
      loadTrack(Number(musicSelect.value), true);
    });

    musicVolume.addEventListener("input", () => {
      music.volume = Number(musicVolume.value);
    });

    musicRepeat.addEventListener("change", () => {
      music.loop = musicRepeat.checked;
    });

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

    // Inicializa a primeira música sem iniciar automaticamente.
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

    function updatePrayer() {

      const option = prayerSelect.selectedOptions[0];

      if (!option || !option.value) return;

      const slug = option.value;

      const title = option.textContent
        .trim()
        .replace(/^\d+\.\s*/, "");

      const reference = option.dataset.ref || "Referência bíblica";

      // Atualiza título e referência.
      prayerTitle.textContent = title;
      prayerReference.textContent = reference;

      // Carrega o áudio correspondente à oração.
      prayerAudio.pause();
      prayerAudio.src = `audios/oracoes/${slug}.ogg`;
      prayerAudio.load();

      // Atualiza o link do flipbook.
      flipbookLink.href = `flipbooks/${slug}.html`;
    }

    prayerSelect.addEventListener("change", updatePrayer);

    // Volume independente da música instrumental.
    prayerAudio.volume = Number(narrationVolume.value);

    narrationVolume.addEventListener("input", () => {
      prayerAudio.volume = Number(narrationVolume.value);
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

          // Mantém a opção inicial de orientação.
          if (!option.value) {
            option.hidden = false;
            return;
          }

          const text = normalizeText(option.textContent);

          const matches = text.includes(search);

          option.hidden = !matches;

          if (matches && !firstMatch) {
            firstMatch = option;
          }

        });

        if (firstMatch) {

          prayerSelect.value = firstMatch.value;
          updatePrayer();

        } else if (search === "") {

          // Ao apagar a pesquisa, mantém a seleção atual.
          const selected = prayerSelect.selectedOptions[0];

          if (selected && selected.value) {
            updatePrayer();
          }

        }

      });

    }

    // Carrega a oração inicialmente selecionada.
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

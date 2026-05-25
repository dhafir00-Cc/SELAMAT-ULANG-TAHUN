(() => {
  const audio = document.getElementById("musicAudio");
  const trackGrid = document.getElementById("trackGrid");

  if (!audio || !trackGrid) {
    return;
  }

  const currentTitle = document.getElementById("currentTitle");
  const currentNote = document.getElementById("currentNote");
  const musicStatus = document.getElementById("musicStatus");
  const toggleMusic = document.getElementById("toggleMusic");
  const prevTrack = document.getElementById("prevTrack");
  const nextTrack = document.getElementById("nextTrack");
  const musicSeek = document.getElementById("musicSeek");
  const currentTime = document.getElementById("currentTime");
  const durationTime = document.getElementById("durationTime");
  const vinylDisc = document.getElementById("vinylDisc");
  const vinylNumber = document.getElementById("vinylNumber");

  const tracks = [
    {
      title: "Hari Ini Milikmu",
      file: "music1.mp3",
      note: "Track pembuka untuk membuat suasana ulang tahun terasa hangat.",
      symbol: "IS",
      theme: "logo-sun"
    },
    {
      title: "Bintang Baru",
      file: "music2.mp3",
      note: "Untuk momen senyum kecil yang muncul tanpa diminta.",
      symbol: "23",
      theme: "logo-heart"
    },
    {
      title: "Hari Baru",
      file: "music3.mp3",
      note: "Untuk bagian yang paling lembut dari hari spesial ini.",
      symbol: "IV",
      theme: "logo-star"
    },
    {
      title: "Langkah Ke China",
      file: "music4.mp3",
      note: "Untuk energi bahagia yang pelan-pelan naik.",
      symbol: "SA",
      theme: "logo-moon"
    },
    {
      title: "Jalan Pulang Mereka",
      file: "music5.mp3",
      note: "Untuk mengingat bahwa Intan sangat layak dirayakan.",
      symbol: "IN",
      theme: "logo-wave"
    },
    {
      title: "Rumah Kecilmu",
      file: "music6.mp3",
      note: "Penutup manis untuk playlist ulang tahun ke-23.",
      symbol: "06",
      theme: "logo-gem"
    }
  ];

  let activeIndex = 0;
  let isSeeking = false;

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) {
      return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const rest = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${rest}`;
  }

  function updateActiveCard() {
    document.querySelectorAll(".track-card").forEach((card, index) => {
      card.classList.toggle("is-active", index === activeIndex);
    });
  }

  function loadTrack(index, shouldPlay = false) {
    activeIndex = (index + tracks.length) % tracks.length;
    const track = tracks[activeIndex];

    if (!shouldPlay) {
      audio.removeAttribute("src");
      audio.load();
    }
    currentTitle.textContent = track.title;
    currentNote.textContent = track.note;
    musicStatus.textContent = `${track.file} siap diputar.`;
    vinylNumber.textContent = String(activeIndex + 1).padStart(2, "0");
    vinylDisc.className = `vinyl-disc ${track.theme}`;
    musicSeek.value = "0";
    currentTime.textContent = "0:00";
    durationTime.textContent = "0:00";
    toggleMusic.textContent = "Putar Musik";
    updateActiveCard();

    if (shouldPlay) {
      playActiveTrack();
    }
  }

  async function playActiveTrack() {
    const track = tracks[activeIndex];
    if (!audio.src || !audio.src.endsWith(track.file)) {
      audio.src = track.file;
      audio.load();
    }

    try {
      await audio.play();
      toggleMusic.textContent = "Jeda Musik";
      musicStatus.textContent = "Musik sedang diputar.";
      vinylDisc.classList.add("is-spinning");
      window.birthdayBurst?.(48);
    } catch (error) {
      toggleMusic.textContent = "Putar Musik";
      vinylDisc.classList.remove("is-spinning");
      musicStatus.textContent = `File ${tracks[activeIndex].file} belum ada atau belum bisa diputar.`;
    }
  }

  function pauseTrack() {
    audio.pause();
    toggleMusic.textContent = "Putar Musik";
    musicStatus.textContent = "Musik dijeda.";
    vinylDisc.classList.remove("is-spinning");
  }

  function togglePlayback() {
    if (audio.paused) {
      playActiveTrack();
    } else {
      pauseTrack();
    }
  }

  function renderTracks() {
    tracks.forEach((track, index) => {
      const card = document.createElement("button");
      card.className = "track-card";
      card.type = "button";
      card.innerHTML = `
        <span class="track-logo ${track.theme}" aria-hidden="true">${track.symbol}</span>
        <span class="track-meta">
          <strong>${track.title}</strong>
          <small>${track.file}</small>
        </span>
      `;
      card.addEventListener("click", () => loadTrack(index, true));
      trackGrid.appendChild(card);
    });
  }

  toggleMusic.addEventListener("click", togglePlayback);
  prevTrack.addEventListener("click", () => loadTrack(activeIndex - 1, !audio.paused));
  nextTrack.addEventListener("click", () => loadTrack(activeIndex + 1, !audio.paused));

  audio.addEventListener("loadedmetadata", () => {
    durationTime.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    if (!isSeeking && Number.isFinite(audio.duration) && audio.duration > 0) {
      musicSeek.value = String((audio.currentTime / audio.duration) * 100);
    }
    currentTime.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("ended", () => loadTrack(activeIndex + 1, true));
  audio.addEventListener("pause", () => {
    if (!audio.ended) {
      vinylDisc.classList.remove("is-spinning");
    }
  });
  audio.addEventListener("play", () => {
    vinylDisc.classList.add("is-spinning");
  });
  audio.addEventListener("error", () => {
    musicStatus.textContent = `File ${tracks[activeIndex].file} belum ditemukan. Tambahkan file ini ke folder website.`;
    toggleMusic.textContent = "Putar Musik";
    vinylDisc.classList.remove("is-spinning");
  });

  musicSeek.addEventListener("input", () => {
    isSeeking = true;
  });

  musicSeek.addEventListener("change", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(musicSeek.value) / 100) * audio.duration;
    }
    isSeeking = false;
  });

  renderTracks();
  loadTrack(0);
})();

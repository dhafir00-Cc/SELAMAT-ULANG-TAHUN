(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const smallScreen = window.matchMedia("(max-width: 620px)");
  const colors = ["#ff5b6e", "#ffc857", "#28d4c2", "#a98bff", "#9cf06d", "#fff8ef"];

  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    if (!canvas || !ctx) {
      return;
    }

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createParticle(x, y, burst = false) {
    const angle = randomBetween(0, Math.PI * 2);
    const velocity = burst ? randomBetween(4.1, 9) : randomBetween(1, 2.8);

    return {
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity - randomBetween(2, 5.4),
      size: randomBetween(5, 11),
      rotation: randomBetween(0, Math.PI * 2),
      spin: randomBetween(-0.18, 0.18),
      gravity: randomBetween(0.08, 0.16),
      drag: randomBetween(0.982, 0.992),
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: randomBetween(0.006, 0.014)
    };
  }

  function drawParticle(particle) {
    ctx.save();
    ctx.globalAlpha = particle.alpha;
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.rotation);
    ctx.fillStyle = particle.color;
    ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.58);
    ctx.restore();
  }

  function tickConfetti() {
    ctx.clearRect(0, 0, width, height);

    particles = particles.filter((particle) => {
      particle.vx *= particle.drag;
      particle.vy = particle.vy * particle.drag + particle.gravity;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.rotation += particle.spin;
      particle.alpha -= particle.decay;

      drawParticle(particle);
      return particle.alpha > 0 && particle.y < height + 40;
    });

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tickConfetti);
    } else {
      rafId = null;
    }
  }

  function startConfetti() {
    if (!rafId && canvas && ctx) {
      rafId = requestAnimationFrame(tickConfetti);
    }
  }

  function launchConfetti(amount = 90, originX = width / 2, originY = height * 0.42) {
    if (reducedMotion || !canvas || !ctx) {
      return;
    }

    const mobileAmount = Math.max(10, Math.floor(amount * 0.36));
    const finalAmount = smallScreen.matches ? mobileAmount : amount;

    for (let i = 0; i < finalAmount; i += 1) {
      particles.push(createParticle(originX, originY, true));
    }

    startConfetti();
  }

  function createAmbientSparkles() {
    if (reducedMotion || !canvas || !ctx) {
      return;
    }

    const amount = smallScreen.matches ? 1 : 3;
    for (let i = 0; i < amount; i += 1) {
      particles.push(createParticle(randomBetween(0, width), randomBetween(-40, height * 0.14)));
    }
    startConfetti();
  }

  window.birthdayBurst = launchConfetti;

  function updatePointerGlow(event) {
    document.documentElement.style.setProperty("--x", `${event.clientX}px`);
    document.documentElement.style.setProperty("--y", `${event.clientY}px`);
  }

  function initNavigation() {
    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".main-nav a").forEach((link) => {
      if (link.getAttribute("href") === current) {
        link.classList.add("active");
      }
    });
  }

  function initVideo() {
    const video = document.getElementById("birthdayVideo");
    const playButton = document.getElementById("playButton");
    const videoCover = document.getElementById("videoCover");

    if (!video || !playButton || !videoCover) {
      return;
    }

    const playButtonText = playButton.querySelector(".button-text");

    async function toggleVideo() {
      if (!video.paused) {
        video.pause();
        return;
      }

      try {
        await video.play();
        launchConfetti(78, width * 0.72, height * 0.34);
      } catch (error) {
        playButtonText.textContent = "Klik Video";
      }
    }

    function syncVideoButton() {
      playButton.classList.toggle("is-playing", !video.paused);
      playButtonText.textContent = video.paused ? "Putar Video" : "Jeda Video";
    }

    playButton.addEventListener("click", toggleVideo);
    videoCover.addEventListener("click", toggleVideo);
    video.addEventListener("play", () => {
      videoCover.classList.add("is-hidden");
      syncVideoButton();
    });
    video.addEventListener("pause", syncVideoButton);
    video.addEventListener("ended", () => {
      videoCover.classList.remove("is-hidden");
      syncVideoButton();
      launchConfetti(160, width / 2, height * 0.36);
    });
    syncVideoButton();
  }

  function initReasonCards() {
    const grid = document.getElementById("reasonGrid");
    const progress = document.getElementById("reasonProgress");
    const count = document.getElementById("reasonCount");
    const finalLetter = document.getElementById("letterFinal");

    if (!grid || !progress || !count || !finalLetter) {
      return;
    }

    const reasons = [
      "Karena Intan punya cara membuat hari biasa terasa lebih hangat.",
      "Karena senyum Intan bisa jadi alasan orang lain ikut kuat.",
      "Karena umur 23 pantas disambut dengan berani dan bahagia.",
      "Karena Intan layak mendapat hal baik tanpa harus selalu memintanya.",
      "Karena langkah kecil Intan tetap berarti, bahkan saat belum terlihat besar.",
      "Karena setiap fase baru butuh seseorang yang percaya pada dirinya sendiri.",
      "Karena Intan adalah nama yang hari ini harus dibuat bersinar.",
      "Karena tawa Intan adalah salah satu hal paling mahal di hari ini.",
      "Karena 23 bukan angka biasa, ini bab baru yang spesial.",
      "Karena Intan boleh istirahat tanpa merasa tertinggal.",
      "Karena mimpi Intan pantas didekati pelan-pelan sampai nyata.",
      "Karena dunia lebih ramah saat Intan sedang bahagia.",
      "Karena Intan selalu punya ruang untuk tumbuh lebih indah.",
      "Karena orang baik seperti Intan pantas dirayakan lebih dari sekali.",
      "Karena hari ini adalah pengingat bahwa Intan berharga.",
      "Karena masa depan Intan masih luas dan penuh kejutan baik.",
      "Karena ada banyak doa yang diam-diam mengarah ke Intan.",
      "Karena Intan tidak harus sempurna untuk dicintai sepenuh hati.",
      "Karena 23 akan jadi umur yang mengajarkan banyak hal lembut.",
      "Karena Intan punya cahaya yang tidak perlu dibandingkan.",
      "Karena kebahagiaan Intan layak jadi prioritas.",
      "Karena hari spesial butuh website spesial.",
      "Karena Intan Saravina, sederhana saja, sangat layak dirayakan."
    ];

    const opened = new Set();

    function updateProgress() {
      const total = reasons.length;
      const value = opened.size;
      count.textContent = `${value}/${total} terbuka`;
      progress.style.width = `${(value / total) * 100}%`;

      if (value === total) {
        finalLetter.classList.remove("is-hidden");
        launchConfetti(180);
      }
    }

    reasons.forEach((reason, index) => {
      const card = document.createElement("button");
      card.className = "reason-card";
      card.type = "button";
      card.innerHTML = `
        <span>${String(index + 1).padStart(2, "0")}</span>
        <h3>Rahasia kecil</h3>
        <p>Masih tersimpan.</p>
      `;

      card.addEventListener("click", () => {
        card.classList.add("is-open");
        card.querySelector("h3").textContent = `Alasan ${String(index + 1).padStart(2, "0")}`;
        card.querySelector("p").textContent = reason;

        if (!opened.has(index)) {
          opened.add(index);
          launchConfetti(34, width * randomBetween(0.22, 0.78), height * 0.32);
          updateProgress();
        }
      });

      grid.appendChild(card);
    });

    updateProgress();
  }

  function initWishGalaxy() {
    const galaxy = document.getElementById("wishGalaxy");
    const wishTitle = document.getElementById("wishTitle");
    const wishText = document.getElementById("wishText");
    const shuffle = document.getElementById("shuffleWish");

    if (!galaxy || !wishTitle || !wishText || !shuffle) {
      return;
    }

    const gtx = galaxy.getContext("2d");
    const wishes = [
      "Semoga Intan selalu menemukan alasan untuk tersenyum lebih dulu.",
      "Semoga umur 23 membawa kabar baik yang datang bertubi-tubi.",
      "Semoga hati Intan tenang, bahkan saat hari sedang penuh suara.",
      "Semoga rezeki Intan lapang dan datang dari arah yang indah.",
      "Semoga Intan dikelilingi orang-orang yang tulus.",
      "Semoga keberanian Intan tumbuh tanpa kehilangan kelembutan.",
      "Semoga mimpi yang lama disimpan mulai menemukan jalannya.",
      "Semoga Intan selalu punya tempat pulang yang aman.",
      "Semoga tubuh Intan sehat dan pikirannya lebih ringan.",
      "Semoga setiap usaha kecil Intan berbuah manis.",
      "Semoga Intan tidak lupa bahwa dirinya berharga.",
      "Semoga ada banyak tawa yang muncul tanpa perlu alasan besar.",
      "Semoga 23 jadi usia yang penuh kejutan menyenangkan.",
      "Semoga Intan semakin percaya pada dirinya sendiri.",
      "Semoga hari-hari Intan tidak pelit memberi bahagia.",
      "Semoga langkah yang ragu berubah jadi langkah yang mantap.",
      "Semoga Intan dicintai dengan cara yang membuatnya tenang.",
      "Semoga hal-hal yang tertunda akhirnya menemukan waktu terbaik.",
      "Semoga Intan selalu punya energi untuk hal yang ia sayang.",
      "Semoga masa depan Intan terasa dekat dan tidak menakutkan.",
      "Semoga Intan menemukan versi dirinya yang paling bebas.",
      "Semoga doa baik hari ini menemani sepanjang tahun.",
      "Semoga Intan Saravina selalu bersinar dengan caranya sendiri."
    ];

    const stars = wishes.map((wish, index) => {
      const ring = index % 4;
      const angle = (index / wishes.length) * Math.PI * 2 + ring * 0.35;
      const radius = 105 + ring * 58 + (index % 3) * 18;
      return {
        wish,
        x: 460 + Math.cos(angle) * radius,
        y: 310 + Math.sin(angle) * radius * 0.72,
        size: 5 + (index % 5),
        twinkle: Math.random() * Math.PI * 2
      };
    });

    let active = -1;
    let galaxyRaf = null;

    function drawGalaxy(time = 0) {
      gtx.clearRect(0, 0, galaxy.width, galaxy.height);

      const gradient = gtx.createRadialGradient(460, 310, 20, 460, 310, 520);
      gradient.addColorStop(0, "rgba(255, 200, 87, 0.13)");
      gradient.addColorStop(0.48, "rgba(40, 212, 194, 0.08)");
      gradient.addColorStop(1, "rgba(8, 8, 13, 0.86)");
      gtx.fillStyle = gradient;
      gtx.fillRect(0, 0, galaxy.width, galaxy.height);

      stars.forEach((star, index) => {
        const pulse = Math.sin(time / 520 + star.twinkle) * 0.32 + 0.9;
        gtx.beginPath();
        gtx.arc(star.x, star.y, star.size * pulse + (index === active ? 7 : 0), 0, Math.PI * 2);
        gtx.fillStyle = index === active ? "rgba(255, 200, 87, 0.92)" : "rgba(255, 248, 239, 0.88)";
        gtx.shadowBlur = index === active ? 28 : 14;
        gtx.shadowColor = index === active ? "#ffc857" : "#28d4c2";
        gtx.fill();
        gtx.shadowBlur = 0;
      });

      if (!reducedMotion) {
        galaxyRaf = requestAnimationFrame(drawGalaxy);
      }
    }

    function chooseStar(index) {
      active = index;
      wishTitle.textContent = `Bintang ${String(index + 1).padStart(2, "0")}`;
      wishText.textContent = stars[index].wish;
      launchConfetti(54, width * 0.5, height * 0.35);
      if (reducedMotion) {
        drawGalaxy();
      }
    }

    function pickFromPoint(event) {
      const rect = galaxy.getBoundingClientRect();
      const clientX = event.clientX ?? event.touches?.[0]?.clientX;
      const clientY = event.clientY ?? event.touches?.[0]?.clientY;
      const x = ((clientX - rect.left) / rect.width) * galaxy.width;
      const y = ((clientY - rect.top) / rect.height) * galaxy.height;

      let bestIndex = 0;
      let bestDistance = Infinity;
      stars.forEach((star, index) => {
        const distance = Math.hypot(star.x - x, star.y - y);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });

      chooseStar(bestIndex);
    }

    galaxy.addEventListener("pointerdown", pickFromPoint);
    shuffle.addEventListener("click", () => chooseStar(Math.floor(Math.random() * stars.length)));
    chooseStar(0);

    if (!reducedMotion) {
      galaxyRaf = requestAnimationFrame(drawGalaxy);
    }

    window.addEventListener("pagehide", () => cancelAnimationFrame(galaxyRaf));
  }

  resizeCanvas();
  initNavigation();
  initVideo();
  initReasonCards();
  initWishGalaxy();

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("pointermove", updatePointerGlow, { passive: true });

  if (!reducedMotion) {
    launchConfetti(70, window.innerWidth * 0.5, window.innerHeight * 0.38);
    window.setInterval(createAmbientSparkles, 1600);
  }
})();

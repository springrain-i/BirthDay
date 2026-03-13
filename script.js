const profileAvatar = document.getElementById("profileAvatar");
const profileSection = document.getElementById("profileSection");
const profileName = document.getElementById("profileName");
const profileBio = document.getElementById("profileBio");
const introLayer = document.getElementById("introLayer");
const envelopeWrap = document.getElementById("envelopeWrap");
const openLetterBtn = document.getElementById("openLetterBtn");
const birthdayBurst = document.getElementById("birthdayBurst");
const mainContent = document.getElementById("mainContent");
const burstTitle = document.getElementById("burstTitle");
const burstMessage = document.getElementById("burstMessage");
const burstSignature = document.getElementById("burstSignature");
const memoryPreview = document.getElementById("memoryPreview");
const memoryCanvas = document.getElementById("memoryCanvas");
const confirmEnterBtn = document.getElementById("confirmEnterBtn");
const sakuraLeft = document.getElementById("sakuraLeft");
const sakuraRight = document.getElementById("sakuraRight");
const introMusic = document.getElementById("introMusic");
const musicControlBtn = document.getElementById("musicControlBtn");
const musicControlText = document.getElementById("musicControlText");
const musicTrackSelect = document.getElementById("musicTrackSelect");
const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
const achievementList = document.getElementById("achievementList");
const monthLabels = document.getElementById("monthLabels");
const heatmap = document.getElementById("heatmap");
const workhardPeriod = document.getElementById("workhardPeriod");
const countDays = document.getElementById("countDays");
const countHours = document.getElementById("countHours");
const countMinutes = document.getElementById("countMinutes");
const countSeconds = document.getElementById("countSeconds");
const countdownTip = document.getElementById("countdownTip");
const heroSubtitle = document.getElementById("heroSubtitle");
const summaryList = document.getElementById("summaryList");
const chatContainer = document.getElementById("chatContainer");
const finalMessage = document.getElementById("finalMessage");
const slides = document.getElementById("slides");
const dots = document.getElementById("dots");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
let memoryTimer;
const enableMemoryPreview = !(pageData.intro && pageData.intro.enableMemoryPreview === false);

function getMusicOptions() {
  if (pageData.intro && Array.isArray(pageData.intro.musicOptions) && pageData.intro.musicOptions.length) {
    return pageData.intro.musicOptions;
  }
  return [{ label: "默认音乐", src: (pageData.intro && pageData.intro.musicSrc) || "music.mp3" }];
}

function setMusicTrack(src, keepPlaying = false) {
  if (!introMusic || !src) return;

  const wasPlaying = keepPlaying || !introMusic.paused;
  introMusic.src = src;

  if (wasPlaying) {
    introMusic.currentTime = 0;
    introMusic.play().catch(() => {
      updateMusicControlState();
    });
  }

  updateMusicControlState();
}

function startIntroSequence() {
  if (!introLayer || !openLetterBtn || !envelopeWrap || !birthdayBurst || !mainContent) {
    return;
  }

  document.body.classList.add("intro-active");

  if (pageData.intro) {
    if (burstTitle) burstTitle.textContent = pageData.intro.burstTitle || "生日快乐";
    if (burstMessage) burstMessage.textContent = pageData.intro.burstMessage || "愿你被爱包围，愿你笑容常在。";
    if (burstSignature) {
      burstSignature.textContent = pageData.intro.burstSignature || "makeby 爱你的曲奇 (๑˃ᴗ˂)ﻭ";
    }
    if (introMusic) {
      introMusic.loop = true;
      introMusic.volume = 0.72;
      if (!introMusic.src) {
        setMusicTrack(pageData.intro.musicSrc || "music.mp3", false);
      }
    }
  }

  buildSakuraParticles(sakuraLeft, 18);
  buildSakuraParticles(sakuraRight, 18);

  openLetterBtn.addEventListener("click", () => {
    openLetterBtn.disabled = true;

    if (introMusic && introMusic.src) {
      introMusic.play().catch(() => {
        // Ignore blocked playback; user can still continue without audio.
      });
    }

    envelopeWrap.querySelector(".envelope").classList.add("opened");

    setTimeout(() => {
      envelopeWrap.style.opacity = "0";
      birthdayBurst.classList.add("show");

      if (enableMemoryPreview) {
        startMemoryPreview();
      } else {
        setTimeout(enterMainPage, 1300);
      }
    }, 700);
  });

  if (confirmEnterBtn) {
    confirmEnterBtn.addEventListener("click", enterMainPage);
  }
}

function enterMainPage() {
  if (memoryTimer) clearInterval(memoryTimer);
  closeImageLightbox();

  if (envelopeWrap) {
    envelopeWrap.style.opacity = "";
  }

  if (memoryPreview) {
    memoryPreview.classList.remove("show");
  }
  if (memoryCanvas) {
    memoryCanvas.innerHTML = "";
  }
  if (confirmEnterBtn) {
    confirmEnterBtn.disabled = true;
    confirmEnterBtn.textContent = "回忆加载中...";
  }

  if (birthdayBurst) {
    birthdayBurst.classList.remove("dimmed");
    birthdayBurst.classList.remove("show");
  }

  introLayer.classList.add("hidden");

  document.body.classList.remove("intro-active");

  mainContent.classList.remove("content-locked");
  mainContent.classList.add("content-unlocked");
  mainContent.style.opacity = "";
  mainContent.style.transform = "";
  mainContent.style.pointerEvents = "";

  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getMemoryItems() {
  const realImages = pageData.images.filter((item) => item.src).map((item) => ({ ...item, type: "image" }));

  if (realImages.length > 0) {
    return realImages.slice(0, 14);
  }

  return [
    { type: "placeholder", text: "把第一张合照放进 images[0]，这里就会显示真实回忆" },
    { type: "placeholder", text: "再补一张最喜欢的照片，浪漫会更完整" },
    { type: "placeholder", text: "最后放一张生日主题照，仪式感直接拉满" }
  ];
}

function buildMemorySlots(count) {
  // Build a fixed collage that reads "21": left side forms "2", right side forms "1".
  const layout = [
    { left: 11, top: 10, width: 138, rot: -8, shiftX: -50 },
    { left: 21, top: 9, width: 140, rot: -4, shiftX: -50 },
    { left: 31, top: 10, width: 138, rot: 8, shiftX: -50 },
    { left: 31, top: 23, width: 140, rot: 6, shiftX: -50 },
    { left: 23, top: 36, width: 142, rot: -3, shiftX: -50 },
    { left: 15, top: 50, width: 140, rot: -7, shiftX: -50 },
    { left: 21, top: 66, width: 138, rot: -4, shiftX: -50 },
    { left: 30, top: 66, width: 138, rot: 6, shiftX: -50 },
    { left: 70, top: 10, width: 150, rot: -6, shiftX: 50 },
    { left: 78, top: 10, width: 150, rot: 6, shiftX: 50 },
    { left: 74, top: 26, width: 155, rot: 0, shiftX: 50 },
    { left: 74, top: 42, width: 155, rot: 0, shiftX: 50 },
    { left: 74, top: 58, width: 155, rot: 0, shiftX: 50 },
    { left: 74, top: 74, width: 155, rot: 0, shiftX: 50 }
  ];

  return layout.slice(0, count);
}

function createMemoryCard(item, index, slot) {
  const card = item.type === "image" ? document.createElement("img") : document.createElement("div");
  card.className = "memory-photo";

  if (item.type === "image") {
    card.src = item.src;
    card.alt = item.alt || "浪漫回忆";
    card.dataset.previewSrc = item.src;
  } else {
    card.classList.add("placeholder");
    card.textContent = item.text;
  }

  card.style.left = `${slot.left}%`;
  card.style.top = `${slot.top}%`;
  card.style.width = `${slot.width}px`;
  card.style.setProperty("--base-z", String(index + 1));
  card.style.setProperty("--rot", `${slot.rot}deg`);
  const shiftX = slot.shiftX || 0;
  card.style.setProperty("--shift-x", `${shiftX}px`);
  return card;
}

function openImageLightbox(src, alt = "放大预览") {
  if (!imageLightbox || !lightboxImage || !src) return;
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  imageLightbox.classList.add("show");
  imageLightbox.setAttribute("aria-hidden", "false");
}

function closeImageLightbox() {
  if (!imageLightbox || !lightboxImage) return;
  imageLightbox.classList.remove("show");
  imageLightbox.setAttribute("aria-hidden", "true");
  lightboxImage.removeAttribute("src");
}

function setupImageLightbox() {
  if (memoryCanvas) {
    memoryCanvas.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLImageElement)) return;
      const src = target.dataset.previewSrc || target.src;
      openImageLightbox(src, target.alt || "回忆图片");
    });
  }

  if (slides) {
    slides.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLImageElement)) return;
      if (!target.classList.contains("slide")) return;
      openImageLightbox(target.currentSrc || target.src, target.alt || "浪漫回忆");
    });
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener("click", closeImageLightbox);
  }

  if (imageLightbox) {
    imageLightbox.addEventListener("click", (event) => {
      if (event.target === imageLightbox) {
        closeImageLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeImageLightbox();
    }
  });
}

function startMemoryPreview() {
  if (!memoryPreview || !memoryCanvas || !confirmEnterBtn) {
    setTimeout(enterMainPage, 1800);
    return;
  }

  birthdayBurst.classList.add("dimmed");
  memoryPreview.classList.add("show");
  memoryCanvas.innerHTML = "";
  confirmEnterBtn.disabled = true;
  confirmEnterBtn.textContent = "回忆加载中...";

  const items = getMemoryItems();
  const slots = buildMemorySlots(items.length);
  let index = 0;

  if (memoryTimer) clearInterval(memoryTimer);
  memoryTimer = setInterval(() => {
    const card = createMemoryCard(items[index], index, slots[index]);
    memoryCanvas.appendChild(card);
    index += 1;

    if (index >= items.length) {
      clearInterval(memoryTimer);
      confirmEnterBtn.disabled = false;
      confirmEnterBtn.textContent = "确认进入主网页";
    }
  }, 1100);
}

function updateMusicControlState() {
  if (!musicControlBtn || !musicControlText || !introMusic) return;

  if (!introMusic.src) {
    musicControlText.textContent = "音乐: 未设置";
    musicControlBtn.classList.remove("playing");
    return;
  }

  if (introMusic.paused) {
    musicControlText.textContent = "音乐: 已暂停";
    musicControlBtn.classList.remove("playing");
  } else {
    musicControlText.textContent = "音乐: 播放中";
    musicControlBtn.classList.add("playing");
  }
}

function setupMusicControl() {
  if (!musicControlBtn || !introMusic) return;

  const options = getMusicOptions();
  if (musicTrackSelect) {
    musicTrackSelect.innerHTML = "";
    options.forEach((opt) => {
      const option = document.createElement("option");
      option.value = opt.src;
      option.textContent = opt.label;
      musicTrackSelect.appendChild(option);
    });
  }

  const defaultSrc = (pageData.intro && pageData.intro.musicSrc) || options[0].src;
  setMusicTrack(defaultSrc, false);

  if (musicTrackSelect) {
    musicTrackSelect.value = defaultSrc;
  }

  updateMusicControlState();

  musicControlBtn.addEventListener("click", () => {
    if (!introMusic.src) {
      updateMusicControlState();
      return;
    }

    if (introMusic.paused) {
      introMusic.play().catch(() => {
        updateMusicControlState();
      });
    } else {
      introMusic.pause();
    }
  });

  introMusic.addEventListener("play", updateMusicControlState);
  introMusic.addEventListener("pause", updateMusicControlState);
  introMusic.addEventListener("ended", updateMusicControlState);

  if (musicTrackSelect) {
    musicTrackSelect.addEventListener("change", (event) => {
      const nextSrc = event.target.value;
      setMusicTrack(nextSrc, !introMusic.paused);
    });
  }
}

function buildSakuraParticles(container, count) {
  if (!container) return;

  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDelay = `${Math.random() * 2.8}s`;
    petal.style.animationDuration = `${4.2 + Math.random() * 4.2}s`;
    petal.style.transform = `scale(${0.7 + Math.random() * 0.7})`;
    container.appendChild(petal);
  }
}

profileName.textContent = pageData.profile.name;
profileBio.textContent = pageData.profile.bio;
if (pageData.profile.avatar) {
  profileAvatar.src = pageData.profile.avatar;
} else {
  profileAvatar.alt = "请在 data.js 的 profile.avatar 填入头像链接";
}

pageData.achievements.forEach((item) => {
  const li = document.createElement("li");
  li.textContent = item;
  achievementList.appendChild(li);
});

heroSubtitle.textContent = pageData.heroSubtitle;
finalMessage.textContent = pageData.finalMessage;

pageData.summary.forEach((item) => {
  const li = document.createElement("li");
  li.textContent = item;
  summaryList.appendChild(li);
});

pageData.dialogue.forEach((item) => {
  const div = document.createElement("div");
  div.className = `message message-${item.from}`;
  div.textContent = item.text;
  chatContainer.appendChild(div);
});

pageData.images.forEach((img) => {
  if (img.src) {
    const image = document.createElement("img");
    image.className = "slide";
    image.src = img.src;
    image.alt = img.alt;
    image.loading = "lazy";
    slides.appendChild(image);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "slide-placeholder";
    placeholder.textContent = `${img.alt}。${img.note || "请在 data.js 里填入图片链接"}`;
    slides.appendChild(placeholder);
  }

  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", "跳转到对应图片");
  dots.appendChild(dot);
});

function formatDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;
}

function getHeatmapDates(days) {
  const list = [];
  const end = new Date();
  end.setHours(0, 0, 0, 0);

  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(end);
    d.setDate(end.getDate() - i);
    list.push(d);
  }
  return list;
}

function drawHeatmap() {
  const totalDays = pageData.workhard.days || 371;
  const days = getHeatmapDates(totalDays);
  const first = days[0];
  const last = days[days.length - 1];
  workhardPeriod.textContent = `${formatDate(first)} to ${formatDate(last)}`;

  const padStart = (first.getDay() + 6) % 7;
  for (let i = 0; i < padStart; i += 1) {
    const pad = document.createElement("span");
    pad.className = "cell";
    heatmap.appendChild(pad);
  }

  days.forEach((d) => {
    const cell = document.createElement("span");
    cell.className = "cell level-4";
    cell.title = `${formatDate(d)}: 她超努力`;
    heatmap.appendChild(cell);
  });

  const totalCells = heatmap.children.length;
  const totalColumns = Math.ceil(totalCells / 7);
  monthLabels.style.gridTemplateColumns = `repeat(${totalColumns}, 12px)`;

  const monthMap = new Map();
  days.forEach((d, index) => {
    if (d.getDate() === 1 || index === 0) {
      const col = Math.floor((index + padStart) / 7);
      if (!monthMap.has(col)) {
        monthMap.set(col, d.toLocaleString("en", { month: "short" }));
      }
    }
  });

  for (let col = 0; col < totalColumns; col += 1) {
    const label = document.createElement("span");
    label.textContent = monthMap.get(col) || "";
    monthLabels.appendChild(label);
  }
}

function formatNumber(num) {
  return String(num).padStart(2, "0");
}

function startCountdown() {
  const target = new Date(pageData.countdown.target);

  function tick() {
    const now = new Date();
    const diffMs = target.getTime() - now.getTime();

    if (diffMs <= 0) {
      countDays.textContent = "00";
      countHours.textContent = "00";
      countMinutes.textContent = "00";
      countSeconds.textContent = "00";
      countdownTip.textContent = pageData.countdown.doneText;
      return;
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    countDays.textContent = formatNumber(days);
    countHours.textContent = formatNumber(hours);
    countMinutes.textContent = formatNumber(minutes);
    countSeconds.textContent = formatNumber(seconds);
    countdownTip.textContent = "每一秒都在靠近你的生日惊喜";
  }

  tick();
  setInterval(tick, 1000);
}

let current = 0;
let sliderTimer;
const sliderIntervalMs = 3200;

function updateSlider(index) {
  const total = pageData.images.length;
  current = (index + total) % total;
  slides.style.transform = `translateX(-${current * 100}%)`;

  [...dots.children].forEach((dot, i) => {
    dot.classList.toggle("active", i === current);
  });
}

function stopSliderAutoplay() {
  if (!sliderTimer) return;
  clearInterval(sliderTimer);
  sliderTimer = null;
}

function startSliderAutoplay() {
  if (!slides || pageData.images.length <= 1 || sliderTimer) return;
  sliderTimer = setInterval(() => {
    updateSlider(current + 1);
  }, sliderIntervalMs);
}

function resetSliderAutoplay() {
  stopSliderAutoplay();
  startSliderAutoplay();
}

prevBtn.addEventListener("click", () => {
  updateSlider(current - 1);
  resetSliderAutoplay();
});

nextBtn.addEventListener("click", () => {
  updateSlider(current + 1);
  resetSliderAutoplay();
});

[...dots.children].forEach((dot, i) => {
  dot.addEventListener("click", () => {
    updateSlider(i);
    resetSliderAutoplay();
  });
});

if (slides) {
  slides.addEventListener("mouseenter", stopSliderAutoplay);
  slides.addEventListener("mouseleave", startSliderAutoplay);
  slides.addEventListener("touchstart", stopSliderAutoplay, { passive: true });
  slides.addEventListener("touchend", startSliderAutoplay, { passive: true });
}

updateSlider(0);
startSliderAutoplay();
drawHeatmap();
startCountdown();
startIntroSequence();
setupMusicControl();
setupImageLightbox();

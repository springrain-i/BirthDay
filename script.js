const profileAvatar = document.getElementById("profileAvatar");
const profileName = document.getElementById("profileName");
const profileBio = document.getElementById("profileBio");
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
let timer;

function updateSlider(index) {
  const total = pageData.images.length;
  current = (index + total) % total;
  slides.style.transform = `translateX(-${current * 100}%)`;

  [...dots.children].forEach((dot, i) => {
    dot.classList.toggle("active", i === current);
  });
}

function startAutoPlay() {
  stopAutoPlay();
  timer = setInterval(() => {
    updateSlider(current + 1);
  }, 3200);
}

function stopAutoPlay() {
  if (timer) {
    clearInterval(timer);
  }
}

prevBtn.addEventListener("click", () => {
  updateSlider(current - 1);
  startAutoPlay();
});

nextBtn.addEventListener("click", () => {
  updateSlider(current + 1);
  startAutoPlay();
});

[...dots.children].forEach((dot, i) => {
  dot.addEventListener("click", () => {
    updateSlider(i);
    startAutoPlay();
  });
});

updateSlider(0);
startAutoPlay();
drawHeatmap();
startCountdown();

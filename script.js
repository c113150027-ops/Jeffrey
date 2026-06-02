const characters = {
  sumu: {
    tag: "主角",
    title: "蘇木 Sumu",
    body: "技術高超的記憶裁縫，患有嚴重失眠症。他以為自己是孤兒，卻發現背景檔案全是數位偽造。"
  },
  anna: {
    tag: "女主角",
    title: "安娜 Anna",
    body: "科技巨頭涅槃公司的高管之女，腦中藏有公司違法實驗的關鍵數據。她來到蘇木身邊並非巧合。"
  },
  tailor: {
    tag: "反派",
    title: "裁縫大師 The Grand Tailor",
    body: "隱身於雲端背後的神秘人，控制著整座城市的集體記憶，並將蘇木視為最完美的實驗品。"
  }
};

const detail = document.querySelector("#character-detail");
document.querySelectorAll(".character-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".character-card").forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    const data = characters[card.dataset.character];
    detail.innerHTML = `
      <p class="tag">${data.tag}</p>
      <h3>${data.title}</h3>
      <p>${data.body}</p>
    `;
  });
});

const canvas = document.querySelector("#memory-rain");
const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
let threads = [];

function resize() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  threads = Array.from({ length: Math.floor(width / 18) }, (_, index) => ({
    x: index * 18 + Math.random() * 10,
    y: Math.random() * height,
    speed: 0.35 + Math.random() * 1.2,
    length: 40 + Math.random() * 140,
    hue: Math.random() > 0.5 ? 190 : 335
  }));
}

function draw() {
  ctx.clearRect(0, 0, width, height);
  threads.forEach((thread) => {
    const gradient = ctx.createLinearGradient(thread.x, thread.y - thread.length, thread.x, thread.y);
    gradient.addColorStop(0, `hsla(${thread.hue}, 100%, 65%, 0)`);
    gradient.addColorStop(1, `hsla(${thread.hue}, 100%, 65%, 0.42)`);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(thread.x, thread.y - thread.length);
    ctx.lineTo(thread.x + Math.sin(thread.y * 0.01) * 10, thread.y);
    ctx.stroke();
    thread.y += thread.speed;
    if (thread.y - thread.length > height) {
      thread.y = -20;
      thread.x = Math.random() * width;
    }
  });
  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
draw();

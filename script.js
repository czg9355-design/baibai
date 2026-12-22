
// 星星祝福內容
const wishes = [
  "願妳每天都有值得期待的小事，生活充滿驚喜。♡",
  "希望妳不管遇到什麼，都能保有勇敢和溫柔。",
  "願妳喜歡的事情都能順利，想去的地方都能抵達。",
  "希望每一個平凡的日子，都能有一點小小的幸福。",
  "最重要的是，希望妳永遠都能做自己喜歡的樣子。♡"
];

// 照片回憶文字
const memories = [
  "一份值得收藏的小小回憶。希望以後還有更多。",
  "把這些美好的片刻，留給未來慢慢回味。",
  "生活中那些不經意的瞬間，也可以很珍貴。♡"
];

let collectedStars = [];

// 切換頁面
function goToPage(pageId) {
  const targetPage = document.getElementById(pageId);

  if (!targetPage) {
    alert("找不到頁面：" + pageId);
    return;
  }

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  targetPage.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// 點擊星星

function openWish(index) {
  const buttons = document.querySelectorAll(".star-button");

  document.getElementById("wish-message").textContent =
    wishes[index];

  if (!collectedStars.includes(index)) {
    collectedStars.push(index);
    buttons[index].classList.add("collected");
  }

  document.getElementById("wish-counter").textContent =
    `已收集 ${collectedStars.length} / 5 顆星星`;

  // 五顆星星全部收集完成
  if (collectedStars.length === 5) {
    document.getElementById("wish-message").textContent =
      "恭喜妳收集了所有星星！願這些小小的祝福，陪伴妳度過每一個美好的日子。♡";
  }
}


// 點擊照片，開啟放大展示
function openMemory(index) {
  const photos = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg"
  ];

  const modal = document.getElementById("memory-modal");
  const image = document.getElementById("memory-large-image");
  const text = document.getElementById("memory-large-text");

  image.src = photos[index];
  text.textContent = memories[index];

    modal.classList.add("show");
}

// 關閉照片展示
function closeMemory() {
  document.getElementById("memory-modal").classList.remove("show");
}

// 開啟生日信

function showLetter() {
  const letter = document.getElementById("letter");

  letter.classList.toggle("hidden");

  if (!letter.classList.contains("hidden")) {
    letter.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    // 開啟生日信時播放愛心動畫
    createCelebration();
  }
}

// 製作愛心與星星飄落
function createCelebration() {
  const symbols = ["♡", "♥", "✦", "✨", "💕"];

  for (let i = 0; i < 30; i++) {
    const item = document.createElement("div");

    item.className = "celebration-piece";
    item.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    item.style.left = Math.random() * 100 + "vw";
    item.style.animationDuration =
      (3 + Math.random() * 3) + "s";

    item.style.animationDelay =
      Math.random() * 2 + "s";

    item.style.fontSize =
      (15 + Math.random() * 20) + "px";

    document.body.appendChild(item);

    setTimeout(() => {
      item.remove();
    }, 7000);
  }
}


// 首頁星星背景
const starContainer = document.getElementById("home-stars");

for (let i = 0; i < 35; i++) {
  const star = document.createElement("span");

  star.className = "sparkle";
  star.textContent = "✦";

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.fontSize = (Math.random() * 12 + 6) + "px";
  star.style.animationDelay = Math.random() * 3 + "s";

  starContainer.appendChild(star);
}
// 吹熄生日蠟燭
function blowCandle() {
  const candle = document.querySelector(".candle");
  const message = document.getElementById("candle-message");

  if (candle.classList.contains("blown")) {
    return;
  }

  candle.classList.add("blown");

  message.textContent = "願望已送達 ✨ 願妳所有美好都能實現。";

  // 播放生日驚喜動畫
  createCelebration();
}
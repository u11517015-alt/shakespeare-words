// 莎士比亞 A to Z：選字母、換詞、播放音檔。
// 規則：不自動播放、聲音不重疊、換詞時停止目前的聲音、載入失敗要有提示。

const $ = (id) => document.getElementById(id);
const player = new Audio();
let index = 0;
let playingKind = null;

function buildLetterBar() {
  const bar = $("letterBar");
  WORDS.forEach((w, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = w.letter;
    b.setAttribute("aria-label", w.letter + "：" + w.word);
    b.addEventListener("click", () => show(i));
    bar.appendChild(b);
  });
}

function stopAudio() {
  player.pause();
  if (player.src) player.currentTime = 0;
  playingKind = null;
  document.querySelectorAll(".play").forEach((b) => {
    b.classList.remove("playing");
    b.querySelector(".icon").textContent = "▶";
  });
}

function show(i) {
  stopAudio();
  index = (i + WORDS.length) % WORDS.length;
  const w = WORDS[index];

  $("bigLetter").textContent = w.letter;
  $("word").textContent = w.word;
  $("zh").textContent = w.zh;
  $("quote").textContent = "“" + w.quote + "”";
  $("quoteZh").textContent = w.quoteZh;
  $("source").textContent = "— " + w.source;
  $("count").textContent = (index + 1) + " / " + WORDS.length;
  $("audioNote").textContent = "";

  const art = $("art");
  const figure = art.parentElement;
  figure.classList.remove("missing");
  $("artNote").hidden = true;
  art.alt = "印象派油畫風格配圖：" + w.scene;
  art.src = w.image;

  document.querySelectorAll("#letterBar button").forEach((b, k) => {
    b.setAttribute("aria-current", k === index ? "true" : "false");
  });
  if (location.hash !== "#" + w.letter.toLowerCase()) {
    history.replaceState(null, "", "#" + w.letter.toLowerCase());
  }
}

function play(kind) {
  const w = WORDS[index];
  const btn = kind === "word" ? $("playWord") : $("playQuote");
  if (playingKind === kind) {          // 再按一次 = 停止
    stopAudio();
    return;
  }
  stopAudio();                          // 不讓兩個聲音重疊
  playingKind = kind;
  btn.classList.add("playing");
  btn.querySelector(".icon").textContent = "■";
  $("audioNote").textContent = "";
  player.src = kind === "word" ? w.wordAudio : w.quoteAudio;
  player.play().catch(() => audioFailed());
}

function audioFailed() {
  const w = WORDS[index];
  const file = playingKind === "quote" ? w.quoteAudio : w.wordAudio;
  stopAudio();
  $("audioNote").textContent = "無法播放 " + file + "，請確認音檔已放進資料夾且檔名正確。";
}

player.addEventListener("ended", stopAudio);
player.addEventListener("error", () => { if (playingKind) audioFailed(); });

$("art").addEventListener("error", () => {
  $("art").parentElement.classList.add("missing");
  $("artNote").hidden = false;
});

$("playWord").addEventListener("click", () => play("word"));
$("playQuote").addEventListener("click", () => play("quote"));
$("prev").addEventListener("click", () => show(index - 1));
$("next").addEventListener("click", () => show(index + 1));

document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "ArrowLeft") show(index - 1);
  if (e.key === "ArrowRight") show(index + 1);
});

buildLetterBar();
const start = WORDS.findIndex((w) => "#" + w.letter.toLowerCase() === location.hash.toLowerCase());
show(start >= 0 ? start : 0);

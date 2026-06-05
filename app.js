const FALLBACK_CATALOG = [
  ["dong-fang-hong", 1, "东方红", "王春燕 / 央视网", "https://tv.cctv.com/2016/04/30/VIDEtqk0ymExaKXlBQlhom87160430.shtml", ["东方红", "王春燕", "红歌"], ["红歌", "经典", "独唱", "央视"]],
  ["mei-you-gong-chan-dang", 2, "没有共产党就没有新中国", "国防微视频 / 央视网", "https://tv.cctv.com/2025/08/20/VIDEx0iYlhcuGPKn1WMGIc0s250820.shtml", ["没有共产党就没有新中国", "红歌"], ["红歌", "合唱", "经典", "央视"]],
  ["ge-chang-zu-guo", 3, "歌唱祖国", "中央音乐学院交响乐团、合唱团 / 央视网", "https://tv.cctv.com/2021/09/10/VIDE9PA9uSbSb0zwIreb07Iv210910.shtml", ["歌唱祖国", "祖国"], ["祖国", "红歌", "合唱", "央视"]],
  ["wo-de-zu-guo", 4, "我的祖国", "金婷婷 / 央视网", "https://tv.cctv.com/2021/08/17/VIDE4JQDy7kQXtQNR9ZabgsY210817.shtml", ["我的祖国", "祖国"], ["祖国", "女声", "经典", "央视"]],
  ["she-hui-zhu-yi-hao", 5, "社会主义好", "中央音乐学院交响乐团、合唱团 / 央视网", "https://tv.cctv.com/2021/09/10/VIDEZA02cKyqnlRzPnYTPCk4210910.shtml", ["社会主义好", "红歌"], ["红歌", "合唱", "央视"]],
  ["da-hai-hang-xing-kao-duo-shou", 6, "大海航行靠舵手", "朱风奇 / 央视网", "https://tv.cctv.com/2019/06/05/VIDEj3z0Oi642hMTbvPP8xnB190605.shtml", ["大海航行靠舵手", "红歌"], ["红歌", "男声", "经典", "央视"]],
  ["bei-jing-de-jin-shan-shang", 7, "北京的金山上", "才旦卓玛 / 央视网", "https://tv.cctv.com/2021/02/27/VIDENjTXd01QxMU2w1rQcOEP210227.shtml", ["北京的金山上"], ["老歌", "女声", "民族", "央视"]],
  ["nan-ni-wan", 8, "南泥湾", "金霖 / 央视网", "https://tv.cctv.com/2021/12/08/VIDE8WxOkRZiYudR4cFefAhx211208.shtml", ["南泥湾", "红歌"], ["红歌", "女声", "经典", "央视"]],
  ["xiu-hong-qi", 9, "绣红旗", "王莉、伊泓远、曲丹 / 央视网", "https://tv.cctv.com/2021/06/30/VIDEBmdssWv1yuKSjHmDgz6k210630.shtml", ["绣红旗", "红旗"], ["红歌", "女声", "歌剧", "央视"]],
  ["hong-mei-zan", 10, "红梅赞", "王莉 / 央视网", "https://tv.cctv.com/2021/06/30/VIDExe0vXhCt7vRYJArFVyAp210630.shtml", ["红梅赞", "红梅"], ["红歌", "女声", "歌剧", "央视"]],
  ["ying-shan-hong", 11, "映山红", "央视频", "https://w.yangshipin.cn/video?type=0&vid=w000020rvzq", ["映山红"], ["红歌", "女声", "经典", "央视频"]],
  ["shi-song-hong-jun", 12, "十送红军", "降央卓玛 / 央视网", "https://tv.cctv.com/2020/04/25/VIDEv1bD4aq1WknvoRNV4HWw200425.shtml", ["十送红军", "红军"], ["红军", "红歌", "女声", "央视"]],
  ["hong-hu-shui-lang-da-lang", 13, "洪湖水浪打浪", "王庆爽 / 央视网", "https://tv.cctv.com/2020/04/17/VIDEqCFiodBRAdpEctgcMtNm200417.shtml", ["洪湖水浪打浪", "洪湖"], ["老歌", "女声", "歌剧", "央视"]],
  ["liu-yang-he", 14, "浏阳河", "陈黎 / 央视网", "https://tv.cctv.com/2024/06/08/VIDE9P9ozW8cqj0ieiNNzVAJ240608.shtml", ["浏阳河"], ["老歌", "女声", "经典", "央视"]],
  ["cao-yuan-shang-sheng-qi-bu-luo-de-tai-yang", 15, "草原上升起不落的太阳", "春雷 / 央视网", "https://tv.cctv.com/2023/07/22/VIDEDn5jiJQw93oYoeFIAJJU230722.shtml", ["草原上升起不落的太阳", "草原"], ["草原", "男声", "民族", "央视"]],
  ["zai-na-tao-hua-sheng-kai-de-di-fang", 16, "在那桃花盛开的地方", "蒋大为 / 央视网", "https://tv.cctv.com/2021/07/21/VIDEJYZ6ashmBzLxEgr8sNmk210721.shtml", ["在那桃花盛开的地方", "桃花"], ["老歌", "男声", "经典", "央视"]],
  ["fu-qin", 17, "父亲", "刘和刚 / 央视网", "https://tv.cctv.com/2020/05/19/VIDEwrOgeB7tcGusOLkfqyX4200519.shtml", ["父亲"], ["亲情", "父亲", "男声", "央视"]],
  ["mu-qin", 18, "母亲", "阎维文 / 央视网", "https://tv.cctv.com/2019/10/24/VIDES3GPi3NnzKFpKbSkqxYl191024.shtml", ["母亲"], ["亲情", "母亲", "男声", "央视"]],
  ["ma-ma-de-wen", 19, "妈妈的吻", "程琳 / 央视网", "https://tv.cctv.com/2023/11/18/VIDEImJIoqhsgXJSFaBFZMiN231118.shtml", ["妈妈的吻", "妈妈"], ["亲情", "妈妈", "女声", "央视"]],
  ["zhu-guang-li-de-ma-ma", 20, "烛光里的妈妈", "杭天琪 / 央视网", "https://tv.cctv.com/2025/11/29/VIDEqZtp4Ote1YEgZcbE4AwC251129.shtml", ["烛光里的妈妈", "妈妈"], ["亲情", "妈妈", "女声", "央视"]]
].map(([id, order, title, artist, mvUrl, keywords, features]) => ({ id, order, title, artist, mvUrl, keywords, features, lyrics: [] }));

let songs = [];

const state = {
  view: "home",
  query: "",
  transcript: "",
  recognitionError: "",
  recording: false,
  recordSeconds: 0,
  loading: true,
  loadError: ""
};

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
let speechAgent = null;
let activePointerId = null;

function normalizeSong(song, index) {
  return {
    id: song.id || `song-${index + 1}`,
    order: song.order || index + 1,
    title: song.title || "未命名",
    artist: song.artist || "",
    mvUrl: song.mvUrl || "",
    lyrics: song.lyrics || [],
    keywords: song.keywords || [],
    features: song.features || []
  };
}

async function loadCatalog() {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2500);
    const response = await fetch("mv-catalog.json", { cache: "no-store", signal: controller.signal });
    window.clearTimeout(timer);
    if (!response.ok) throw new Error("catalog not found");
    const catalog = await response.json();
    songs = catalog.map(normalizeSong);
  } catch (error) {
    songs = FALLBACK_CATALOG.map(normalizeSong);
    state.loadError = "";
  } finally {
    state.loading = false;
    render();
  }
}

function songById(id) {
  return songs.find((song) => song.id === id) || songs[0];
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1600);
}

function mvSearchUrl(song) {
  const keyword = `${song.title} ${song.artist} MV`;
  return `https://www.baidu.com/s?wd=${encodeURIComponent(keyword)}`;
}

function speechRecognitionApi() {
  return window.SpeechRecognition || window.webkitSpeechRecognition;
}

function isIosSafari() {
  const ua = navigator.userAgent;
  return /iphone|ipad|ipod/i.test(ua) && /safari/i.test(ua) && !/crios|fxios|edgios|micromessenger/i.test(ua);
}

function isWeChat() {
  return /micromessenger/i.test(navigator.userAgent);
}

function speechErrorMessage(errorName) {
  const messages = {
    "not-allowed": "请允许浏览器使用麦克风",
    "service-not-allowed": "当前浏览器不能使用语音识别",
    "audio-capture": "没有找到麦克风，请检查手机权限",
    "network": "语音识别网络异常，请稍后再试",
    "no-speech": "没有听清，请靠近手机再说一次",
    "aborted": "录音已停止"
  };
  return messages[errorName] || "没有听清，请再试一次";
}

function createSpeechAgent({ onResult, onError, onStateChange }) {
  const SpeechRecognition = speechRecognitionApi();
  const canUseSpeech = Boolean(SpeechRecognition) && window.isSecureContext && !isWeChat();
  let recognition = null;
  let active = false;
  let starting = false;
  let stoppedByUser = false;
  let restartCount = 0;
  let lastError = "";
  let timeoutId = 0;

  function cleanupTimer() {
    window.clearTimeout(timeoutId);
    timeoutId = 0;
  }

  function stopRecognition() {
    cleanupTimer();
    if (!recognition) return;
    try {
      recognition.stop();
    } catch (error) {
      // Some mobile engines throw if stop is called after an automatic end.
    }
  }

  function startRecognition() {
    if (!active || starting || !SpeechRecognition) return;
    starting = true;
    recognition = new SpeechRecognition();
    recognition.lang = "zh-CN";
    recognition.continuous = !isIosSafari();
    recognition.interimResults = true;

    recognition.onstart = () => {
      starting = false;
      onStateChange("listening");
      cleanupTimer();
      timeoutId = window.setTimeout(() => {
        onError("说话时间有点长，先松手试试");
        stop();
      }, 15000);
    };

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";
      for (let index = 0; index < event.results.length; index += 1) {
        const text = event.results[index][0].transcript;
        if (event.results[index].isFinal) finalText += text;
        else interimText += text;
      }
      onResult((finalText || interimText).trim());
    };

    recognition.onerror = (event) => {
      lastError = event.error || "unknown";
      starting = false;
      const fatalErrors = ["not-allowed", "service-not-allowed", "audio-capture"];
      if (fatalErrors.includes(lastError)) {
        active = false;
        stoppedByUser = true;
      }
      onError(speechErrorMessage(lastError));
    };

    recognition.onend = () => {
      cleanupTimer();
      starting = false;
      const canRestart = active && !stoppedByUser && restartCount < 3 && !["not-allowed", "service-not-allowed", "audio-capture"].includes(lastError);
      if (canRestart) {
        restartCount += 1;
        window.setTimeout(startRecognition, 180);
      } else if (active) {
        active = false;
        onStateChange("ended");
      }
    };

    try {
      recognition.start();
    } catch (error) {
      starting = false;
      onError("麦克风没有打开，请允许浏览器使用麦克风");
    }
  }

  function start() {
    if (active) return;
    if (isWeChat()) {
      onError("微信内可能无法语音识别，请在浏览器中打开");
      return;
    }
    if (!window.isSecureContext) {
      onError("请发布到 HTTPS 后再试语音识别");
      return;
    }
    if (!canUseSpeech) {
      onError("当前浏览器不支持语音识别");
      return;
    }
    active = true;
    stoppedByUser = false;
    restartCount = 0;
    lastError = "";
    startRecognition();
  }

  function stop() {
    stoppedByUser = true;
    active = false;
    stopRecognition();
    onStateChange("stopped");
  }

  return {
    start,
    stop,
    isActive: () => active
  };
}

function updateAgentText(text) {
  state.transcript = text;
  state.query = text;
  const transcript = document.querySelector("#agentTranscript");
  const queryHeader = document.querySelector("#queryHeader");
  if (transcript) transcript.textContent = text || "正在听...";
  if (queryHeader) queryHeader.textContent = text ? `听到：${text}` : "";
}

function speechUnavailableReason() {
  if (isWeChat()) return "微信内可能无法语音识别，请在浏览器中打开";
  if (!window.isSecureContext) return "请发布到 HTTPS 后再试语音识别";
  if (!speechRecognitionApi()) return "当前浏览器不支持语音识别";
  return "";
}

function ensureSpeechAgent() {
  if (speechAgent) return speechAgent;
  speechAgent = createSpeechAgent({
    onResult: updateAgentText,
    onError: (message) => {
      state.recognitionError = message;
      const hint = document.querySelector("#recordHint");
      const transcript = document.querySelector("#agentTranscript");
      if (hint) hint.textContent = message;
      if (transcript && !state.transcript) transcript.textContent = message;
    },
    onStateChange: (status) => {
      const hint = document.querySelector("#recordHint");
      if (hint && status === "listening") hint.textContent = "正在听，说歌名或一句歌词";
    }
  });
  return speechAgent;
}

function startRecording() {
  if (state.recording) return;
  state.recording = true;
  state.recordSeconds = 0;
  state.query = "";
  state.transcript = "";
  state.recognitionError = "";
  render();
  ensureSpeechAgent().start();
  window.clearInterval(startRecording.timer);
  startRecording.timer = window.setInterval(() => {
    state.recordSeconds += 1;
    const counter = document.querySelector("#recordCounter");
    const hint = document.querySelector("#recordHint");
    if (counter) counter.textContent = `${state.recordSeconds} 秒`;
    if (hint && state.recordSeconds >= 8) hint.textContent = "可以松手了，正在帮您找";
    if (state.recordSeconds >= 15) stopRecording();
  }, 1000);
}

function stopRecording() {
  if (!state.recording) return;
  window.clearInterval(startRecording.timer);
  ensureSpeechAgent().stop();
  state.recording = false;
  if (!state.query.trim()) {
    state.transcript = "";
  }
  showToast(state.query ? "已听到，正在找歌" : "没有听清，请再试一次");
  render();
}

function openSong(id) {
  const song = songById(id);
  if (!song) return;
  const url = song.mvUrl || mvSearchUrl(song);
  showToast(`正在打开《${song.title}》`);
  window.location.assign(url);
}

function renderSongRow(song) {
  return `
    <button class="mv-row" type="button" data-open="${song.id}" aria-label="打开 ${song.title} MV">
      <span class="mv-number">${song.order}</span>
      <span class="mv-info">
        <h3>${song.title}</h3>
        <p class="meta">${song.artist}</p>
        <p class="link-label">点开看 MV</p>
      </span>
    </button>
  `;
}

function renderSongList(list) {
  if (state.loading) {
    return `<p class="help-text">正在加载老歌 MV 目录...</p>`;
  }
  if (state.loadError) {
    return `<p class="help-text">${state.loadError}</p>`;
  }
  if (!list.length) {
    return `<p class="help-text">暂时没有找到相近的 MV。</p>`;
  }
  return list.map(renderSongRow).join("");
}

function renderHome() {
  app.innerHTML = `
    <section class="home">
      <div class="brand">
        <span class="brand-mark">声</span>
        <div>
          <h1>时光回声</h1>
          <p class="subtitle">打开就能看，想不起就哼一句。</p>
        </div>
      </div>

      <button class="search-entry" type="button" data-action="search-page">
        <span>
          <strong>想不起歌名？</strong>
          <span>点这里，说歌名或一句歌词。</span>
        </span>
        <span class="big-action">找歌</span>
      </button>

      <section class="section">
        <div class="section-title-line">
          <h2>老歌 MV 入口</h2>
          <span>${songs.length ? `${songs.length} 首` : ""}</span>
        </div>
        <p class="help-text">点击歌名，会跳到可观看页面。</p>
        <div class="mv-list">
          ${renderSongList(songs)}
        </div>
      </section>
    </section>
  `;
}

function matchSongs(query) {
  const q = query.trim();
  if (!q) return songs;
  const words = q.split(/\s+/).filter(Boolean);
  return songs
    .map((song) => {
      const text = `${song.title} ${song.artist} ${song.lyrics.join(" ")} ${song.keywords.join(" ")} ${song.features.join(" ")}`;
      let score = 0;
      if (song.title === q) score += 100;
      if (song.title.includes(q)) score += 60;
      if (song.artist.includes(q)) score += 35;
      q.split("").forEach((char) => {
        if (char.trim() && text.includes(char)) score += 1;
      });
      words.forEach((word) => {
        if (song.title.includes(word)) score += 35;
        if (song.artist.includes(word)) score += 18;
        if (song.keywords.some((keyword) => keyword.includes(word) || word.includes(keyword))) score += 28;
        if (song.features.some((feature) => feature.includes(word) || word.includes(feature))) score += 22;
        if (word && text.includes(word)) score += 6;
      });
      return { ...song, score };
    })
    .filter((song) => song.score > 0)
    .sort((a, b) => b.score - a.score);
}

function renderSearch() {
  const results = matchSongs(state.query);
  const hasQuery = Boolean(state.query.trim());
  const unavailable = speechUnavailableReason();
  app.innerHTML = `
    <section class="search-page">
      <button class="back" type="button" data-action="home">返回</button>
      <div>
        <h2>想不起歌名？</h2>
        <p class="help-text">按住大按钮，说歌名或一句歌词。</p>
      </div>
      <button class="record-button ${state.recording ? "recording" : ""} ${unavailable ? "disabled" : ""}" type="button" data-action="record">
        <strong>${state.recording ? "松手开始找" : "按住说歌"}</strong>
        <span id="recordCounter">${state.recording ? `${state.recordSeconds} 秒` : "建议 8 秒以上"}</span>
      </button>
      <p class="record-hint" id="recordHint">${state.recording ? "继续说，记得哪句说哪句" : unavailable || "按住上面的大按钮，说歌名或歌词。"}</p>
      <div class="agent-heard">
        <strong>听到</strong>
        <span id="agentTranscript">${state.transcript || state.recognitionError || "还没有开始听"}</span>
      </div>
      <section class="section">
        <div class="section-title-line">
          <h2>找到的 MV</h2>
          <span id="queryHeader">${hasQuery ? `听到：${state.query}` : ""}</span>
        </div>
        <div class="mv-list">
          ${hasQuery ? renderSongList(results) : `<p class="help-text">按住说歌名或歌词以后，这里会显示找到的歌曲。</p>`}
        </div>
      </section>
    </section>
  `;
}

function render() {
  if (state.view === "search") renderSearch();
  else renderHome();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

app.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  if (target.dataset.open) {
    openSong(target.dataset.open);
    return;
  }

  const action = target.dataset.action;
  if (action === "home") {
    state.view = "home";
    render();
  }
  if (action === "search-page") {
    state.view = "search";
    render();
  }
  if (action === "record") return;
});

function shouldRecord(event) {
  return Boolean(event.target.closest("[data-action='record']"));
}

app.addEventListener("pointerdown", (event) => {
  const button = event.target.closest("[data-action='record']");
  if (!button) return;
  event.preventDefault();
  activePointerId = event.pointerId;
  if (button.setPointerCapture) {
    try {
      button.setPointerCapture(event.pointerId);
    } catch (error) {
      // Pointer capture may be unavailable in older WebViews.
    }
  }
  startRecording();
});

app.addEventListener("pointerup", (event) => {
  if (activePointerId !== event.pointerId) return;
  activePointerId = null;
  stopRecording();
});

app.addEventListener("pointercancel", () => {
  window.setTimeout(() => {
    if (activePointerId !== null) {
      activePointerId = null;
      stopRecording();
    }
  }, 120);
});

app.addEventListener("lostpointercapture", () => {
  if (state.recording) stopRecording();
  activePointerId = null;
});

render();
loadCatalog();

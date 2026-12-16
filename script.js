
// ==========================
// WordBloom V11.0
// ==========================

const $ = id => document.getElementById(id);

function refreshIcons() {
  if (window.lucide) {
    lucide.createIcons();
  }
}


// ==========================
// 20个英文单词数据库
// ==========================

const words = [

  {
    word: "Achieve",
    phonetic: "/əˈtʃiːv/",
    type: "verb · 动词",
    chinese: "实现；达成",

    example: "You can achieve your goals.",
    translation: "你可以实现自己的目标。"
  },

  {
    word: "Confidence",
    phonetic: "/ˈkɒnfɪdəns/",
    type: "noun · 名词",
    chinese: "自信",

    example: "She speaks with confidence.",
    translation: "她充满自信地说话。"
  },

  {
    word: "Improve",
    phonetic: "/ɪmˈpruːv/",
    type: "verb · 动词",
    chinese: "改善；提高",

    example: "I want to improve my English.",
    translation: "我想提高我的英语水平。"
  },

  {
    word: "Perseverance",
    phonetic: "/ˌpɜːsɪˈvɪərəns/",
    type: "noun · 名词",
    chinese: "坚持不懈",

    example: "Perseverance helps us succeed.",
    translation: "坚持不懈帮助我们取得成功。"
  },

  {
    word: "Opportunity",
    phonetic: "/ˌɒpəˈtjuːnəti/",
    type: "noun · 名词",
    chinese: "机会",

    example: "This is a great opportunity.",
    translation: "这是一个很好的机会。"
  },

  {
    word: "Knowledge",
    phonetic: "/ˈnɒlɪdʒ/",
    type: "noun · 名词",
    chinese: "知识",

    example: "Reading increases our knowledge.",
    translation: "阅读增加我们的知识。"
  },

  {
    word: "Challenge",
    phonetic: "/ˈtʃælɪndʒ/",
    type: "noun · 名词",
    chinese: "挑战",

    example: "Learning English is a challenge.",
    translation: "学习英语是一项挑战。"
  },

  {
    word: "Responsible",
    phonetic: "/rɪˈspɒnsəbl/",
    type: "adjective · 形容词",
    chinese: "负责任的",

    example: "We should be responsible students.",
    translation: "我们应该成为负责任的学生。"
  },

  {
    word: "Creative",
    phonetic: "/kriˈeɪtɪv/",
    type: "adjective · 形容词",
    chinese: "有创意的",

    example: "She has many creative ideas.",
    translation: "她有许多有创意的想法。"
  },

  {
    word: "Environment",
    phonetic: "/ɪnˈvaɪrənmənt/",
    type: "noun · 名词",
    chinese: "环境",

    example: "We must protect the environment.",
    translation: "我们必须保护环境。"
  },

  {
    word: "Effort",
    phonetic: "/ˈefət/",
    type: "noun · 名词",
    chinese: "努力",

    example: "Success requires effort.",
    translation: "成功需要努力。"
  },

  {
    word: "Benefit",
    phonetic: "/ˈbenɪfɪt/",
    type: "noun · 名词",
    chinese: "好处；益处",

    example: "Reading has many benefits.",
    translation: "阅读有许多好处。"
  },

  {
    word: "Encourage",
    phonetic: "/ɪnˈkʌrɪdʒ/",
    type: "verb · 动词",
    chinese: "鼓励",

    example: "Teachers encourage students to learn.",
    translation: "老师鼓励学生学习。"
  },

  {
    word: "Develop",
    phonetic: "/dɪˈveləp/",
    type: "verb · 动词",
    chinese: "发展；培养",

    example: "We should develop good habits.",
    translation: "我们应该培养良好的习惯。"
  },

  {
    word: "Important",
    phonetic: "/ɪmˈpɔːtənt/",
    type: "adjective · 形容词",
    chinese: "重要的",

    example: "Education is important.",
    translation: "教育是重要的。"
  },

  {
    word: "Communicate",
    phonetic: "/kəˈmjuːnɪkeɪt/",
    type: "verb · 动词",
    chinese: "沟通；交流",

    example: "We communicate with our friends.",
    translation: "我们与朋友交流。"
  },

  {
    word: "Experience",
    phonetic: "/ɪkˈspɪəriəns/",
    type: "noun · 名词",
    chinese: "经验；经历",

    example: "It was a wonderful experience.",
    translation: "那是一次美好的经历。"
  },

  {
    word: "Success",
    phonetic: "/səkˈses/",
    type: "noun · 名词",
    chinese: "成功",

    example: "Good habits lead to success.",
    translation: "良好的习惯带来成功。"
  },

  {
    word: "Patient",
    phonetic: "/ˈpeɪʃnt/",
    type: "adjective · 形容词",
    chinese: "有耐心的",

    example: "Be patient when learning.",
    translation: "学习时要有耐心。"
  },

  {
    word: "Independent",
    phonetic: "/ˌɪndɪˈpendənt/",
    type: "adjective · 形容词",
    chinese: "独立的",

    example: "We should learn to be independent.",
    translation: "我们应该学会独立。"
  }

];


// ==========================
// 基础变量
// ==========================

let currentIndex = 0;
let currentPosition = 0;
let currentPage = "home";

let meaningVisible = false;
let randomMode = false;
let reviewMode = false;

let studyOrder = [];
let records = Object.create(null);
let reviewWords = [];

let latestQuizScore = null;
let quizAttempts = 0;

let toastTimer;
let activeSpeech = null;

const STORAGE_KEY = "wordbloom-v11";
const baseCount = words.length;
let history = {};
let srs = Object.create(null);
let smartQueue = [];
const intervals = [0,1,3,7,14,30];
let editingWord = null;

const defaultVoiceSettings = {
  lang: "en-GB",
  rate: 0.90,
  pitch: 1.0
};

let voiceSettings = {
  ...defaultVoiceSettings
};


// ==========================
// 日期与本地储存
// ==========================

function getToday() {

  const now = new Date();

  return now.getFullYear() + "-" +
    (now.getMonth() + 1) + "-" +
    now.getDate();

}

let recordDate = getToday();


function loadRecords() {

  try {

    // 优先读取V11.0记录，再兼容V10.0
    // 同一储存环境下尝试读取V5.0

    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      localStorage.getItem("wordbloom-v10") ||
      localStorage.getItem("wordbloom-v9") ||
      localStorage.getItem("wordbloom-v8") ||
      localStorage.getItem("wordbloom-v7") ||
      localStorage.getItem("wordbloom-v6") ||
       localStorage.getItem("wordbloom-v5");

    const saved = JSON.parse(raw);

    if (!saved) return;
    appearance = validateAppearance(saved.appearance);
    if (saved.srs && typeof saved.srs === "object") srs = Object.assign(Object.create(null), saved.srs);
    if (saved.history && typeof saved.history === "object") history = saved.history;
    if (Array.isArray(saved.customWords)) {
      saved.customWords.forEach(item => {
        if (item && ["word","phonetic","type","chinese","example","translation"].every(k => typeof item[k] === "string") && item.word.trim() && item.chinese.trim() && !words.some(w => w.word.toLowerCase() === item.word.toLowerCase())) words.push(Object.fromEntries(Object.entries(item).filter(([key]) => key !== "malay")));
      });
    }
    if (saved.date && saved.records && !(saved.date in history)) history[saved.date] = Object.keys(saved.records).length;

    if (saved.date === recordDate) {

      words.forEach(item => {

        const value =
          saved.records?.[item.word];

        if (typeof value === "boolean") {
          records[item.word] = value;
        }

      });

    }

    if (Array.isArray(saved.reviewWords)) {

      reviewWords = [
        ...new Set(saved.reviewWords)
      ].filter(name =>
        words.some(item => item.word === name)
      );

    }

    latestQuizScore =
      saved.latestQuizScore ?? null;

    quizAttempts =
      Number(saved.quizAttempts) || 0;

    if (saved.voiceSettings) {

      const v = saved.voiceSettings;

      voiceSettings.lang =
        ["en-GB", "en-US", "en-AU"]
          .includes(v.lang)
          ? v.lang : "en-GB";

      voiceSettings.rate =
        Number.isFinite(v.rate)
          ? Math.min(1.3, Math.max(0.5, v.rate))
          : 0.90;

      voiceSettings.pitch =
        Number.isFinite(v.pitch)
          ? Math.min(1.5, Math.max(0.5, v.pitch))
          : 1.0;

    }

  } catch (error) {

    showToast("暂时无法读取学习记录");

  }

}


function saveRecords() {

  try {

    history[recordDate] = Object.keys(records).length;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({

        date: recordDate,
        history,
        srs,
        customWords: words.slice(baseCount),
        records,
        reviewWords,
        latestQuizScore,
        quizAttempts,
        voiceSettings, appearance

      })
    );

    return true;

  } catch (error) {

    showToast("浏览器无法保存学习记录");

    return false;

  }

}


function checkDate() {

  if (recordDate !== getToday()) {

    history[recordDate] = Object.keys(records).length;
    recordDate = getToday();

    records = Object.create(null);

    saveRecords();

  }

}


// ==========================
// 页面切换
// ==========================

function openPage(page) {

  checkDate();

  stopSpeech();

  if (currentPage === "quiz" &&
      page !== "quiz" &&
      page !== "result" &&
      quizActive) {

    quizActive = false;

    showToast("本次测试已结束，已答错的单词仍会保留");

  }

  currentPage = page;
  if (page === "smart") { smartQueue = []; $("smartSession").hidden = true; }

  document.querySelectorAll(".page")
    .forEach(item => {
      item.hidden = true;
    });

  $(page).hidden = false;

  document.querySelectorAll(".nav-button")
    .forEach(button => {
      button.classList.remove("active");
    });

  const learningPages = [
    "study",
    "quiz",
    "result",
    "review",
    "vocabulary"
  ];

  const navPage =
    learningPages.includes(page)
      ? "study"
      : page;

  $("nav-" + navPage)
    ?.classList.add("active");

  if (page === "review") {

    reviewMode = false;

    renderReviewList();

  }

  if (page === "vocabulary") {

    renderVocabulary();

  }

  if (page === "settings") {

    renderSettings();

  }

  updateProgress();

  refreshIcons();

  window.scrollTo(0, 0);

}


// ==========================
// 随机排列
// ==========================

function shuffleArray(array) {

  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {

    const j =
      Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] =
      [result[j], result[i]];

  }

  return result;

}


// ==========================
// 单词记忆
// ==========================

function startStudy(shuffle = false) {

  reviewMode = false;

  randomMode = shuffle;

  studyOrder = words.map(
    (_, index) => index
  );

  if (randomMode) {

    studyOrder = shuffleArray(studyOrder);

  }

  currentPosition = 0;

  $("randomSwitch").checked = randomMode;

  $("studyTitle").textContent =
    randomMode
      ? "随机学习 · Shuffle"
      : "单词记忆 · Flashcards";

  $("exitReviewButton").hidden = true;

  displayWord();

  openPage("study");

}


function displayWord() {

  if (!studyOrder.length) return;

  currentIndex = studyOrder[currentPosition];

  const item = words[currentIndex];

  $("word").textContent = item.word;

  $("phonetic").textContent = item.phonetic;

  $("wordType").textContent = item.type;

  $("chinese").textContent = item.chinese;



  $("example").textContent = item.example;

  $("exampleChinese").textContent =
    item.translation;

  $("wordNumber").textContent =
    (currentPosition + 1) +
    " / " + studyOrder.length;

  $("studyProgress").style.width =
    ((currentPosition + 1) /
      studyOrder.length * 100) + "%";

  resetCard();

}


// ==========================
// 3D翻卡
// ==========================

function showMeaning() {

  meaningVisible = !meaningVisible;

  $("flipCard").classList.toggle(
    "flipped",
    meaningVisible
  );

  $("meaningButton").textContent =
    meaningVisible
      ? "隐藏意思"
      : "查看意思";

  document.querySelector(".card-front").inert =
    meaningVisible;

  document.querySelector(".card-back").inert =
    !meaningVisible;

}


function resetCard() {

  meaningVisible = false;

  $("flipCard").classList.remove("flipped");

  $("meaningButton").textContent = "查看意思";

  document.querySelector(".card-front").inert =
    false;

  document.querySelector(".card-back").inert =
    true;

}


function nextWord() {

  if (!studyOrder.length) return;

  stopSpeech();

  currentPosition =
    (currentPosition + 1) %
    studyOrder.length;

  displayWord();

}


function previousWord() {

  if (!studyOrder.length) return;

  stopSpeech();

  currentPosition =
    (currentPosition - 1 +
      studyOrder.length) %
    studyOrder.length;

  displayWord();

}


function toggleRandom() {

  stopSpeech();

  randomMode = $("randomSwitch").checked;

  const currentWordIndex = currentIndex;

  let available = words.map(
    (_, index) => index
  );

  if (reviewMode) {

    available = available.filter(index =>
      reviewWords.includes(words[index].word)
    );

  }

  studyOrder = randomMode
    ? shuffleArray(available)
    : available;

  currentPosition = Math.max(
    0,
    studyOrder.indexOf(currentWordIndex)
  );

  $("studyTitle").textContent =
    reviewMode
      ? "错题复习 · Review"
      : randomMode
        ? "随机学习 · Shuffle"
        : "单词记忆 · Flashcards";

  displayWord();

  showToast(
    randomMode
      ? "已开启随机学习"
      : "已关闭随机学习"
  );

}


// ==========================
// 英文发音系统
// ==========================

function stopSpeech() {

  if ("speechSynthesis" in window) {

    window.speechSynthesis.cancel();

  }

  activeSpeech = null;

}


function speakText(text) {

  if (!("speechSynthesis" in window)) {

    showToast("当前浏览器不支持语音朗读");

    return;

  }

  stopSpeech();

  const synth = window.speechSynthesis;

  const speech =
    new SpeechSynthesisUtterance(text);

  speech.lang = voiceSettings.lang;

  speech.rate = voiceSettings.rate;

  speech.pitch = voiceSettings.pitch;

  speech.volume = 1.0;

  const matchingVoices =
    synth.getVoices().filter(voice =>

      voice.lang
        .replace(/_/g, "-")
        .toLowerCase() ===
      voiceSettings.lang.toLowerCase()

    );

  const preferredVoice =

    matchingVoices.find(voice =>
      /natural|neural|premium|enhanced/i
        .test(voice.name)
    ) ||

    matchingVoices.find(voice =>
      /google/i.test(voice.name)
    ) ||

    matchingVoices.find(voice =>
      /microsoft|daniel|serena/i
        .test(voice.name)
    ) ||

    matchingVoices[0];

  if (preferredVoice) {

    speech.voice = preferredVoice;

  }

  speech.onerror = event => {

    if (
      event.error !== "canceled" &&
      event.error !== "interrupted"
    ) {

      showToast("暂时无法朗读，请检查设备语音设置");

    }

    if (activeSpeech === speech) {

      activeSpeech = null;

    }

  };

  speech.onend = () => {

    if (activeSpeech === speech) {

      activeSpeech = null;

    }

  };

  activeSpeech = speech;

  synth.speak(speech);

}


function speakWord() {

  speakText(words[currentIndex].word);

}


// ==========================
// 发音设置
// ==========================

function renderSettings() {

  $("accent").value = voiceSettings.lang;

  $("voiceRate").value = voiceSettings.rate;

  $("voicePitch").value = voiceSettings.pitch;

  $("rateValue").textContent =
    voiceSettings.rate.toFixed(2) + "x";

  $("pitchValue").textContent =
    voiceSettings.pitch.toFixed(1);

}


function saveSettings() {

  voiceSettings.lang = $("accent").value;

  voiceSettings.rate =
    Number($("voiceRate").value);

  voiceSettings.pitch =
    Number($("voicePitch").value);

  renderSettings();

  saveRecords();

}


function resetSettings() {

  voiceSettings = {
    ...defaultVoiceSettings
  };

  renderSettings();

  if (saveRecords()) {

    showToast("已恢复默认英式发音");

  }

}


// ==========================
// 学习状态与错题
// ==========================

function addReviewWord(word) {

  if (!reviewWords.includes(word)) {

    reviewWords.push(word);

  }

}


function removeReviewWord(word) {

  reviewWords = reviewWords.filter(
    name => name !== word
  );

}


function markWord(isKnown) {

  checkDate();

  stopSpeech();

  const name = words[currentIndex].word;

  records[name] = isKnown;

  if (isKnown) {

    removeReviewWord(name);

  } else {

    addReviewWord(name);

  }

  const saved = saveRecords();

  updateProgress();

  if (reviewMode && isKnown) {

    studyOrder.splice(currentPosition, 1);

    if (!studyOrder.length) {

      openPage("review");

      if (saved) {

        showToast("本轮错题复习完成！");

      }

      return;

    }

    currentPosition %= studyOrder.length;

    displayWord();

    if (saved) {

      showToast("已掌握，移出错题本");

    }

    return;

  }

  if (saved) {

    showToast(
      isKnown
        ? "已记录：认识"
        : "已加入错题本"
    );

  }

  nextWord();

}


// ==========================
// 错题复习页面
// ==========================

function renderReviewList() {

  const list = $("reviewList");

  list.innerHTML = "";

  $("reviewCount").textContent =
    reviewWords.length + " 个单词";

  $("reviewTotal").textContent =
    reviewWords.length;

  $("startReviewButton").disabled =
    reviewWords.length === 0;

  if (!reviewWords.length) {

    list.innerHTML = `
      <div class="white-card center">
        <i data-lucide="clipboard-check"></i>
        <h3>暂时没有错题</h3>
        <p>不认识或答错的单词会自动加入这里。</p>
      </div>
    `;

    refreshIcons();

    return;

  }

  reviewWords.forEach(name => {

    const item = words.find(
      word => word.word === name
    );

    if (!item) return;

    const row = document.createElement("div");

    row.className = "word-list-item";

    const info = document.createElement("div");

    const title = document.createElement("h4");

    title.textContent = item.word;

    const meaning = document.createElement("p");

    meaning.textContent = item.chinese;

    info.append(title, meaning);

    const button = document.createElement("button");

    button.className = "list-button";

    button.textContent = "复习 →";

    button.onclick = () => startReview(name);

    row.append(info, button);

    list.appendChild(row);

  });

  refreshIcons();

}


function startReview(selectedWord = null) {

  if (!reviewWords.length) {

    showToast("暂时没有需要复习的单词");

    return;

  }

  reviewMode = true;

  randomMode = false;

  studyOrder = words
    .map((_, index) => index)
    .filter(index =>
      reviewWords.includes(words[index].word)
    );

  currentPosition = 0;

  if (selectedWord) {

    const position = studyOrder.findIndex(
      index => words[index].word === selectedWord
    );

    if (position >= 0) {

      currentPosition = position;

    }

  }

  $("randomSwitch").checked = false;

  $("studyTitle").textContent =
    "错题复习 · Review";

  $("exitReviewButton").hidden = false;

  displayWord();

  openPage("study");

}


// ==========================
// 我的单词本
// ==========================

function renderVocabulary() {

  const list = $("vocabularyList");

  const keyword =
    $("searchWord").value
      .trim()
      .toLowerCase();

  list.innerHTML = "";

  const filtered = words.filter(item =>

    [
      item.word,
      item.chinese
    ].some(value =>
      value.toLowerCase().includes(keyword)
    )

  );

  if (!filtered.length) {

    list.innerHTML = `
      <div class="white-card center">
        没有找到相关单词
      </div>
    `;

    return;

  }

  filtered.forEach(item => {

    const row = document.createElement("div");

    row.className = "word-list-item";

    const info = document.createElement("div");

    const title = document.createElement("h4");

    title.textContent = item.word;

    const phonetic = document.createElement("p");

    phonetic.textContent = item.phonetic;

    const meaning = document.createElement("p");

    meaning.textContent =
      item.chinese;

    info.append(title, phonetic, meaning);

    const button = document.createElement("button");

    button.className = "list-button";

    button.innerHTML =
      '<i data-lucide="volume-2"></i>';

    button.setAttribute(
      "aria-label",
      "朗读 " + item.word
    );

    button.onclick = () =>
      speakText(item.word);

    const actions = document.createElement("div");
    actions.className = "custom-actions";
    actions.append(button);
    if (words.indexOf(item) >= baseCount) {
      for (const [label, handler] of [["编辑", () => editCustom(item.word)], ["删除", () => deleteCustom(item.word)]]) {
        const b = document.createElement("button"); b.className = "list-button"; b.textContent = label; b.onclick = handler; actions.append(b);
      }
    }
    row.append(info, actions);

    list.appendChild(row);

  });

  refreshIcons();

}


// ==========================
// V11.0 单词测试系统
// ==========================

const QUIZ_LENGTH = 10;

let quizQuestions = [];

let quizIndex = 0;

let quizScore = 0;

let quizAnswered = false;

let quizActive = false;

let quizResults = [];


// 开始测试

function startQuiz() {

  quizQuestions = shuffleArray(words)
    .slice(0, QUIZ_LENGTH);

  quizIndex = 0;

  quizScore = 0;

  quizAnswered = false;

  quizActive = true;

  quizResults = [];

  openPage("quiz");

  displayQuestion();

}


// 显示测试题目

function displayQuestion() {

  quizAnswered = false;

  const item = quizQuestions[quizIndex];

  $("quizWord").textContent = item.word;

  $("quizPhonetic").textContent =
    item.phonetic;

  $("quizNumber").textContent =
    (quizIndex + 1) +
    " / " + quizQuestions.length;

  $("quizProgress").style.width =
    ((quizIndex + 1) /
      quizQuestions.length * 100) + "%";

  $("quizFeedback").hidden = true;

  $("nextQuizButton").disabled = true;

  $("nextQuizButton").textContent =
    quizIndex === quizQuestions.length - 1
      ? "查看测试成绩"
      : "下一题";


  // 随机抽取3个错误答案

  const wrongOptions = shuffleArray(

    words.filter(word =>
      word.word !== item.word &&
      word.chinese !== item.chinese
    )

  ).slice(0, 3);


  // 正确答案与错误答案混合排列

  const options = shuffleArray([
    item,
    ...wrongOptions
  ]);

  const list = $("quizOptions");

  list.innerHTML = "";

  options.forEach((option, index) => {

    const button = document.createElement("button");

    button.className = "quiz-option";

    button.dataset.answer = option.word;

    const letter = document.createElement("span");

    letter.className = "option-letter";

    letter.textContent = ["A", "B", "C", "D"][index];

    const text = document.createElement("span");

    text.className = "option-text";

    text.textContent = option.chinese;

    button.append(letter, text);

    button.onclick = () => {

      checkAnswer(option.word);

    };

    list.appendChild(button);

  });

}


// 检查答案

function checkAnswer(selectedWord) {

  if (quizAnswered || !quizActive) return;

  quizAnswered = true;

  checkDate();

  const correctWord = quizQuestions[quizIndex];

  const selected = words.find(
    item => item.word === selectedWord
  );

  const isCorrect =
    selectedWord === correctWord.word;

  if (isCorrect) {

    quizScore++;

  } else {

    // 答错自动加入错题本

    addReviewWord(correctWord.word);

  }


  // 更新今日学习记录

  records[correctWord.word] = isCorrect;


  // 保存本题答题结果

  quizResults.push({

    word: correctWord.word,

    selected: selected.chinese,

    correct: correctWord.chinese,

    isCorrect

  });


  // 正确绿色、错误红色

  document.querySelectorAll(".quiz-option")
    .forEach(button => {

      button.disabled = true;

      if (
        button.dataset.answer ===
        correctWord.word
      ) {

        button.classList.add("correct");

        const icon =
          document.createElement("i");

        icon.setAttribute(
          "data-lucide",
          "check-circle"
        );

        button.appendChild(icon);

      } else if (
        button.dataset.answer === selectedWord
      ) {

        button.classList.add("wrong");

        const icon =
          document.createElement("i");

        icon.setAttribute(
          "data-lucide",
          "x-circle"
        );

        button.appendChild(icon);

      }

    });


  // 显示答案提示

  const feedback = $("quizFeedback");

  feedback.hidden = false;

  feedback.className =
    isCorrect
      ? "feedback-correct"
      : "feedback-wrong";

  feedback.textContent =
    isCorrect
      ? "回答正确！继续加油。"
      : "正确答案：" +
        correctWord.chinese +
        "。此单词已加入错题本。";

  $("nextQuizButton").disabled = false;

  saveRecords();

  updateProgress();

  refreshIcons();

}


// 下一题

function nextQuestion() {

  if (!quizAnswered || !quizActive) return;

  stopSpeech();

  if (quizIndex < quizQuestions.length - 1) {

    quizIndex++;

    displayQuestion();

  } else {

    finishQuiz();

  }

}


// 朗读测试单词

function speakQuizWord() {

  if (!quizQuestions[quizIndex]) return;

  speakText(
    quizQuestions[quizIndex].word
  );

}


// 退出测试

function exitQuiz() {

  if (quizActive) {

    const confirmed = confirm(
      "确定退出测试吗？本次未完成的测试不会计入成绩。"
    );

    if (!confirmed) return;

  }

  openPage("home");

}


// ==========================
// 自动评分与测试结果
// ==========================

function finishQuiz() {

  if (!quizActive) return;

  quizActive = false;

  const total = quizQuestions.length;

  const percentage = Math.round(
    quizScore / total * 100
  );

  latestQuizScore = percentage;

  quizAttempts++;

  $("finalScore").textContent = percentage;

  $("correctTotal").textContent = quizScore;

  $("wrongTotal").textContent =
    total - quizScore;

  $("accuracy").textContent =
    "正确率：" + percentage + "%";

  $("scoreRing").style.background =
    `conic-gradient(
      var(--blue) 0% ${percentage}%,
      var(--light-blue) ${percentage}% 100%
    )`;


  // 根据成绩显示不同鼓励语

  let message;

  if (percentage === 100) {

    message = "全部答对，太棒了！";

  } else if (percentage >= 80) {

    message = "表现不错，继续保持！";

  } else if (percentage >= 60) {

    message = "做得不错，再复习一下吧！";

  } else {

    message = "继续练习，每一次都是进步。";

  }

  $("resultMessage").textContent = message;

  renderQuizResults();

  saveRecords();

  openPage("result");

}


// ==========================
// 答案解析
// ==========================

function renderQuizResults() {

  const list = $("quizResultList");

  list.innerHTML = "";

  quizResults.forEach((result, index) => {

    const row = document.createElement("div");

    row.className =
      result.isCorrect
        ? "answer-item"
        : "answer-item incorrect";

    const title = document.createElement("h4");

    title.textContent =
      (index + 1) + ". " +
      result.word +
      (result.isCorrect ? " ✓" : " ✕");

    title.className =
      result.isCorrect
        ? "green-text"
        : "red-text";

    const selected = document.createElement("p");

    selected.textContent =
      "你的答案：" + result.selected;

    const correct = document.createElement("p");

    correct.textContent =
      "正确答案：" + result.correct;

    row.append(title, selected, correct);

    list.appendChild(row);

  });

}


// ==========================
// 更新学习进度
// ==========================

function updateProgress() {

  renderWeek();
  renderSmart();
  const values = Object.values(records);

  const learned = values.length;

  const known = values.filter(
    value => value === true
  ).length;

  const unknown = values.filter(
    value => value === false
  ).length;

  $("dailyCount").textContent =
    learned + " / 20";

  $("dailyProgress").style.width =
    Math.min(
      learned / 20 * 100,
      100
    ) + "%";

  $("goalMessage").textContent =
    learned >= 20
      ? "今日学习目标已完成！"
      : "今天还剩 " +
        (20 - learned) +
        " 个单词，加油！";

  $("knownCount").textContent =
    "认识：" + known;

  $("unknownCount").textContent =
    "不认识：" + unknown;

  $("totalLearned").textContent = learned;

  $("totalKnown").textContent = known;

  $("totalUnknown").textContent = unknown;

  $("totalReview").textContent =
    reviewWords.length;

  $("reviewBadge").textContent =
    "Review · " +
    reviewWords.length +
    " 个待复习";

  $("reviewCount").textContent =
    reviewWords.length + " 个单词";

  $("reviewTotal").textContent =
    reviewWords.length;

  $("latestScore").textContent =
    latestQuizScore === null
      ? "--"
      : latestQuizScore + " 分";

  $("quizAttempts").textContent =
    "已完成测试：" + quizAttempts + " 次";

}


// ==========================
// Toast提示
// ==========================

function showToast(message) {

  const toast = $("toast");

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2500);

}


// ==========================
// 日期自动检查
// ==========================

document.addEventListener(
  "visibilitychange",
  () => {

    if (!document.hidden) {

      checkDate();

      updateProgress();

    }

  }
);


// ==========================
// 启动 WordBloom V11.0
// ==========================


// V7 自定义单词管理
const customFields = {word:"customWord",phonetic:"customPhonetic",type:"customType",chinese:"customChinese",example:"customExample",translation:"customTranslation"};
function editCustom(name = null) {
  editingWord = name;
  const item = words.find(w => w.word === name);
  $("customTitle").textContent = name ? "编辑单词" : "添加单词";
  for (const [key,id] of Object.entries(customFields)) $(id).value = item?.[key] || "";
  $("customForm").hidden = false;
  $("customWord").focus();
}
function saveCustom(event) {
  event.preventDefault(); checkDate();
  const item = Object.fromEntries(Object.entries(customFields).map(([key,id]) => [key,$(id).value.trim()]));
  if (!item.word || !item.chinese) return showToast("请输入英文和华文意思");
  if (words.some(w => w.word !== editingWord && w.word.toLowerCase() === item.word.toLowerCase())) return showToast("单词已存在");
  if (editingWord !== null) {
    const index = words.findIndex(w => w.word === editingWord);
    if (index < baseCount) return;
    if (Object.hasOwn(records,editingWord)) { const value=records[editingWord]; delete records[editingWord]; records[item.word]=value; }
    reviewWords = reviewWords.map(w => w === editingWord ? item.word : w);
    if (Object.hasOwn(srs, editingWord)) { srs[item.word] = srs[editingWord]; if (item.word !== editingWord) delete srs[editingWord]; }
    words[index] = item;
  } else words.push(item);
  editingWord = null; $("customForm").hidden = true;
  if (saveRecords()) showToast("单词已保存");
  renderVocabulary(); updateProgress();
}
function deleteCustom(name) {
  const index = words.findIndex(w => w.word === name);
  if (index < baseCount || !confirm("确定删除这个自定义单词吗？")) return;
  checkDate(); words.splice(index,1); delete srs[name]; delete records[name]; removeReviewWord(name);
  $("customForm").hidden = true; editingWord = null;
  if (saveRecords()) showToast("单词已删除");
  renderVocabulary(); updateProgress();
}
function renderWeek() {
  const chart = $("weekChart"); chart.replaceChildren();
  const days = Array.from({length:7},(_,i)=>{const d=new Date(); d.setDate(d.getDate()-6+i); const key=d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); return {label:(d.getMonth()+1)+"/"+d.getDate(),count:key===recordDate?Object.keys(records).length:history[key]};});
  const max = Math.max(20,...days.map(d=>Number(d.count)||0));
  days.forEach(d=>{const col=document.createElement("div"); const n=document.createElement("strong"); n.textContent=d.count??"—"; const track=document.createElement("div"); track.className="week-track"; const bar=document.createElement("div"); bar.style.height=(Number(d.count)||0)/max*100+"%"; track.append(bar); const label=document.createElement("small"); label.textContent=d.label; col.append(n,track,label); chart.append(col);});
}

function dateKey(d) { return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
function dateAfter(n) { const d=new Date(); d.setDate(d.getDate()+n); return dateKey(d); }
function dateNumber(k) { const [y,m,d]=k.split("-").map(Number); return new Date(y,m-1,d).getTime(); }
function statusOf(name) { return srs[name] || {level:0,due:getToday()}; }
function dueWords() { return words.filter(w=>dateNumber(statusOf(w.word).due)<=dateNumber(getToday())); }
function renderSmart() {
 const due=dueWords(); $("dueCount").textContent=due.length; $("smartBadge").textContent=due.length+" 个待复习";
 let streak=0; let offset=(Object.keys(records).length>0?0:1); while ((offset===0?Object.keys(records).length:history[dateAfter(-offset)])>0) {streak++;offset++;}
 const counts=Array(6).fill(0); words.forEach(w=>counts[statusOf(w.word).level]++);
 $("smartSummary").textContent="连续学习："+streak+" 天 · 已掌握："+counts[5]+" 个";
 const list=$("smartList"); list.replaceChildren();
 counts.forEach((n,i)=>{const row=document.createElement("p");row.textContent="Lv."+i+" · "+["新单词","初步认识","有印象","比较熟悉","熟练","已掌握"][i]+"："+n;list.append(row);});
 words.forEach(w=>{const st=statusOf(w.word);const row=document.createElement("div");row.className="word-list-item";row.textContent=w.word+" · Lv."+st.level+" · "+st.due;list.append(row);});
}
function startSmart(){checkDate();smartQueue=shuffleArray(dueWords().map(w=>w.word));showSmart();}
function showSmart(){const w=words.find(w=>w.word===smartQueue[0]);$("smartSession").hidden=!w;if(!w){showToast("本轮复习完成");return;}$("smartWord").textContent=w.word;$("smartLevel").textContent="Lv."+statusOf(w.word).level+" · 剩余 "+smartQueue.length;$("smartMeaning").textContent=[w.chinese,w.example,w.translation].filter(Boolean).join(" · ");$("smartMeaning").hidden=true;$("smartRatings").hidden=true;}
function revealSmart(){ $("smartMeaning").hidden=false;$("smartRatings").hidden=false; }
function rateSmart(r){if(!smartQueue.length||$("smartRatings").hidden)return;checkDate();stopSpeech();const name=smartQueue.shift();const old=statusOf(name).level;const level=r===0?0:r===1?Math.max(1,old):Math.min(5,old+(r===2?1:2));srs[name]={level,due:dateAfter(r===1?1:intervals[level])};records[name]=r>=2;if(r<2)addReviewWord(name);else removeReviewWord(name);saveRecords();updateProgress();showSmart();}

// V9 外观设置
const defaultAppearance = {mode:"light",theme:"blue",font:"normal"};
let appearance = {...defaultAppearance};
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
function validateAppearance(value) {
 const v = value || {};
 return {mode:["light","dark","system"].includes(v.mode)?v.mode:"light",theme:["blue","purple","green","pink","orange"].includes(v.theme)?v.theme:"blue",font:["small","normal","large"].includes(v.font)?v.font:"normal"};
}
function applyAppearance(){
 const root=document.documentElement;
 root.dataset.mode=appearance.mode==="dark" || (appearance.mode==="system" && systemDark.matches)?"dark":"light";
 root.dataset.theme=appearance.theme; root.dataset.font=appearance.font;
 $("appearanceMode").value=appearance.mode; $("appearanceTheme").value=appearance.theme; $("appearanceFont").value=appearance.font;
}
function saveAppearance(){appearance=validateAppearance({mode:$("appearanceMode").value,theme:$("appearanceTheme").value,font:$("appearanceFont").value});applyAppearance();checkDate();saveRecords();}
function resetAppearance(){appearance={...defaultAppearance};applyAppearance();checkDate();if(saveRecords())showToast("已恢复默认外观");}
if(systemDark.addEventListener)systemDark.addEventListener("change",applyAppearance);else systemDark.addListener(applyAppearance);

loadRecords();
applyAppearance();

studyOrder = words.map(
  (_, index) => index
);

displayWord();

renderSettings();

updateProgress();

refreshIcons();

// V10 PWA
let installPrompt = null;
window.addEventListener("beforeinstallprompt", event => {
 event.preventDefault(); installPrompt=event; $("installApp").hidden=false;
});
$("installApp").onclick=async()=>{if(!installPrompt)return;const prompt=installPrompt;installPrompt=null;$("installApp").hidden=true;try{await prompt.prompt();await prompt.userChoice;}catch(e){showToast("请使用浏览器菜单安装");}};
window.addEventListener("appinstalled",()=>{$("installApp").hidden=true;$("installHint").textContent="已安装 WordBloom";});
if(window.matchMedia("(display-mode: standalone)").matches)$("installHint").textContent="正在独立窗口运行";
if("serviceWorker" in navigator && window.isSecureContext){
 let reloading=false;
 navigator.serviceWorker.addEventListener("controllerchange",()=>{if(reloading)location.reload();});
 navigator.serviceWorker.register("./sw.js").then(reg=>{
 const offer=()=>{if(!reg.waiting)return;$("updateApp").hidden=false;$("updateApp").onclick=()=>{reloading=true;reg.waiting.postMessage("SKIP_WAITING");};};
 offer();reg.addEventListener("updatefound",()=>{const worker=reg.installing;if(worker)worker.addEventListener("statechange",()=>{if(worker.state==="installed")offer();});});
 navigator.serviceWorker.ready.then(()=>{$("pwaStatus").textContent="离线核心文件已缓存";});
 }).catch(()=>{$("pwaStatus").textContent="离线缓存失败，请检查 HTTPS 和文件路径";});
}else{$("pwaStatus").textContent="需要 HTTPS 独立网站才能启用离线功能";}

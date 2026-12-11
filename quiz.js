"use strict";

// Each answer scores 0 (cloud civilian) to 3 (owns a GPU named after a Greek god).
// A score-3 answer carries a `clue`, shown under "What gave them away".
const QUESTIONS = [
  {
    q: "You ask your friend for their ChatGPT login. They…",
    a: [
      { e: "🔑", t: "Send it. Why not?", s: 0 },
      { e: "🙄", t: "Say “just use the free one”", s: 1 },
      { e: "🫢", t: "Ask why you’d send your thoughts to someone else’s computer", s: 2 },
      { e: "🛠️", t: "Take your laptop and start installing Ollama on it", s: 3, clue: "They tried to install Ollama on your laptop. Without asking." },
    ],
  },
  {
    q: "What does their computer look like?",
    a: [
      { e: "💼", t: "A work laptop with one sticker", s: 0 },
      { e: "🍎", t: "A MacBook Air, closed most of the time", s: 1 },
      { e: "🧳", t: "A MacBook with 128 GB of memory, bought “for video editing”", s: 2 },
      { e: "🗼", t: "A tower in the living room that heats the flat. They call it “the cluster”", s: 3, clue: "There is a tower in the living room called “the cluster”." },
    ],
  },
  {
    q: "A new AI model came out this morning. Your friend…",
    a: [
      { e: "😴", t: "Has no idea", s: 0 },
      { e: "📱", t: "Asks if it’s in the app yet", s: 1 },
      { e: "⏳", t: "Is “waiting for the GGUF”", s: 2 },
      { e: "📊", t: "Posted a tokens-per-second chart to r/LocalLLaMA before lunch", s: 3, clue: "They had benchmarks up before you had breakfast." },
    ],
  },
  {
    q: "You say the word “quant”. They think of…",
    a: [
      { e: "📈", t: "Someone at a hedge fund", s: 0 },
      { e: "⚛️", t: "Something from physics class", s: 1 },
      { e: "🗜️", t: "“Q4 is fine for chatting, honestly”", s: 2 },
      { e: "🎤", t: "A 25-minute talk on why Q4_K_M beats Q5_0 at that size. There are slides", s: 3, clue: "They have opinions about Q4_K_M. Strong ones. With slides." },
    ],
  },
  {
    q: "Their birthday wishlist says…",
    a: [
      { e: "🧦", t: "Socks, a book, a nice candle", s: 0 },
      { e: "🎧", t: "New headphones", s: 1 },
      { e: "🧩", t: "“More RAM”", s: 2 },
      { e: "🎁", t: "“A used RTX 3090, any condition, don’t ask what it’s for”", s: 3, clue: "Their wishlist is one used graphics card, “any condition”." },
    ],
  },
  {
    q: "How do they talk about the electricity bill?",
    a: [
      { e: "🤷", t: "They don’t", s: 0 },
      { e: "💡", t: "They turn lights off like a normal person", s: 1 },
      { e: "🔌", t: "“It’s fine, it only draws 350 watts under load”", s: 2 },
      { e: "🧮", t: "They know their cost per million tokens, electricity included, to the cent", s: 3, clue: "They can tell you their cost per million tokens. Electricity included." },
    ],
  },
  {
    q: "Pick the sentence your friend says most often:",
    a: [
      { e: "🔎", t: "“Let me Google it”", s: 0 },
      { e: "💬", t: "“Just ask ChatGPT”", s: 1 },
      { e: "🏠", t: "“It runs locally”", s: 2 },
      { e: "💸", t: "“It’s nearly as good as the big ones and completely free” (after spending €4,000)", s: 3, clue: "“Completely free.” Hardware not included." },
    ],
  },
  {
    q: "How did they spend last weekend?",
    a: [
      { e: "🥾", t: "Hiking", s: 0 },
      { e: "📺", t: "A series, start to finish", s: 1 },
      { e: "🧪", t: "“Trying out a new model”", s: 2 },
      { e: "📥", t: "Downloading 47 GB twice because the chat template was wrong", s: 3, clue: "They lost a weekend to a chat template." },
    ],
  },
  {
    q: "You show them a cool new AI app. They ask…",
    a: [
      { e: "😍", t: "“Ooh, nice”", s: 0 },
      { e: "🤔", t: "“Which model is it using?”", s: 1 },
      { e: "🔓", t: "“Are the weights open?”", s: 2 },
      { e: "🐳", t: "“Can I self-host it?” and they’re already reading the docker-compose file", s: 3, clue: "They opened the docker-compose file of an app you showed them for fun." },
    ],
  },
  {
    q: "Their home server is called…",
    a: [
      { e: "❓", t: "They don’t have a home server", s: 0 },
      { e: "📦", t: "“the NAS”", s: 1 },
      { e: "🦙", t: "“llama-box”", s: 2 },
      { e: "🏛️", t: "“prometheus”, and it has its own dashboard for GPU temperatures", s: 3, clue: "Their server has a Greek name and a temperature dashboard." },
    ],
  },
  {
    q: "What’s their take on privacy?",
    a: [
      { e: "🫥", t: "“I have nothing to hide”", s: 0 },
      { e: "🕶️", t: "They use incognito mode, sometimes", s: 1 },
      { e: "🔒", t: "“My notes never leave my machine”", s: 2 },
      { e: "✈️", t: "They summarized their diary with an AI model in airplane mode, just to be sure", s: 3, clue: "Airplane mode. Diary. Local model. Their idea of a quiet evening." },
    ],
  },
  {
    q: "Their last message in the group chat was…",
    a: [
      { e: "😂", t: "A meme", s: 0 },
      { e: "🖼️", t: "A meme they made with AI", s: 1 },
      { e: "🖥️", t: "A screenshot of a terminal, no context", s: 2 },
      { e: "🫀", t: "“Which GPU is worth a kidney? Asking for a 70B model”", s: 3, clue: "They asked the group chat which GPU is worth a kidney." },
    ],
  },
];

const RESULTS = [
  {
    max: 0.25,
    emoji: "☁️",
    title: "A happy cloud civilian",
    body: "Your friend uses AI the way most people use electricity: they press the button and the thing happens. They have never heard the word GGUF and they sleep very well. Enjoy it while it lasts. All it takes is one tech friend saying “you know you can run that on your own laptop?”",
    tips: [
      "Nothing to fix. Let them enjoy their apps in peace.",
      "If they ever ask “what is Ollama?”, remember where it leads. Answer slowly.",
      "Keep this quiz for later. People change, especially around Black Friday GPU sales.",
    ],
  },
  {
    max: 0.5,
    emoji: "🐣",
    title: "A curious downloader",
    body: "Ollama is installed. They ran a small model once, it answered something, and they said “huh” out loud. They don’t own a GPU yet, but they know how much VRAM one has. This is the gateway stage. Many enthusiasts remember it fondly.",
    tips: [
      "Ask them to show you. People at this stage love a demo and are still easy to stop after ten minutes.",
      "Check the laptop fan. If it sounds like a hair dryer, they ran a model bigger than their memory.",
      "Suggest a small, useful job for it: summarizing their own notes. It keeps the habit useful rather than expensive.",
      "Do not mention used graphics card prices in front of them.",
    ],
  },
  {
    max: 0.75,
    emoji: "🗜️",
    title: "A quantization gremlin",
    body: "They have a favourite quant and a folder of models bigger than your photo library. They read model cards for fun and they know what a context window is, and why theirs is never big enough. They still go outside, but they check tokens per second when they get back.",
    tips: [
      "Learn one sentence: “is that the Q4 or the Q8?” It will make their week.",
      "Gift ideas: a fast SSD, a quiet case fan, or an evening where nobody says “just use ChatGPT”.",
      "Agree on a rule: one model download per evening, on Wi-Fi only.",
      "If their laptop starts to hum during dinner, that’s a benchmark, not a ghost. Let it finish.",
      "Ask them what they actually use it for. The answer is often surprisingly practical, and it helps them, too.",
    ],
  },
  {
    max: 1,
    emoji: "🦙",
    title: "A full local llama",
    body: "There is no cloud, there is only VRAM. Your friend has a machine with a name, a dashboard for its temperature and an electricity cost per token. They downloaded models before they had a use for them and they would do it again. They are, in their own words, “completely free”.",
    tips: [
      "Never say “just use ChatGPT”. To them that’s what “just microwave it” is to a chef.",
      "Let them explain quantization once. Set a timer for 20 minutes. Nod at “K_M”.",
      "Buy presents in the right unit: gigabytes of VRAM, not gigabytes of RAM.",
      "Point the hobby at something useful: their own notes, the family photo archive, or their team’s documents at work.",
      "If they want agents at work running on the company’s own hardware, AgenticOS does that with Ollama or vLLM. They will read the source before you finish the sentence.",
      "Check on them after a big model release. Bring snacks. They will not leave the house for 48 hours.",
    ],
  },
];

const $ = (id) => document.getElementById(id);
const PAGE = "https://vstorm-co.github.io/local-llm-quiz/";
const answers = [];
let index = 0;

function show(section) {
  for (const id of ["intro", "quiz", "result"]) $(id).hidden = id !== section;
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function renderQuestion() {
  const item = QUESTIONS[index];
  $("counter").textContent = `Question ${index + 1} of ${QUESTIONS.length}`;
  $("bar").style.width = `${((index + 1) / QUESTIONS.length) * 100}%`;
  $("question").textContent = item.q;
  $("back").hidden = index === 0;
  const box = $("answers");
  box.replaceChildren();
  item.a.forEach((answer, choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    if (answers[index] === choice) button.classList.add("picked");
    button.innerHTML = `<span class="e" aria-hidden="true">${answer.e}</span><span class="t"></span>`;
    button.querySelector(".t").textContent = answer.t;
    button.addEventListener("click", () => pick(choice, button));
    box.append(button);
  });
  $("question").focus({ preventScroll: true });
}

function pick(choice, button) {
  answers[index] = choice;
  for (const other of $("answers").children) other.classList.remove("picked");
  button.classList.add("picked");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(() => {
    index += 1;
    if (index < QUESTIONS.length) renderQuestion();
    else renderResult();
  }, reduce ? 0 : 320);
}

function renderResult() {
  const max = QUESTIONS.length * 3;
  const score = answers.reduce((sum, choice, i) => sum + QUESTIONS[i].a[choice].s, 0);
  const share = score / max;
  const result = RESULTS.find((r) => share <= r.max) ?? RESULTS[RESULTS.length - 1];
  const percent = Math.round(share * 100);

  $("r-emoji").textContent = result.emoji;
  $("r-title").textContent = result.title;
  $("r-score").textContent = `${percent}% local`;
  $("r-body").textContent = result.body;
  $("r-meter").style.width = "0";

  const clues = answers.map((choice, i) => QUESTIONS[i].a[choice].clue).filter(Boolean).slice(0, 4);
  $("r-clues-wrap").hidden = clues.length === 0;
  $("r-clues").replaceChildren(...clues.map((clue) => Object.assign(document.createElement("li"), { textContent: clue })));
  $("r-tips").replaceChildren(...result.tips.map((tip) => Object.assign(document.createElement("li"), { textContent: tip })));

  const text = `My friend is ${percent}% local: ${result.title.toLowerCase()} ${result.emoji} Is yours?`;
  $("tweet").href = `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(PAGE)}`;
  $("share").onclick = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: document.title, text, url: PAGE }); } catch { /* the reader closed the share sheet */ }
      return;
    }
    await navigator.clipboard.writeText(`${text} ${PAGE}`);
    $("copied").textContent = "Copied. Paste it in the group chat.";
  };

  show("result");
  requestAnimationFrame(() => requestAnimationFrame(() => { $("r-meter").style.width = `${Math.max(percent, 4)}%`; }));
}

$("start").addEventListener("click", () => { index = 0; answers.length = 0; show("quiz"); renderQuestion(); });
$("back").addEventListener("click", () => { if (index > 0) { index -= 1; renderQuestion(); } });
$("again").addEventListener("click", () => { $("copied").textContent = ""; index = 0; answers.length = 0; show("quiz"); renderQuestion(); });

const CONTENT = {
  gift: "Will you accept the gift, sister?? 😈😈",
  wrong: "wrong answer bruv, choose again",
  behold: "Behold the greatness of Kaykay",
  nameQuestion: "What is your name?",
  retryError: "hmm, that's not it... try again bruv",
};

const PEOPLE = {
  jeanine: {
    matches: [
      "jeanine",
      "clayre",
      "jeanine clayre",
      "jeanine clayre rafanan",
      "jeanine clayre p rafanan",
      "jeanine clayre p. rafanan",
    ],
    theme: "theme-blue",
    background: "images/backc.jpg",
    audio: "audio/audioc.mp3",
    info: {
      pic: "images/pfpc.jpg",
      lines:
`Name: Jeanine Clayre P. Rafanan
Birthdate: January 22, 2010
Zodiac sign: Aquarius
Birthstone: Garnet
Chinese Birth Animal: Tiger
Favorite Color: Blue
Favorite K-pop Group: Seventeen, Enhypen
Favorite Band (American): Backstreet boys, NSYNC
Favorite Animal: Shark`,
    },
    gallery: { folder: "images/blues", prefix: "blue", count: 20 },
    letter:
`hi anger, have a good day. merry christmas, happy new year, happy birthday.

To the ever-so anger,
blah blah blah, trial lngz kung anu aking makayang gawin kay coolz man aku,,,, piro dipindi kung three yn, oh c'mon 😈😈`,
  },

  kassie: {
    matches: [
      "kassie",
      "kassie jane",
      "kassie jane rafanan",
      "kassie jane p rafanan",
      "kassie jane p. rafanan",
    ],
    theme: "theme-pink",
    background: "images/backk.jpg",
    audio: "audio/audiok.mp3",
    info: {
      pic: "images/pfpk.jpg",
      lines:
`Name: Kassie Jane P. Rafanan
Birthdate: August 15, 2012
Zodiac sign: Leo
Birthstone: Peridot
Chinese Birth Animal: Dragon
Favorite Color: Pink?
Favorite K-pop Group: Newjeans
Favorite animal: Cats`,
    },
    gallery: { folder: "images/pinkies", prefix: "pink", count: 20 },
    letter:
`hi ugly rat, have a good day. merry christmas, happy new year, happy birthday.

To the ever-so ugly rat,
blah blah blah, charrr trial lngz bakz, hello? HELLO?? eskaleh, BAKAAAA, NYAHAHAHAHHA 😈😈`,
  },
};

function typeText(el, text, speed = 35) {
  return new Promise((resolve) => {
    el.textContent = "";
    el.classList.add("typing-cursor");
    const chars = Array.from(text);
    let i = 0;
    function step() {
      if (i < chars.length) {
        el.textContent += chars[i];
        i++;
        setTimeout(step, speed);
      } else {
        el.classList.remove("typing-cursor");
        resolve();
      }
    }
    step();
  });
}

const audioPlayer = document.getElementById("audio-player");
audioPlayer.src = "audio/audio1.mp3";
audioPlayer.loop = false;

let audioUnlocked = false;
function unlockAudio() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  audioPlayer.play().catch(() => {
  });
}

function switchAudio(src) {
  audioPlayer.pause();
  audioPlayer.src = src;
  audioPlayer.loop = true;
  audioPlayer.currentTime = 0;
  audioPlayer.play().catch(() => {});
}

const popupText = document.getElementById("popup-text");
const popupButtons = document.getElementById("popup-buttons");
const nameStage = document.getElementById("name-stage");
const nameQuestion = document.getElementById("name-question");
const nameForm = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");
const nameError = document.getElementById("name-error");
const popupOverlay = document.getElementById("popup-overlay");
const app = document.getElementById("app");

function makeChoiceButton(label, onClick) {
  const btn = document.createElement("button");
  btn.className = "choice-btn";
  btn.textContent = label;
  btn.addEventListener("click", onClick);
  return btn;
}

function clearButtons() {
  popupButtons.innerHTML = "";
}

async function stageGiftQuestion() {
  clearButtons();
  nameStage.classList.add("hidden");
  await typeText(popupText, CONTENT.gift);
  popupButtons.appendChild(
    makeChoiceButton("ok", () => { unlockAudio(); stageBeholdAndName(); })
  );
  popupButtons.appendChild(
    makeChoiceButton("hell nah I won't", () => { unlockAudio(); stageWrongAnswer(); })
  );
}

async function stageWrongAnswer() {
  clearButtons();
  await typeText(popupText, CONTENT.wrong);
  popupButtons.appendChild(
    makeChoiceButton("okay nalang", stageBeholdAndName)
  );
  popupButtons.appendChild(
    makeChoiceButton("okay, foine", stageBeholdAndName)
  );
}

async function stageBeholdAndName() {
  clearButtons();
  await typeText(popupText, CONTENT.behold);
  nameStage.classList.remove("hidden");
  nameError.textContent = "";
  await typeText(nameQuestion, CONTENT.nameQuestion);
  nameInput.value = "";
  nameInput.focus();
}

function normalizeName(raw) {
  return raw
    .toLowerCase()
    .trim()
    .replace(/\./g, "")
    .replace(/\s+/g, " ");
}

function matchPerson(raw) {
  const norm = normalizeName(raw);
  for (const key of Object.keys(PEOPLE)) {
    if (PEOPLE[key].matches.includes(norm)) return key;
  }
  return null;
}

nameForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const key = matchPerson(nameInput.value);
  if (key) {
    revealSiteFor(key);
  } else {
    typeText(nameError, CONTENT.retryError, 25);
    nameInput.value = "";
    nameInput.focus();
  }
});

function revealSiteFor(personKey) {
  const person = PEOPLE[personKey];

  popupOverlay.classList.add("hidden");
  app.classList.remove("hidden");
  document.body.classList.add(person.theme);

  document.getElementById("bg-layer").style.backgroundImage = `url('${person.background}')`;
  switchAudio(person.audio);

  setupInfoModal(person);
  setupGalleryModal(person);
  setupLetterModal(person);
}

const modals = {
  info: document.getElementById("modal-info"),
  gallery: document.getElementById("modal-gallery"),
  letter: document.getElementById("modal-letter"),
};

document.querySelectorAll(".trigger-btn").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.target));
});

document.querySelectorAll(".modal-close").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

Object.values(modals).forEach((overlay) => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      const key = Object.keys(modals).find((k) => modals[k] === overlay);
      closeModal(key);
    }
  });
});

function openModal(key) {
  const overlay = modals[key];
  overlay.classList.remove("hidden");

  if (key === "info") {
    const el = document.getElementById("info-text");
    typeText(el, el.dataset.full || "", 12);
  }
  if (key === "letter") {
    const el = document.getElementById("letter-text");
    typeText(el, el.dataset.full || "", 20);
  }
}

function closeModal(key) {
  modals[key].classList.add("hidden");
}

function setupInfoModal(person) {
  document.getElementById("info-pic").src = person.info.pic;
  const el = document.getElementById("info-text");
  el.dataset.full = person.info.lines;
  el.textContent = "";
}

function setupLetterModal(person) {
  const el = document.getElementById("letter-text");
  el.dataset.full = person.letter;
  el.textContent = "";
}

function setupGalleryModal(person) {
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = "";
  const { folder, prefix, count } = person.gallery;
  for (let i = 1; i <= count; i++) {
    const img = document.createElement("img");
    img.src = encodeURI(`${folder}/${prefix} (${i}).jpg`);
    img.loading = "lazy";
    img.alt = `${prefix} ${i}`;
    grid.appendChild(img);
  }
}

stageGiftQuestion();

document.addEventListener("click", unlockAudio, { once: true });
window.addEventListener("load", () => {
  audioPlayer.play().catch(() => {});
});

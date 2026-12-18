/* =========================================================
   IT WRAPPED 2026
   Alt indhold står i de tre lister herunder (DESKS, QUIZ, STORY).
   Ret teksterne, telefonnumre og mails, så de passer til jer.
   ========================================================= */

/* ---------- 1. Supportteams ---------- */
const DESKS = [
    {
        id: "servicedesk",
        name: "Statens IT",
        emoji: "🛟",
        theme: "coral",
        ask: ["Adgangskode til B/X-konto", "Outlook", "Vagtpostkasser/Distributionslister", "Fejl på netværk", "Mobiltelefon opsætning"],
        contact: "Tlf. 72 31 00 01 / Serviceportalen.statens-it.dk/serviceportal",
        joke: "Der findes også vejledninger til Sericeportalen som kan hjælpe."
    },
    {
        id: "fagsystem",
        name: "DigiSupport",
        emoji: "🧩",
        theme: "mint",
        ask: ["Rettigheder i Public 360", "Adgangskort", "CPR", "eIndkomst", "MitID"],
        contact: "Tlf. 33 44 54 00 / Digisupport@ast.dk",
        joke: "Man kan altid skrive til DigiSupport og spørge hvis man er i tvivl."
    },
    {
        id: "drift",
        name: "Frontløber",
        emoji: "📡",
        theme: "sun",
        ask: ["Adobe Acrobat (PDF)", "Workflows", "Arbejdsgang i Public 360", "Vejledning til Public 360"],
        contact: "Find din nærmeste frontløber her (indsæt link)",
        joke: "Din nærmeste hjælp."
    },
    // {
    //     id: "sikkerhed",
    //     name: "IT-sikkerhed",
    //     emoji: "🛡️",
    //     theme: "pink",
    //     ask: ["Mistænkelige mails og links", "Tabt eller stjålet udstyr", "Hacket konto eller datalæk"],
    //     contact: "Tlf. 00 00 00 03 / sikkerhed@jeres-domæne.dk",
    //     joke: "Elsker, når du siger \"det her ser underligt ud\". Hader, når du siger \"jeg klikkede bare lige\"."
    // }
];

/* ---------- 2. Quizspørgsmål (correct = index på det rigtige svar) ---------- */
const QUIZ = [
    {
        q: "Din b-konto er blevet låst eller du har mistet adgangskoden. Hvem skal du tage fat i?",
        options: ["DigiSupport", "Statens IT"],
        correct: 1,
        win: "Korrekt! Det er Statens IT som kan hjælpe med alt relateret til din B-konto.",
        lose: "Næsten. Det er Statens IT som kan hjælpe med at nulstille, genåbne og fixe problemer relateret til din B-konto."
    },
    {
        q: "Du skal have rettigheder til at se en sag i Public 360. Hvem skal du tage fat i?",
        options: ["DigiSupport", "Statens-IT"],
        correct: 0,
        win: "Korrekt! DigiSupport kan hjælpe med problemer relateret til Public 360.",
        lose: "Næsten. Statens IT kan ikke hjælpe med 360, der er det DigiSupport der kan hjælpe dig."
    },
    {
        q: "Spørgsmål 3",
        options: ["DigiSupport", "Statens-IT"],
        correct: 0,
        win: "Korrekt!",
        lose: "Næsten."
    },
    {
        q: "Spørgsmål 4",
        options: ["DigiSupport", "Statens-IT"],
        correct: 0,
        win: "Korrekt!",
        lose: "Næsten."
    },
    {
        q: "Spørgsmål 5",
        options: ["DigiSupport", "Statens-IT"],
        correct: 0,
        win: "Korrekt!",
        lose: "Næsten."
    }
];

/* ---------- 3. Historie-slides (rækkefølge i rejsen) ---------- */
const STORY = [
    // { type: "intro", theme: "blue" },
    // {
    //     type: "story", theme: "sun",
    //     title: "Du har trykket \"Prøv igen\" 1.482 gange i år.",
    //     text: "Vi tæller ikke dem, hvor du trykkede hårdere."
    // },
    // {
    //     type: "story", theme: "coral",
    //     title: "Din mest hørte sætning: \"Har du prøvet at genstarte?\"",
    //     text: "Og ja. Det virker faktisk ret ofte."
    // },
    // {
    //     type: "story", theme: "mint",
    //     title: "Problemet er ikke fejlen. Det er, hvem du spørger.",
    //     text: "Spørger du den forkerte, bliver du sendt videre. Spørger du den rigtige, bliver det løst hurtigere. Her er de fire hold."
    // },
    ...DESKS.map(d => ({ type: "desk", theme: d.theme, desk: d })),
    {
        type: "story", theme: "blue",
        title: "Tid til at se, hvad du har lært.",
        text: "5 spørgsmål. Ingen genstart. Ingen skam."
    },
    ...QUIZ.map((_, i) => ({ type: "quiz", theme: ["ink", "pink", "mint", "sun", "coral"][i % 5], index: i })),
    { type: "result", theme: "ink" }
];

/* =========================================================
   Logik
   ========================================================= */
const $ = s => document.querySelector(s);
const phone = $("#phone");
const screens = { start: $("#screen-start"), story: $("#screen-story"), end: $("#screen-end") };
const slideEl = $("#slide");
const slideWrap = slideEl;
const progressEl = $("#progress");
const btnPrev = $("#btn-prev");
const btnNext = $("#btn-next");

let idx = 0;
let answers = new Array(QUIZ.length).fill(null);

function showScreen(name, theme) {
    Object.entries(screens).forEach(([key, el]) => el.classList.toggle("active", key === name));
    phone.className = "phone t-" + theme;
}

function score() {
    return answers.filter((a, i) => a === QUIZ[i].correct).length;
}

function scoreTitle(s) {
    if (s === QUIZ.length) return "Support-mester. Det har du da godt styr på!";
    if (s >= 3) return "Solid bruger. Supporten nikker anerkendende.";
    if (s >= 1) return "På vej. Du kan se hele listen over hvem du skal kontakte her: (indsæt link)";
    return "Genstart nødvendig. Prøv igen, vi tæller ikke den første.";
}

/* ---------- Slides ---------- */
function slideHTML(s) {
    switch (s.type) {
        case "intro":
            return `
                <h2 class="big" tabindex="-1">Så er vi i gang.</h2>
                <p class="text">Bare rolig, dine svar og performance bliver ikke gemt eller vist til andre end dig.</p>`;
        case "story":
            return `
                <h2 tabindex="-1">${s.title}</h2>
                <p class="text">${s.text}</p>`;
        case "desk": {
            const d = s.desk;
            return `
                <div class="sticker" aria-hidden="true">${d.emoji}</div>
                <h2 tabindex="-1">${d.name}</h2>
                <ul class="ask-list" aria-label="Spørg dem om">${d.ask.map(a => `<li>${a}</li>`).join("")}</ul>
                <p class="contact">${d.contact}</p>
                <p class="joke">${d.joke}</p>`;
        }
        case "quiz": {
            const qz = QUIZ[s.index];
            const a = answers[s.index];
            const opts = qz.options.map((o, i) => {
                let cls = "opt";
                if (a !== null) {
                    if (i === qz.correct) cls += " right";
                    else if (i === a) cls += " wrong";
                    else cls += " faded";
                }
                const mark = a !== null ? (i === qz.correct ? "✓ " : i === a ? "✗ " : "") : "";
                return `<button class="${cls}" type="button" data-i="${i}" ${a !== null ? "disabled" : ""}>${mark}${o}</button>`;
            }).join("");
            const fb = a === null ? "" : (a === qz.correct ? qz.win : qz.lose);
            return `
                <p class="q-count">Spørgsmål ${s.index + 1} af ${QUIZ.length}</p>
                <h2 tabindex="-1">${qz.q}</h2>
                <div class="options">${opts}</div>
                <p class="feedback">${fb}</p>`;
        }
        case "result": {
            const sc = score();
            return `
                <h2 tabindex="-1">Dit resultat</h2>
                <div class="score-card">
                    <div class="score-num">${sc}/${QUIZ.length}</div>
                    <div class="score-title">${scoreTitle(sc)}</div>
                </div>
                <p class="text">Tryk på Se alle svar for at få hele overblikket over, hvem du skal ringe til.</p>`;
        }
    }
}

function renderSlide() {
    const s = STORY[idx];
    phone.className = "phone t-" + s.theme;
    slideWrap.className = "slide-wrap shape-" + (idx % 3);
    slideEl.innerHTML = `<div class="slide"><div class="slide-inner">${slideHTML(s)}</div></div>`;

    progressEl.innerHTML = STORY.map((_, i) =>
        `<i class="${i < idx ? "done" : i === idx ? "active" : ""}"></i>`).join("");

    btnPrev.disabled = idx === 0;
    const isQuiz = s.type === "quiz";
    const unanswered = isQuiz && answers[s.index] === null;
    btnNext.disabled = unanswered;
    btnNext.textContent = s.type === "result" ? "Se alle svar" : unanswered ? "Vælg et svar" : "Næste";

    if (isQuiz) {
        slideEl.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
            answers[s.index] = Number(b.dataset.i);
            renderSlide();
        }));
    }
    const h = slideEl.querySelector("h2");
    if (h) h.focus({ preventScroll: true });
}

function next() {
    if (btnNext.disabled) return;
    if (STORY[idx].type === "result") return showEnd();
    idx = Math.min(idx + 1, STORY.length - 1);
    renderSlide();
}
function prev() {
    if (idx === 0) return;
    idx -= 1;
    renderSlide();
}

/* ---------- Slutskærm ---------- */
function showEnd() {
    const answered = answers.filter(a => a !== null).length;
    const sc = score();

    const scoreBlock = answered === 0
        ? `<div class="score-card"><div class="score-title">Du sprang direkte til svarene. Smart. Her er alt, hvad du skal vide.</div></div>`
        : `<div class="score-card">
               <div class="score-num">${sc}/${QUIZ.length}</div>
               <div class="score-title">${answered < QUIZ.length ? `${answered} af ${QUIZ.length} besvaret. ` : ""}${scoreTitle(sc)}</div>
           </div>`;

    const desks = DESKS.map(d => `
        <div class="card">
            <h3>${d.emoji} ${d.name}</h3>
            <ul>${d.ask.map(a => `<li>${a}</li>`).join("")}</ul>
            <p class="answer">${d.contact}</p>
        </div>`).join("");

    const quiz = QUIZ.map((qz, i) => {
        const a = answers[i];
        const yours = a === null ? "" : a === qz.correct
            ? `<p class="yours">Du svarede rigtigt ✓</p>`
            : `<p class="yours">Du svarede: ${qz.options[a]} ✗</p>`;
        return `
        <div class="card">
            <h3>${i + 1}. ${qz.q}</h3>
            <p class="answer">Svar: ${qz.options[qz.correct]}</p>
            ${yours}
        </div>`;
    }).join("");

    $("#end").innerHTML = `
        <h1 id="end-title" tabindex="-1">Resultat</h1>
        ${scoreBlock}
        <section><h2>Hvem skal jeg ringe til?</h2>${desks}</section>
        <section><h2>Alle quizsvar</h2>${quiz}</section>
        <div class="end-actions">
            <button class="btn btn-primary" id="btn-restart" type="button">Start rejsen forfra</button>
        </div>`;

    showScreen("end", "ink");
    $("#end").scrollTop = 0;
    $("#end-title").focus({ preventScroll: true });
    $("#btn-restart").addEventListener("click", startJourney);
}

/* ---------- Start ---------- */
function startJourney() {
    idx = 0;
    answers = new Array(QUIZ.length).fill(null);
    showScreen("story", STORY[0].theme);
    renderSlide();
}

$("#btn-start").addEventListener("click", startJourney);
$("#btn-skip").addEventListener("click", showEnd);
btnNext.addEventListener("click", next);
btnPrev.addEventListener("click", prev);

document.addEventListener("keydown", e => {
    if (!screens.story.classList.contains("active")) return;
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
});

/* Swipe på mobil */
let touchX = null;
screens.story.addEventListener("touchstart", e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
screens.story.addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 60) return;
    dx < 0 ? next() : prev();
}, { passive: true });
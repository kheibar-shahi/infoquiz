document.addEventListener("DOMContentLoaded", () => {
  const appState = {
    flashcards: [
      {
        id: 1,
        topic: "cia",
        tag: "CIA",
        question: "Hva står CIA for i informasjonssikkerhet?",
        answer:
          "CIA står for Confidentiality, Integrity og Availability, altså konfidensialitet, integritet og tilgjengelighet."
      },
      {
        id: 2,
        topic: "cia",
        tag: "CIA",
        question: "Hva betyr konfidensialitet?",
        answer:
          "Konfidensialitet betyr at informasjon bare skal være tilgjengelig for autoriserte personer og ikke komme på avveie."
      },
      {
        id: 3,
        topic: "cia",
        tag: "CIA",
        question: "Hva betyr integritet?",
        answer:
          "Integritet betyr at informasjon ikke skal bli endret uautorisert, og at dataene skal være korrekte og pålitelige."
      },
      {
        id: 4,
        topic: "crypto",
        tag: "Kryptering",
        question: "Hva er forskjellen på symmetrisk og asymmetrisk kryptering?",
        answer:
          "Symmetrisk kryptering bruker samme nøkkel til kryptering og dekryptering, mens asymmetrisk bruker et nøkkelpar med offentlig og privat nøkkel."
      },
      {
        id: 5,
        topic: "crypto",
        tag: "Kryptering",
        question: "Hvorfor brukes ofte RSA sammen med AES?",
        answer:
          "RSA brukes ofte til å utveksle en delt hemmelig nøkkel, mens AES brukes videre fordi det er mye raskere for selve datatrafikken."
      },
      {
        id: 6,
        topic: "malware",
        tag: "Malware",
        question: "Hva er et rootkit?",
        answer:
          "Et rootkit er skadevare som prøver å skjule sin tilstedeværelse ved å endre operativsystemet eller systemfunksjoner."
      },
      {
        id: 7,
        topic: "malware",
        tag: "Malware",
        question: "Hva er forskjellen på et virus og en orm?",
        answer:
          "Et virus sprer seg ved å infisere andre filer eller programmer lokalt, mens en orm vanligvis sprer seg automatisk over nettverk uten menneskelig hjelp."
      },
      {
        id: 8,
        topic: "network",
        tag: "Nettverk",
        question: "Hva står DNS for?",
        answer:
          "DNS står for Domain Name System og brukes til å oversette domenenavn til IP-adresser."
      },
      {
        id: 9,
        topic: "network",
        tag: "Nettverk",
        question: "Hva er ARP spoofing?",
        answer:
          "ARP spoofing er når en angriper sender falske ARP-svar for å lure maskiner på lokalnettet til å sende trafikk til angriperen."
      },
      {
        id: 10,
        topic: "web",
        tag: "Web",
        question: "Hva er forskjellen på XSS og CSRF?",
        answer:
          "XSS handler om å få nettleseren til å kjøre ondsinnet script, mens CSRF handler om å lure en innlogget bruker til å sende en uønsket forespørsel."
      }
    ],
    quizQuestions: [
      {
        id: 1,
        topic: "network",
        tag: "Nettverk",
        question: "Hva står DNS for?",
        options: [
          "Dynamic Network Security",
          "Domain Name System",
          "Data Naming Structure",
          "Distributed Network Session"
        ],
        correctIndex: 1,
        explanation:
          "DNS står for Domain Name System og brukes for å koble domenenavn til IP-adresser."
      },
      {
        id: 2,
        topic: "web",
        tag: "Web",
        question: "Hva er phishing?",
        options: [
          "Et DoS-angrep mot en server",
          "Et forsøk på å lure brukeren til å gi fra seg sensitiv informasjon",
          "En type krypteringsmetode",
          "Et fysisk angrep på maskinvare"
        ],
        correctIndex: 1,
        explanation:
          "Phishing handler om å lure brukeren gjennom falske e-poster, lenker eller nettsider."
      },
      {
        id: 3,
        topic: "crypto",
        tag: "Kryptering",
        question: "Hvilken av disse er asymmetrisk kryptering?",
        options: ["AES", "SHA-256", "RSA", "MD5"],
        correctIndex: 2,
        explanation:
          "RSA er asymmetrisk. AES er symmetrisk, mens SHA-256 og MD5 er hash-funksjoner."
      },
      {
        id: 4,
        topic: "malware",
        tag: "Malware",
        question: "Hva beskriver best et rootkit?",
        options: [
          "Et verktøy som forbedrer antivirus",
          "Malware som skjuler seg ved å endre OS eller systemfunksjoner",
          "En type backup-program",
          "Et program som bare sletter cookies"
        ],
        correctIndex: 1,
        explanation:
          "Et rootkit prøver å skjule seg og gjøre oppdagelse vanskelig."
      },
      {
        id: 5,
        topic: "network",
        tag: "Nettverk",
        question: "Hva er et SYN flood-angrep?",
        options: [
          "Et angrep som bruker for mange DNS-forespørsler",
          "Et angrep som overbelaster en server med mange halvåpne TCP-forbindelser",
          "Et angrep som krypterer filer",
          "Et angrep som endrer ARP-tabellen lokalt"
        ],
        correctIndex: 1,
        explanation:
          "SYN flood misbruker TCP-handshake ved å fylle opp serverens ressurser med ufullførte forbindelser."
      }
    ],
    examPrompts: [
      {
        id: 1,
        title: "CIA-modellen",
        type: "Kortsvar",
        difficulty: "Lett",
        topic: "cia",
        prompt: "Definer informasjonssikkerhet med utgangspunkt i CIA-modellen.",
        hint:
          "Start med en definisjon av informasjonssikkerhet. Forklar så konfidensialitet, integritet og tilgjengelighet med korte eksempler.",
        structure:
          "1. Definisjon av informasjonssikkerhet\n2. Konfidensialitet\n3. Integritet\n4. Tilgjengelighet\n5. Kort avslutning"
      },
      {
        id: 2,
        title: "Stuxnet",
        type: "Drøfting",
        difficulty: "Vanskelig",
        topic: "malware",
        prompt:
          "Forklar hva Stuxnet var, hva som ble angrepet, hvem som trolig stod bak, og drøft et fremtidig skrekkscenario.",
        hint:
          "Del opp svaret i fire deler: hva det var, mål, aktører, og ditt eget fremtidsscenario.",
        structure:
          "1. Hva var Stuxnet\n2. Hva ble angrepet\n3. Hvem stod trolig bak\n4. Hvorfor det var alvorlig\n5. Drøfting av fremtidig scenario"
      }
    ],
    flashcardIndex: 0,
    isFlashcardFront: true,
    currentFlashTopic: "all",
    currentQuizTopic: "all",
    filteredFlashcards: [],
    filteredQuizQuestions: [],
    quizIndex: 0,
    quizAnswers: {},
    quizCheckedQuestions: {},
    difficultFlashcards: [],
    favorites: [],
    progress: {
      flashcardsSeen: 0,
      correctAnswers: 0,
      wrongAnswers: 0
    }
  };

  const STORAGE_KEY = "infoquiz-state-v1";

  const elements = {
    flashcardTopicSelect: document.getElementById("flashcard-topic"),
    quizTopicSelect: document.getElementById("quiz-topic"),

    flashcardTag: document.querySelector("#flashcards .flashcard .tag"),
    flashcardCounter: document.querySelector("#flashcards .flashcard .card-counter"),
    flashcardFrontTitle: document.querySelector(".flashcard__front h3"),
    flashcardFrontHint: document.querySelector(".flashcard__front .flashcard__hint"),
    flashcardBackText: document.querySelector(".flashcard__back p"),

    flashcardPrevBtn: document.querySelector("#flashcards .flashcard__actions .btn:nth-child(1)"),
    flashcardFlipBtn: document.querySelector("#flashcards .flashcard__actions .btn:nth-child(2)"),
    flashcardNextBtn: document.querySelector("#flashcards .flashcard__actions .btn:nth-child(3)"),

    difficultBtn: document.querySelector("#flashcards .study-actions .btn:nth-child(1)"),
    favoriteBtn: document.querySelector("#flashcards .study-actions .btn:nth-child(2)"),
    shuffleBtn: document.querySelector("#flashcards .study-actions .btn:nth-child(3)"),

    quizTag: document.querySelector("#quiz .quiz-card .tag"),
    quizCounter: document.querySelector("#quiz .quiz-card .card-counter"),
    quizQuestionTitle: document.querySelector("#quiz .quiz-card h3"),
    quizOptionsContainer: document.querySelector("#quiz .quiz-options"),
    quizPrevBtn: document.querySelector("#quiz .quiz-card__actions .btn:nth-child(1)"),
    quizCheckBtn: document.querySelector("#quiz .quiz-card__actions .btn:nth-child(2)"),
    quizNextBtn: document.querySelector("#quiz .quiz-card__actions .btn:nth-child(3)"),

    quizStatusCorrect: document.querySelector("#quiz .quiz-sidebar .mini-card:nth-child(1) strong:nth-of-type(1)"),
    quizStatusWrong: document.querySelector("#quiz .quiz-sidebar .mini-card:nth-child(1) strong:nth-of-type(2)"),

    examCards: document.querySelectorAll(".exam-card"),
    progressCards: document.querySelectorAll(".progress-card"),
    flashcardsValue: document.querySelector(".progress-card:nth-child(1) .progress-value"),
    flashcardsFill: document.querySelector(".progress-card:nth-child(1) .progress-bar__fill"),
    quizValue: document.querySelector(".progress-card:nth-child(2) .progress-value"),
    quizFill: document.querySelector(".progress-card:nth-child(2) .progress-bar__fill"),
    mostPracticedValue: document.querySelector(".progress-card:nth-child(3) .progress-value"),
    hardestTopicValue: document.querySelector(".progress-card:nth-child(4) .progress-value"),

    statFlashcards: document.querySelector(".hero-card__stats .stat-card:nth-child(2) .stat-card__value"),
    statQuizQuestions: document.querySelector(".hero-card__stats .stat-card:nth-child(3) .stat-card__value"),
    statMastery: document.querySelector(".hero-card__stats .stat-card:nth-child(4) .stat-card__value"),

    searchForm: document.querySelector(".searchbar"),
    searchInput: document.getElementById("global-search"),

    navLinks: document.querySelectorAll(".nav-link")
  };

  function saveState() {
    const stateToStore = {
      flashcardIndex: appState.flashcardIndex,
      isFlashcardFront: appState.isFlashcardFront,
      currentFlashTopic: appState.currentFlashTopic,
      currentQuizTopic: appState.currentQuizTopic,
      quizIndex: appState.quizIndex,
      quizAnswers: appState.quizAnswers,
      quizCheckedQuestions: appState.quizCheckedQuestions,
      difficultFlashcards: appState.difficultFlashcards,
      favorites: appState.favorites,
      progress: appState.progress
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToStore));
  }

  function loadState() {
    const storedState = localStorage.getItem(STORAGE_KEY);
    if (!storedState) return;

    try {
      const parsed = JSON.parse(storedState);

      appState.flashcardIndex = parsed.flashcardIndex ?? 0;
      appState.isFlashcardFront = parsed.isFlashcardFront ?? true;
      appState.currentFlashTopic = parsed.currentFlashTopic ?? "all";
      appState.currentQuizTopic = parsed.currentQuizTopic ?? "all";
      appState.quizIndex = parsed.quizIndex ?? 0;
      appState.quizAnswers = parsed.quizAnswers ?? {};
      appState.quizCheckedQuestions = parsed.quizCheckedQuestions ?? {};
      appState.difficultFlashcards = parsed.difficultFlashcards ?? [];
      appState.favorites = parsed.favorites ?? [];
      appState.progress = parsed.progress ?? appState.progress;
    } catch (error) {
      console.error("Kunne ikke laste lagret state:", error);
    }
  }

  function applyFlashcardFilter() {
    if (appState.currentFlashTopic === "all") {
      appState.filteredFlashcards = [...appState.flashcards];
    } else {
      appState.filteredFlashcards = appState.flashcards.filter(
        (card) => card.topic === appState.currentFlashTopic
      );
    }

    if (appState.flashcardIndex >= appState.filteredFlashcards.length) {
      appState.flashcardIndex = 0;
    }
  }

  function applyQuizFilter() {
    if (appState.currentQuizTopic === "all") {
      appState.filteredQuizQuestions = [...appState.quizQuestions];
    } else {
      appState.filteredQuizQuestions = appState.quizQuestions.filter(
        (question) => question.topic === appState.currentQuizTopic
      );
    }

    if (appState.quizIndex >= appState.filteredQuizQuestions.length) {
      appState.quizIndex = 0;
    }
  }

  function getCurrentFlashcard() {
    return appState.filteredFlashcards[appState.flashcardIndex] ?? null;
  }

  function getCurrentQuizQuestion() {
    return appState.filteredQuizQuestions[appState.quizIndex] ?? null;
  }

  function updateFlashcardButtons(card) {
    if (!card) return;

    const isFavorite = appState.favorites.includes(card.id);
    const isDifficult = appState.difficultFlashcards.includes(card.id);

    if (elements.favoriteBtn) {
      elements.favoriteBtn.textContent = isFavorite ? "Fjern favoritt" : "Lag favoritt";
    }

    if (elements.difficultBtn) {
      elements.difficultBtn.textContent = isDifficult
        ? "Fjern vanskelig"
        : "Marker som vanskelig";
    }

    if (elements.flashcardFlipBtn) {
      elements.flashcardFlipBtn.textContent = appState.isFlashcardFront ? "Vis svar" : "Vis spørsmål";
    }
  }

  function renderFlashcard() {
    const card = getCurrentFlashcard();

    if (!card) {
      elements.flashcardTag.textContent = "Ingen";
      elements.flashcardCounter.textContent = "0 / 0";
      elements.flashcardFrontTitle.textContent = "Ingen flashcards funnet";
      elements.flashcardFrontHint.textContent = "Prøv å velge et annet tema.";
      elements.flashcardBackText.textContent = "";
      updateFlashcardSideVisibility();
      return;
    }

    elements.flashcardTag.textContent = card.tag;
    elements.flashcardCounter.textContent = `${appState.flashcardIndex + 1} / ${appState.filteredFlashcards.length}`;
    elements.flashcardFrontTitle.textContent = card.question;
    elements.flashcardFrontHint.textContent = "Tenk gjennom svaret før du snur kortet.";
    elements.flashcardBackText.textContent = card.answer;

    updateFlashcardButtons(card);
    updateFlashcardSideVisibility();
  }

  function updateFlashcardSideVisibility() {
    const front = document.querySelector(".flashcard__front");
    const back = document.querySelector(".flashcard__back");

    if (!front || !back) return;

    if (appState.isFlashcardFront) {
      front.style.display = "block";
      back.style.display = "none";
    } else {
      front.style.display = "none";
      back.style.display = "block";
    }
  }

  function createQuizOption(question, optionText, optionIndex) {
    const label = document.createElement("label");
    label.className = "quiz-option";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = `quiz-question-${question.id}`;
    input.value = String(optionIndex);

    const savedAnswer = appState.quizAnswers[question.id];
    if (savedAnswer === optionIndex) {
      input.checked = true;
    }

    input.addEventListener("change", () => {
      appState.quizAnswers[question.id] = optionIndex;
      saveState();
    });

    const span = document.createElement("span");
    span.textContent = optionText;

    label.appendChild(input);
    label.appendChild(span);

    const hasBeenChecked = appState.quizCheckedQuestions[question.id];
    if (hasBeenChecked) {
      if (optionIndex === question.correctIndex) {
        label.style.borderColor = "#22c55e";
        label.style.background = "#f0fdf4";
      }

      if (
        appState.quizAnswers[question.id] === optionIndex &&
        optionIndex !== question.correctIndex
      ) {
        label.style.borderColor = "#ef4444";
        label.style.background = "#fef2f2";
      }
    }

    return label;
  }

  function renderQuiz() {
    const question = getCurrentQuizQuestion();

    if (!question) {
      elements.quizTag.textContent = "Ingen";
      elements.quizCounter.textContent = "0 / 0";
      elements.quizQuestionTitle.textContent = "Ingen quiz-spørsmål funnet";
      elements.quizOptionsContainer.innerHTML = "";
      removeQuizExplanation();
      return;
    }

    elements.quizTag.textContent = question.tag;
    elements.quizCounter.textContent = `Spørsmål ${appState.quizIndex + 1} / ${appState.filteredQuizQuestions.length}`;
    elements.quizQuestionTitle.textContent = question.question;
    elements.quizOptionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {
      const optionElement = createQuizOption(question, option, index);
      elements.quizOptionsContainer.appendChild(optionElement);
    });

    renderQuizExplanation(question);
  }

  function removeQuizExplanation() {
    const existing = document.querySelector(".quiz-explanation");
    if (existing) existing.remove();
  }

  function renderQuizExplanation(question) {
    removeQuizExplanation();

    if (!appState.quizCheckedQuestions[question.id]) return;

    const explanation = document.createElement("div");
    explanation.className = "quiz-explanation";
    explanation.style.marginTop = "18px";
    explanation.style.padding = "16px";
    explanation.style.borderRadius = "16px";
    explanation.style.border = "1px solid #dbeafe";
    explanation.style.background = "#eff6ff";

    const title = document.createElement("h4");
    title.textContent = "Forklaring";
    title.style.marginBottom = "8px";

    const text = document.createElement("p");
    text.textContent = question.explanation;
    text.style.color = "#334155";

    explanation.appendChild(title);
    explanation.appendChild(text);

    const quizCard = document.querySelector(".quiz-card");
    quizCard.appendChild(explanation);
  }

  function updateQuizStats() {
    elements.quizStatusCorrect.textContent = appState.progress.correctAnswers;
    elements.quizStatusWrong.textContent = appState.progress.wrongAnswers;
  }

  function updateProgress() {
    const totalFlashcards = appState.flashcards.length;
    const seen = Math.min(appState.progress.flashcardsSeen, totalFlashcards);
    const seenPercent = totalFlashcards === 0 ? 0 : Math.round((seen / totalFlashcards) * 100);

    const totalAnswered = appState.progress.correctAnswers + appState.progress.wrongAnswers;
    const scorePercent =
      totalAnswered === 0
        ? 0
        : Math.round((appState.progress.correctAnswers / totalAnswered) * 100);

    elements.flashcardsValue.textContent = `${seen} / ${totalFlashcards}`;
    elements.flashcardsFill.style.width = `${seenPercent}%`;

    elements.quizValue.textContent = `${scorePercent}%`;
    elements.quizFill.style.width = `${scorePercent}%`;

    const mostPracticed = findMostPracticedTopic();
    const hardestTopic = findHardestTopic();

    elements.mostPracticedValue.textContent = mostPracticed;
    elements.hardestTopicValue.textContent = hardestTopic;

    elements.statFlashcards.textContent = String(totalFlashcards);
    elements.statQuizQuestions.textContent = String(appState.quizQuestions.length);
    elements.statMastery.textContent = `${scorePercent}%`;
  }

  function findMostPracticedTopic() {
    const counts = {};

    Object.keys(appState.quizAnswers).forEach((questionId) => {
      const foundQuestion = appState.quizQuestions.find(
        (question) => question.id === Number(questionId)
      );
      if (!foundQuestion) return;
      counts[foundQuestion.topic] = (counts[foundQuestion.topic] || 0) + 1;
    });

    let bestTopic = "Ingen enda";
    let highestCount = 0;

    Object.entries(counts).forEach(([topic, count]) => {
      if (count > highestCount) {
        highestCount = count;
        bestTopic = topicLabel(topic);
      }
    });

    return bestTopic;
  }

  function findHardestTopic() {
    const wrongPerTopic = {};

    Object.keys(appState.quizCheckedQuestions).forEach((questionId) => {
      const foundQuestion = appState.quizQuestions.find(
        (question) => question.id === Number(questionId)
      );
      if (!foundQuestion) return;

      const userAnswer = appState.quizAnswers[foundQuestion.id];
      if (userAnswer !== foundQuestion.correctIndex) {
        wrongPerTopic[foundQuestion.topic] = (wrongPerTopic[foundQuestion.topic] || 0) + 1;
      }
    });

    let hardest = "Ingen enda";
    let maxWrong = 0;

    Object.entries(wrongPerTopic).forEach(([topic, count]) => {
      if (count > maxWrong) {
        maxWrong = count;
        hardest = topicLabel(topic);
      }
    });

    return hardest;
  }

  function topicLabel(topic) {
    const labels = {
      all: "Alle",
      cia: "CIA",
      crypto: "Kryptering",
      malware: "Malware",
      network: "Nettverk",
      web: "Web",
      privacy: "Personvern",
      drm: "DRM"
    };

    return labels[topic] || topic;
  }

  function markFlashcardSeen(cardId) {
    const seenKey = `seen-card-${cardId}`;
    if (!sessionStorage.getItem(seenKey)) {
      sessionStorage.setItem(seenKey, "true");
      appState.progress.flashcardsSeen += 1;
    }
  }

  function handleFlashcardNext() {
    if (appState.filteredFlashcards.length === 0) return;
    appState.flashcardIndex =
      (appState.flashcardIndex + 1) % appState.filteredFlashcards.length;
    appState.isFlashcardFront = true;

    const current = getCurrentFlashcard();
    if (current) markFlashcardSeen(current.id);

    renderFlashcard();
    updateProgress();
    saveState();
  }

  function handleFlashcardPrev() {
    if (appState.filteredFlashcards.length === 0) return;
    appState.flashcardIndex =
      (appState.flashcardIndex - 1 + appState.filteredFlashcards.length) %
      appState.filteredFlashcards.length;
    appState.isFlashcardFront = true;

    const current = getCurrentFlashcard();
    if (current) markFlashcardSeen(current.id);

    renderFlashcard();
    updateProgress();
    saveState();
  }

  function handleFlashcardFlip() {
    appState.isFlashcardFront = !appState.isFlashcardFront;
    renderFlashcard();
    saveState();
  }

  function toggleFavorite() {
    const current = getCurrentFlashcard();
    if (!current) return;

    const exists = appState.favorites.includes(current.id);

    if (exists) {
      appState.favorites = appState.favorites.filter((id) => id !== current.id);
    } else {
      appState.favorites.push(current.id);
    }

    updateFlashcardButtons(current);
    saveState();
  }

  function toggleDifficult() {
    const current = getCurrentFlashcard();
    if (!current) return;

    const exists = appState.difficultFlashcards.includes(current.id);

    if (exists) {
      appState.difficultFlashcards = appState.difficultFlashcards.filter(
        (id) => id !== current.id
      );
    } else {
      appState.difficultFlashcards.push(current.id);
    }

    updateFlashcardButtons(current);
    saveState();
  }

  function shuffleFlashcards() {
    for (let i = appState.filteredFlashcards.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [appState.filteredFlashcards[i], appState.filteredFlashcards[j]] = [
        appState.filteredFlashcards[j],
        appState.filteredFlashcards[i]
      ];
    }

    appState.flashcardIndex = 0;
    appState.isFlashcardFront = true;
    renderFlashcard();
  }

  function checkCurrentQuizAnswer() {
    const question = getCurrentQuizQuestion();
    if (!question) return;

    const selectedAnswer = appState.quizAnswers[question.id];

    if (selectedAnswer === undefined) {
      alert("Velg et svar først.");
      return;
    }

    if (!appState.quizCheckedQuestions[question.id]) {
      if (selectedAnswer === question.correctIndex) {
        appState.progress.correctAnswers += 1;
      } else {
        appState.progress.wrongAnswers += 1;
      }
    }

    appState.quizCheckedQuestions[question.id] = true;

    renderQuiz();
    updateQuizStats();
    updateProgress();
    saveState();
  }

  function handleQuizNext() {
    if (appState.filteredQuizQuestions.length === 0) return;
    appState.quizIndex =
      (appState.quizIndex + 1) % appState.filteredQuizQuestions.length;
    renderQuiz();
    saveState();
  }

  function handleQuizPrev() {
    if (appState.filteredQuizQuestions.length === 0) return;
    appState.quizIndex =
      (appState.quizIndex - 1 + appState.filteredQuizQuestions.length) %
      appState.filteredQuizQuestions.length;
    renderQuiz();
    saveState();
  }

  function wireExamButtons() {
    elements.examCards.forEach((card, index) => {
      const buttons = card.querySelectorAll("button");
      const promptData = appState.examPrompts[index];
      if (!promptData || buttons.length < 2) return;

      const hintButton = buttons[0];
      const saveButton = buttons[1];
      const textarea = card.querySelector("textarea");

      hintButton.addEventListener("click", () => {
        let helperBox = card.querySelector(".exam-helper-box");
        if (!helperBox) {
          helperBox = document.createElement("div");
          helperBox.className = "exam-helper-box";
          helperBox.style.marginTop = "14px";
          helperBox.style.padding = "16px";
          helperBox.style.borderRadius = "16px";
          helperBox.style.background = "#f8fafc";
          helperBox.style.border = "1px solid #e2e8f0";
          card.appendChild(helperBox);
        }

        helperBox.innerHTML = `
          <h4 style="margin-bottom:8px;">Hint</h4>
          <p style="margin-bottom:12px; color:#475569;">${promptData.hint}</p>
          <h4 style="margin-bottom:8px;">Forslag til struktur</h4>
          <pre style="white-space:pre-wrap; color:#334155; font-family:inherit;">${promptData.structure}</pre>
        `;
      });

      saveButton.addEventListener("click", () => {
        if (!textarea) return;

        localStorage.setItem(`exam-draft-${promptData.id}`, textarea.value);

        saveButton.textContent = "Lagret!";
        setTimeout(() => {
          saveButton.textContent = "Lagre utkast";
        }, 1200);
      });

      const savedDraft = localStorage.getItem(`exam-draft-${promptData.id}`);
      if (savedDraft && textarea) {
        textarea.value = savedDraft;
      }
    });
  }

  function handleSearch(event) {
    event.preventDefault();

    const query = elements.searchInput.value.trim().toLowerCase();
    if (!query) return;

    const matchFlashcard = appState.flashcards.find(
      (card) =>
        card.question.toLowerCase().includes(query) ||
        card.answer.toLowerCase().includes(query) ||
        card.tag.toLowerCase().includes(query)
    );

    if (matchFlashcard) {
      appState.currentFlashTopic = matchFlashcard.topic;
      if (elements.flashcardTopicSelect) {
        elements.flashcardTopicSelect.value = matchFlashcard.topic;
      }

      applyFlashcardFilter();

      const matchedIndex = appState.filteredFlashcards.findIndex(
        (card) => card.id === matchFlashcard.id
      );

      appState.flashcardIndex = matchedIndex >= 0 ? matchedIndex : 0;
      appState.isFlashcardFront = true;
      renderFlashcard();

      document.getElementById("flashcards")?.scrollIntoView({ behavior: "smooth" });
      saveState();
      return;
    }

    const matchQuiz = appState.quizQuestions.find(
      (question) =>
        question.question.toLowerCase().includes(query) ||
        question.tag.toLowerCase().includes(query) ||
        question.explanation.toLowerCase().includes(query)
    );

    if (matchQuiz) {
      appState.currentQuizTopic = matchQuiz.topic;
      if (elements.quizTopicSelect) {
        elements.quizTopicSelect.value = matchQuiz.topic;
      }

      applyQuizFilter();

      const matchedIndex = appState.filteredQuizQuestions.findIndex(
        (question) => question.id === matchQuiz.id
      );

      appState.quizIndex = matchedIndex >= 0 ? matchedIndex : 0;
      renderQuiz();

      document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" });
      saveState();
      return;
    }

    alert("Fant ingen match på søket ditt.");
  }

  function setupNavigationHighlight() {
    elements.navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        elements.navLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
      });
    });
  }

  function bindEvents() {
    if (elements.flashcardTopicSelect) {
      elements.flashcardTopicSelect.addEventListener("change", (event) => {
        appState.currentFlashTopic = event.target.value;
        appState.flashcardIndex = 0;
        appState.isFlashcardFront = true;
        applyFlashcardFilter();
        renderFlashcard();
        saveState();
      });
    }

    if (elements.quizTopicSelect) {
      elements.quizTopicSelect.addEventListener("change", (event) => {
        appState.currentQuizTopic = event.target.value;
        appState.quizIndex = 0;
        applyQuizFilter();
        renderQuiz();
        saveState();
      });
    }

    elements.flashcardPrevBtn?.addEventListener("click", handleFlashcardPrev);
    elements.flashcardFlipBtn?.addEventListener("click", handleFlashcardFlip);
    elements.flashcardNextBtn?.addEventListener("click", handleFlashcardNext);

    elements.favoriteBtn?.addEventListener("click", toggleFavorite);
    elements.difficultBtn?.addEventListener("click", toggleDifficult);
    elements.shuffleBtn?.addEventListener("click", shuffleFlashcards);

    elements.quizPrevBtn?.addEventListener("click", handleQuizPrev);
    elements.quizCheckBtn?.addEventListener("click", checkCurrentQuizAnswer);
    elements.quizNextBtn?.addEventListener("click", handleQuizNext);

    elements.searchForm?.addEventListener("submit", handleSearch);
  }

  function init() {
    loadState();

    if (elements.flashcardTopicSelect) {
      elements.flashcardTopicSelect.value = appState.currentFlashTopic;
    }

    if (elements.quizTopicSelect) {
      elements.quizTopicSelect.value = appState.currentQuizTopic;
    }

    applyFlashcardFilter();
    applyQuizFilter();

    const current = getCurrentFlashcard();
    if (current) {
      markFlashcardSeen(current.id);
    }

    renderFlashcard();
    renderQuiz();
    updateQuizStats();
    updateProgress();
    wireExamButtons();
    bindEvents();
    setupNavigationHighlight();
    saveState();
  }

  init();
});
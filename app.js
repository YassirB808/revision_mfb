(() => {
  const modules = window.COURSE_DATA;
  const moduleButtons = [...document.querySelectorAll(".module-tab")];
  const modeButtons = [...document.querySelectorAll(".mode-tab")];
  const fileList = document.getElementById("file-list");
  const content = document.getElementById("study-content");
  const savedToggle = document.getElementById("saved-toggle");
  const bookmarkButton = document.getElementById("bookmark-button");
  const searchInput = document.getElementById("file-search");
  const progressStoreKey = "studydesk-qcm-scores-v1";
  const bookmarksStoreKey = "studydesk-bookmarks-v1";
  const moduleLabels = {
    dynamique: "MODULE 1",
    methodologie: "MODULE 2",
    theorie: "MODULE 3"
  };

  let activeModule = "dynamique";
  let activeFile = modules[activeModule].files[0].id;
  let activeMode = "sheet";
  let favoritesOnly = false;
  let scores = JSON.parse(localStorage.getItem(progressStoreKey) || "{}");
  let bookmarks = JSON.parse(localStorage.getItem(bookmarksStoreKey) || "[]");
  const validFileIds = new Set(Object.values(modules).flatMap((course) => course.files.map((file) => file.id)));
  scores = Object.fromEntries(Object.entries(scores).filter(([id]) => validFileIds.has(id)));
  bookmarks = bookmarks.filter((id) => validFileIds.has(id));
  localStorage.setItem(progressStoreKey, JSON.stringify(scores));
  localStorage.setItem(bookmarksStoreKey, JSON.stringify(bookmarks));

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  const currentCourse = () => modules[activeModule];
  const currentFile = () => currentCourse().files.find((file) => file.id === activeFile);
  const isBookmarked = (id) => bookmarks.includes(id);

  function updateProgress() {
    const course = currentCourse();
    const completed = course.files.filter((file) => scores[file.id]).length;
    const percent = course.files.length ? Math.round(completed / course.files.length * 100) : 0;
    document.getElementById("module-progress").style.width = `${percent}%`;
    document.getElementById("progress-label").textContent = `${completed} / ${course.files.length} QCM terminés`;
    document.getElementById("file-count").textContent = `${course.files.length} ${course.files.length > 1 ? "documents" : "document"}`;
    document.getElementById("course-title").textContent = course.title;
    document.getElementById("course-description").textContent = course.description;
    document.getElementById("course-eyebrow").textContent = moduleLabels[activeModule];
    document.getElementById("saved-count").textContent = String(bookmarks.length);
    document.title = `${course.title} — StudyDesk`;
  }

  function renderFileList() {
    const course = currentCourse();
    const query = searchInput.value.trim().toLocaleLowerCase("fr");
    const matching = course.files.filter((file) => {
      const matchesSearch = `${file.title} ${file.source}`.toLocaleLowerCase("fr").includes(query);
      return matchesSearch && (!favoritesOnly || isBookmarked(file.id));
    });

    fileList.innerHTML = matching.length
      ? matching.map((file) => {
        const score = scores[file.id];
        return `<button class="file-link${file.id === activeFile ? " is-active" : ""}" type="button" data-file="${escapeHTML(file.id)}" aria-current="${file.id === activeFile ? "page" : "false"}">
          <span class="file-type-icon" aria-hidden="true">F</span>
          <span class="file-link-title">${escapeHTML(file.title)}</span>
          <span class="file-link-count">${score ? "✓" : `${file.quiz.length} Q`}</span>
        </button>`;
      }).join("")
      : `<p class="no-results">${favoritesOnly ? "Aucun favori dans ce module." : "Aucun document trouvé."}</p>`;

    fileList.querySelectorAll("[data-file]").forEach((button) => {
      button.addEventListener("click", () => {
        activeFile = button.dataset.file;
        render();
      });
    });
  }

  function renderSheet(file) {
    const sections = file.sections.map((section) => `<section class="sheet-section">
      <h3>${escapeHTML(section.title)}</h3>
      <ul class="point-list">${section.points.map((point) => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
    </section>`).join("");
    const notice = file.notice ? `<aside class="notice"><strong>À noter</strong><span>${escapeHTML(file.notice)}</span></aside>` : "";
    const sourceLabel = file.file.toLocaleLowerCase("fr").endsWith(".pdf") ? "Ouvrir le PDF source" : "Ouvrir le support source";

    content.innerHTML = `<div class="content-meta">
      <span class="content-tag">Fiche de révision</span>
      <span>${escapeHTML(currentCourse().title)}</span>
      <span>·</span><span>${file.quiz.length} questions de QCM</span>
      <span class="source-name">Fichier : ${escapeHTML(file.source)}${file.sourcePages ? ` · p. ${escapeHTML(file.sourcePages)}` : ""}</span>
    </div>
    <h2 class="study-title">${escapeHTML(file.title)}</h2>
    <p class="study-intro">${escapeHTML(file.intro)}</p>
    ${notice}
    ${sections}
    <a class="source-link" href="${escapeHTML(file.file)}" target="_blank" rel="noopener">${sourceLabel} <span aria-hidden="true">↗</span></a>`;
  }

  function renderDefinitions(file) {
    content.innerHTML = `<div class="content-meta"><span class="content-tag">Définitions</span><span>${escapeHTML(file.title)}</span></div>
      <h2 class="study-title">Les notions à connaître</h2>
      <div class="definition-grid">${file.definitions.map(([term, definition]) => `<article class="definition-card">
        <h3>${escapeHTML(term)}</h3><p>${escapeHTML(definition)}</p>
      </article>`).join("")}</div>`;
  }

  function formatFormula(formula) {
    return escapeHTML(formula)
      .replace(/_([A-Za-z0-9]+)/g, "<sub>$1</sub>")
      .replace(/\bKe\b/g, "K<sub>e</sub>")
      .replace(/\bKd\b/g, "K<sub>d</sub>")
      .replace(/\bKa\b/g, "K<sub>a</sub>")
      .replace(/\bRf\b/g, "R<sub>f</sub>")
      .replace(/\bRm\b/g, "R<sub>m</sub>")
      .replace(/\bD1\b/g, "D<sub>1</sub>")
      .replace(/\bP0\b/g, "P<sub>0</sub>")
      .replace(/\bI0\b/g, "I<sub>0</sub>");
  }

  function renderFormulas(file) {
    content.innerHTML = `<div class="content-meta"><span class="content-tag">Formules</span><span>${escapeHTML(file.title)}</span></div>
      <h2 class="study-title">Formules et mode d’emploi</h2>
      <div class="formula-grid">${file.formulas.map(([name, formula, meaning]) => `<article class="formula-card">
        <h3>${escapeHTML(name)}</h3><code>${formatFormula(formula)}</code><p>${escapeHTML(meaning)}</p>
      </article>`).join("")}</div>`;
  }

  function renderWrittenQuestions(file) {
    content.innerHTML = `<div class="content-meta"><span class="content-tag">Entraînement rédactionnel</span><span>${escapeHTML(file.title)}</span></div>
      <h2 class="study-title">Questions d’analyse et corrigés</h2>
      <p class="study-intro">Essaie d’abord de poser le diagnostic et de justifier tes calculs; ouvre ensuite le corrigé pour comparer.</p>
      <div class="written-question-list">${file.questions.map((item, index) => `<details class="written-question">
        <summary><span class="question-number">${index + 1}</span>${escapeHTML(item.prompt)}</summary>
        <div class="written-answer"><strong>Corrigé indicatif</strong><p>${escapeHTML(item.solution)}</p></div>
      </details>`).join("")}</div>`;
  }

  function renderSourceImages(file) {
    if (!file.images?.length) return "";
    return `<section class="visual-sources">
      <h3>Images du dossier utilisées</h3>
      <div class="visual-source-grid">${file.images.map(([path, label]) => `<a class="visual-source-card" href="${escapeHTML(path)}" target="_blank" rel="noopener">
        <img src="${escapeHTML(path)}" alt="${escapeHTML(label)}" loading="lazy">
        <span>${escapeHTML(label)}</span>
      </a>`).join("")}</div>
    </section>`;
  }

  function renderQuiz(file) {
    const prior = scores[file.id];
    const questions = file.quiz.map((item, index) => `<fieldset class="quiz-question" data-question="${index}">
      <legend><span class="question-number">${index + 1}</span>${escapeHTML(item.question)}</legend>
      <div class="options">${item.options.map((option, optionIndex) => `<label class="option">
        <input type="radio" name="answer-${index}" value="${optionIndex}">
        <span>${escapeHTML(option)}</span>
      </label>`).join("")}</div>
      <p class="answer-feedback"></p>
    </fieldset>`).join("");
    const previousResult = prior
      ? `<p class="quiz-result">Dernier résultat : ${prior.correct} / ${prior.total}</p>`
      : "";

    content.innerHTML = `<div class="content-meta">
      <span class="content-tag">QCM</span>
      <span>${escapeHTML(currentCourse().title)}</span>
      <span>·</span><span>${file.quiz.length} questions</span>
      <span class="source-name">Fichier : ${escapeHTML(file.source)}${file.sourcePages ? ` · p. ${escapeHTML(file.sourcePages)}` : ""}</span>
    </div>
    <div class="quiz-heading">
      <h2>${escapeHTML(file.title)} — QCM</h2>
      <p>Choisis une réponse par question, puis valide pour afficher le corrigé expliqué.</p>
    </div>
    <form id="quiz-form">
      ${questions}
      <div class="quiz-actions">
        <button class="primary-button" type="submit">Corriger le QCM</button>
        <button class="secondary-button" id="reset-quiz" type="button">Recommencer</button>
        <p id="quiz-result" class="quiz-result" aria-live="polite">${previousResult}</p>
      </div>
    </form>`;

    const form = document.getElementById("quiz-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const answers = file.quiz.map((_, index) => {
        const selected = form.querySelector(`input[name="answer-${index}"]:checked`);
        return selected ? Number(selected.value) : null;
      });
      const unanswered = answers.filter((answer) => answer === null).length;
      const result = document.getElementById("quiz-result");
      if (unanswered) {
        result.className = "quiz-result needs-work";
        result.textContent = `Il reste ${unanswered} question${unanswered > 1 ? "s" : ""} sans réponse.`;
        return;
      }

      let correct = 0;
      file.quiz.forEach((item, index) => {
        const fieldset = form.querySelector(`[data-question="${index}"]`);
        const isCorrect = answers[index] === item.answer;
        if (isCorrect) correct += 1;
        fieldset.classList.toggle("is-correct", isCorrect);
        fieldset.classList.toggle("is-incorrect", !isCorrect);
        fieldset.querySelector(".answer-feedback").textContent = `${isCorrect ? "Bonne réponse." : `Réponse attendue : ${item.options[item.answer]}.`} ${item.explanation}`;
      });

      scores[file.id] = { correct, total: file.quiz.length, date: new Date().toISOString() };
      localStorage.setItem(progressStoreKey, JSON.stringify(scores));
      const percentage = Math.round(correct / file.quiz.length * 100);
      result.className = `quiz-result ${percentage >= 70 ? "good" : "needs-work"}`;
      result.textContent = `Résultat : ${correct} / ${file.quiz.length} (${percentage} %). ${percentage >= 70 ? "Bien joué !" : "Relis les explications et retente le QCM."}`;
      updateProgress();
      renderFileList();
      updateBookmarkButton();
    });

    document.getElementById("reset-quiz").addEventListener("click", () => {
      form.reset();
      form.querySelectorAll(".quiz-question").forEach((fieldset) => {
        fieldset.classList.remove("is-correct", "is-incorrect");
        fieldset.querySelector(".answer-feedback").textContent = "";
      });
      const result = document.getElementById("quiz-result");
      result.className = "quiz-result";
      result.textContent = "";
    });
  }

  function updateBookmarkButton() {
    const bookmarked = isBookmarked(activeFile);
    bookmarkButton.setAttribute("aria-pressed", String(bookmarked));
    bookmarkButton.setAttribute("aria-label", bookmarked ? "Retirer des favoris" : "Ajouter aux favoris");
    bookmarkButton.textContent = bookmarked ? "♥" : "♡";
    savedToggle.setAttribute("aria-pressed", String(favoritesOnly));
  }

  function render() {
    updateProgress();
    renderFileList();
    const file = currentFile();
    const availableModes = new Set(["sheet", "quiz"]);
    if (file.questions?.length) availableModes.add("questions");
    if (file.definitions?.length) availableModes.add("definitions");
    if (file.formulas?.length) availableModes.add("formulas");
    if (!availableModes.has(activeMode)) activeMode = "sheet";
    modeButtons.forEach((button) => {
      const available = availableModes.has(button.dataset.mode);
      const selected = button.dataset.mode === activeMode;
      button.hidden = !available;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
    if (activeMode === "sheet") renderSheet(file);
    else if (activeMode === "questions") renderWrittenQuestions(file);
    else if (activeMode === "definitions") renderDefinitions(file);
    else if (activeMode === "formulas") renderFormulas(file);
    else renderQuiz(file);
    content.insertAdjacentHTML("beforeend", renderSourceImages(file));
    updateBookmarkButton();
  }

  moduleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeModule = button.dataset.module;
      activeFile = currentCourse().files[0].id;
      activeMode = "sheet";
      favoritesOnly = false;
      searchInput.value = "";
      moduleButtons.forEach((tab) => tab.classList.toggle("is-active", tab === button));
      render();
    });
  });

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeMode = button.dataset.mode;
      render();
    });
  });

  bookmarkButton.addEventListener("click", () => {
    bookmarks = isBookmarked(activeFile)
      ? bookmarks.filter((id) => id !== activeFile)
      : [...bookmarks, activeFile];
    localStorage.setItem(bookmarksStoreKey, JSON.stringify(bookmarks));
    render();
  });

  savedToggle.addEventListener("click", () => {
    favoritesOnly = !favoritesOnly;
    if (favoritesOnly && !isBookmarked(activeFile)) {
      const firstFavorite = currentCourse().files.find((file) => isBookmarked(file.id));
      if (firstFavorite) activeFile = firstFavorite.id;
    }
    render();
  });

  searchInput.addEventListener("input", renderFileList);
  render();
})();

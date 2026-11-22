const menuButton = document.querySelector(".nav-toggle");
const navigation = document.querySelector(".site-nav");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (menuButton && navigation) {
  const mobileNavigation = window.matchMedia("(max-width: 640px)");
  const menuLabel = menuButton.querySelector(".nav-toggle-label");

  const setMenuOpen = (isOpen) => {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    navigation.classList.toggle("is-open", isOpen);
    if (menuLabel) {
      menuLabel.textContent = isOpen ? "Close" : "Menu";
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (!mobileNavigation.matches) {
      closeMenu();
    }
  });
}

const focusWord = document.querySelector("#focus-word");

if (focusWord && !prefersReducedMotion) {
  const focusAreas = ["team documentation", "Hour of Code", "robotics"];
  let wordIndex = 0;
  let characterIndex = focusAreas[wordIndex].length;
  let deleting = true;

  const typeNextCharacter = () => {
    const word = focusAreas[wordIndex];

    if (deleting) {
      if (characterIndex <= 1) {
        wordIndex = (wordIndex + 1) % focusAreas.length;
        characterIndex = 1;
        deleting = false;
        focusWord.textContent = focusAreas[wordIndex].slice(0, characterIndex);
        window.setTimeout(typeNextCharacter, 76);
        return;
      }

      characterIndex -= 1;
      focusWord.textContent = word.slice(0, characterIndex);
      window.setTimeout(typeNextCharacter, 42);
      return;
    }

    const nextWord = focusAreas[wordIndex];
    characterIndex += 1;
    focusWord.textContent = nextWord.slice(0, characterIndex);
    if (characterIndex === nextWord.length) {
      deleting = true;
      window.setTimeout(typeNextCharacter, 1400);
      return;
    }
    window.setTimeout(typeNextCharacter, 76);
  };

  window.setTimeout(typeNextCharacter, 1400);
}

const tiltCards = document.querySelectorAll("[data-tilt]");
const supportsPointerTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (supportsPointerTilt && !prefersReducedMotion) {
  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const pointerX = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
      const pointerY = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));

      card.style.setProperty("--tilt-x", `${((0.5 - pointerY) * 8).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${((pointerX - 0.5) * 8).toFixed(2)}deg`);
      card.style.setProperty("--glow-x", `${(pointerX * 100).toFixed(1)}%`);
      card.style.setProperty("--glow-y", `${(pointerY * 100).toFixed(1)}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--glow-x", "50%");
      card.style.setProperty("--glow-y", "50%");
    });
  });
}

const checkpointButtons = Array.from(document.querySelectorAll(".quest-badge"));
const questXp = document.querySelector("#quest-xp");
const questProgress = document.querySelector("#quest-progress");
const resetQuestButton = document.querySelector(".badge-reset");

if (checkpointButtons.length > 0) {
  const progressFill = questProgress?.querySelector(".progress-fill");
  if (!questXp || !questProgress || !progressFill || !resetQuestButton) {
    throw new Error("Quest progress elements are missing from the About page.");
  }

  const checkpointDetails = checkpointButtons.map((button) => {
    const detailId = button.getAttribute("aria-controls");
    const details = detailId ? document.getElementById(detailId) : null;
    if (!details) {
      throw new Error("A quest checkpoint is missing its detail panel.");
    }
    return details;
  });

  const updateQuestProgress = () => {
    const earnedXp = checkpointButtons.reduce(
      (total, button) =>
        button.getAttribute("aria-expanded") === "true"
          ? total + Number(button.dataset.xp)
          : total,
      0
    );
    const maxXp = checkpointButtons.reduce(
      (total, button) => total + Number(button.dataset.xp),
      0
    );
    const unlockedCount = checkpointButtons.filter(
      (button) => button.getAttribute("aria-expanded") === "true"
    ).length;

    questXp.textContent = `${earnedXp} / ${maxXp} XP`;
    questProgress.setAttribute("aria-valuemax", String(maxXp));
    questProgress.setAttribute("aria-valuenow", String(earnedXp));
    questProgress.setAttribute(
      "aria-valuetext",
      `${unlockedCount} of ${checkpointButtons.length} checkpoints unlocked`
    );
    progressFill.style.width = `${(earnedXp / maxXp) * 100}%`;
    resetQuestButton.disabled = earnedXp === 0;
  };

  const setCheckpointUnlocked = (button, details, isUnlocked) => {
    button.setAttribute("aria-expanded", String(isUnlocked));
    button.classList.toggle("is-unlocked", isUnlocked);
    button.closest(".milestone-card").classList.toggle("is-unlocked", isUnlocked);
    details.hidden = !isUnlocked;
    button.querySelector(".badge-front").setAttribute("aria-hidden", String(isUnlocked));
    button.querySelector(".badge-back").setAttribute("aria-hidden", String(!isUnlocked));
  };

  checkpointButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      const isUnlocked = button.getAttribute("aria-expanded") === "true";
      setCheckpointUnlocked(button, checkpointDetails[index], !isUnlocked);
      updateQuestProgress();
    });
  });

  resetQuestButton.addEventListener("click", () => {
    checkpointButtons.forEach((button, index) => {
      setCheckpointUnlocked(button, checkpointDetails[index], false);
    });
    updateQuestProgress();
  });
  updateQuestProgress();
}

const quizPlay = document.querySelector("#quiz-play");

if (quizPlay) {
  const quizComplete = document.querySelector("#quiz-complete");
  const quizQuestion = document.querySelector("#quiz-question");
  const quizCounter = document.querySelector("#quiz-counter");
  const quizFeedback = document.querySelector("#quiz-feedback");
  const quizNext = document.querySelector("#quiz-next");
  const quizRestart = document.querySelector("#quiz-restart");
  const quizResult = document.querySelector("#quiz-result");
  const quizAnswers = Array.from(document.querySelectorAll(".quiz-answer"));
  const questions = [
    {
      prompt: "What score did Aisha earn on the DIM exam?",
      answers: ["678.3 points", "687.3 points", "638.7 points"],
      correctIndex: 0,
    },
    {
      prompt: "Which university has Aisha been admitted to?",
      answers: ["ADA University", "SITE University", "Robotics University"],
      correctIndex: 0,
    },
    {
      prompt: "Which course is called Computing & Coding?",
      answers: ["Hour of Code", "SITE 1101", "Robotics"],
      correctIndex: 1,
    },
  ];

  if (
    !quizComplete ||
    !quizQuestion ||
    !quizCounter ||
    !quizFeedback ||
    !quizNext ||
    !quizRestart ||
    !quizResult ||
    quizAnswers.length !== 3
  ) {
    throw new Error("The Know Aisha quiz is missing required page elements.");
  }

  let questionIndex = 0;
  let score = 0;

  const renderQuestion = () => {
    const question = questions[questionIndex];
    quizQuestion.textContent = question.prompt;
    quizCounter.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
    quizFeedback.textContent = "";
    quizFeedback.className = "quiz-feedback";
    quizNext.hidden = true;
    quizNext.textContent = questionIndex === questions.length - 1
      ? "See my score"
      : "Next question";

    quizAnswers.forEach((button, index) => {
      button.textContent = question.answers[index];
      button.dataset.correct = String(index === question.correctIndex);
      button.disabled = false;
      button.setAttribute("aria-pressed", "false");
      button.classList.remove("is-correct", "is-incorrect");
    });
  };

  quizAnswers.forEach((button) => {
    button.addEventListener("click", () => {
      const isCorrect = button.dataset.correct === "true";
      if (isCorrect) {
        score += 1;
      }

      quizAnswers.forEach((answer) => {
        answer.disabled = true;
        answer.setAttribute("aria-pressed", String(answer === button));
        if (answer.dataset.correct === "true") {
          answer.classList.add("is-correct");
        }
      });
      if (!isCorrect) {
        button.classList.add("is-incorrect");
      }

      quizFeedback.textContent = isCorrect
        ? "Correct! Nice work."
        : `Not quite. The answer is ${questions[questionIndex].answers[questions[questionIndex].correctIndex]}.`;
      quizFeedback.classList.add(isCorrect ? "is-correct" : "is-incorrect");
      quizNext.hidden = false;
    });
  });

  quizNext.addEventListener("click", () => {
    questionIndex += 1;
    if (questionIndex < questions.length) {
      renderQuestion();
      quizQuestion.focus();
      return;
    }

    quizPlay.hidden = true;
    quizComplete.hidden = false;
    quizResult.textContent =
      `Quest complete! You scored ${score} out of ${questions.length}. Thanks for getting to know Aisha!`;
    quizRestart.focus();
  });

  quizRestart.addEventListener("click", () => {
    questionIndex = 0;
    score = 0;
    quizComplete.hidden = true;
    quizPlay.hidden = false;
    renderQuestion();
    quizQuestion.focus();
  });
}

if (
  "IntersectionObserver" in window &&
  !prefersReducedMotion
) {
  const revealTargets = document.querySelectorAll(
    "main > section, .project-card, .milestone"
  );
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
  );

  revealTargets.forEach((element, index) => {
    element.classList.add("scroll-reveal");
    element.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
    revealObserver.observe(element);
  });
}

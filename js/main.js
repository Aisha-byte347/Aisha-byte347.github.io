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

const badgeButtons = Array.from(document.querySelectorAll(".badge-button"));
const badgeCount = document.querySelector("#badge-count");
const badgeProgress = document.querySelector("#badge-progress");
const resetBadgesButton = document.querySelector(".badge-reset");

if (badgeButtons.length > 0 && badgeCount && badgeProgress && resetBadgesButton) {
  const updateBadgeProgress = () => {
    const unlockedCount = badgeButtons.filter(
      (button) => button.getAttribute("aria-pressed") === "true"
    ).length;

    badgeCount.textContent = `${unlockedCount} of ${badgeButtons.length}`;
    badgeProgress.setAttribute("aria-valuenow", String(unlockedCount));
    badgeProgress.querySelector(".progress-fill").style.width =
      `${(unlockedCount / badgeButtons.length) * 100}%`;
    resetBadgesButton.disabled = unlockedCount === 0;
  };

  badgeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const isUnlocked = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!isUnlocked));
      button.classList.toggle("is-unlocked", !isUnlocked);
      button.querySelector(".badge-button-label").textContent = isUnlocked
        ? "Unlock badge"
        : "Badge unlocked";
      updateBadgeProgress();
    });
  });

  resetBadgesButton.addEventListener("click", () => {
    badgeButtons.forEach((button) => {
      button.setAttribute("aria-pressed", "false");
      button.classList.remove("is-unlocked");
      button.querySelector(".badge-button-label").textContent = "Unlock badge";
    });
    updateBadgeProgress();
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

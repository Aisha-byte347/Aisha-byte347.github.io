const menuButton = document.querySelector(".nav-toggle");
const navigation = document.querySelector(".site-nav");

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
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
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

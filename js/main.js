const menuButton = document.querySelector(".nav-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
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

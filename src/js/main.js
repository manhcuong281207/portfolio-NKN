import { initIntro } from "./components/intro.js";
import { renderNavbar } from "./components/navbar.js";
import { renderFooter } from "./components/footer.js";
import { renderBackToTop } from "./components/back-to-top.js";
import { renderScrollProgress } from "./components/scroll-progress.js";
import { renderHero } from "./sections/hero.js";
import { renderAbout } from "./sections/about.js";
import { renderSkills } from "./sections/skills.js";
import { renderJourney } from "./sections/journey.js";
import { renderProjects } from "./sections/projects.js";
import { renderGoals } from "./sections/goals.js";
import { renderReflection } from "./sections/reflection.js";
import { renderContact } from "./sections/contact.js";
import { observeActiveSection, observeReveals } from "./utils/observer.js";
import { createSectionSeam } from "./utils/dom.js";
import { getProjectPageUrl } from "./utils/project-detail.js";

function redirectLegacyProjectHash() {
  const match = window.location.hash.match(/^#project=([a-zA-Z0-9_-]+)$/);
  if (!match) return false;
  window.location.replace(getProjectPageUrl(match[1]));
  return true;
}

function applySectionSeams() {
  const seams = [
    { selector: "#about", fromColor: "#FFF9F5", variant: 0, ornament: "sparkles" },
    { selector: "#skills", fromColor: "#FFFFFF", variant: 1, ornament: "heart" },
    { selector: "#journey", fromColor: "#F7E7ED", variant: 0, ornament: "sparkles" },
    { selector: "#projects", fromColor: "#FFFFFF", variant: 1, ornament: "heart" },
    { selector: "#goals", fromColor: "#FDF4EE", variant: 0, ornament: "sparkles" },
    { selector: "#reflection", fromColor: "#F7E7ED", variant: 1, ornament: "heart" },
    { selector: "#contact", fromColor: "#FFFFFF", variant: 0, ornament: "sparkles" },
    { selector: "#site-footer", fromColor: "#F7E7ED", variant: 1, ornament: "heart" },
  ];

  for (const seam of seams) {
    const target = document.querySelector(seam.selector);
    if (!target) continue;
    target.prepend(createSectionSeam(seam));
  }
}

function initApp() {
  if (redirectLegacyProjectHash()) return;
  document.documentElement.classList.add("js-motion");

  initIntro();
  const navLinks = renderNavbar();
  renderScrollProgress();
  renderHero();
  renderAbout();
  renderSkills();
  renderJourney();
  renderProjects();
  renderGoals();
  renderReflection();
  renderContact();
  renderFooter();
  applySectionSeams();
  renderBackToTop();

  const sections = document.querySelectorAll("main > section[id]");
  observeReveals(document);
  observeActiveSection({ links: navLinks, sections });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

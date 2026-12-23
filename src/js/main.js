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

function initApp() {
  document.documentElement.classList.add("js-motion");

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

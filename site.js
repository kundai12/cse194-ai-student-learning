for (const lab of document.querySelectorAll("[data-lab]")) {
  const labChoices = lab.querySelector("[data-lab-choices]");
  const examples = [...lab.querySelectorAll("[data-move]")];
  const labStatus = lab.querySelector("[data-lab-status]");

  function showExample() {
    const selected = labChoices.querySelector("input:checked").value;
    for (const example of examples) {
      example.hidden = example.dataset.move !== selected;
    }
    const heading = examples.find(example => !example.hidden).querySelector("h4");
    labStatus.textContent = "Showing example: " + heading.textContent;
  }

  showExample();
  labChoices.hidden = false;
  labChoices.addEventListener("change", showExample);
}

document.querySelectorAll("[data-tabs]").forEach((tabs) => {
  const buttons = [...tabs.querySelectorAll(".tab-btn")];
  const panels = [...tabs.querySelectorAll("[data-tab]")];

  const activate = (target) => {
    buttons.forEach((btn) => {
      const on = btn === target;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", on);
      btn.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p) => (p.hidden = p.dataset.tab !== target.dataset.target));
  };

  buttons.forEach((btn, i) => {
    btn.onclick = () => activate(btn);
    btn.onkeydown = (e) => {
      const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: buttons.length - 1 };
      if (!(e.key in map)) return;
      e.preventDefault();
      const next = buttons[(map[e.key] + buttons.length) % buttons.length];
      next.focus();
      activate(next);
    };
  });
});

document.querySelectorAll("[data-lab]").forEach((lab) => {
  const choices = lab.querySelector("[data-lab-choices]");
  if (!choices) return;
  choices.hidden = false;

  const update = () => {
    const checked = choices.querySelector("input:checked");
    lab.querySelectorAll("[data-move]").forEach((el) => (el.hidden = el.dataset.move !== checked.value));
    lab.querySelector("[data-lab-status]").textContent = `Showing: ${checked.parentElement.textContent.trim()}`;
  };

  choices.onchange = update;
  update();
});


const evidenceFilter = document.querySelector("#evidence-filter");

if (evidenceFilter) {
  const findings = [...document.querySelectorAll("[data-evidence]")];
  const groups = document.querySelectorAll("[data-evidence-group]");
  const filterStatus = document.querySelector("#filter-status");

  function filterEvidence() {
    const selected = evidenceFilter.value;
    for (const finding of findings) {
      finding.hidden = selected !== "all" && finding.dataset.evidence !== selected;
    }
    for (const group of groups) {
      group.hidden = !group.querySelector("[data-evidence]:not([hidden])");
    }
    const visibleCount = findings.filter(finding => !finding.hidden).length;
    filterStatus.textContent = "Showing " + visibleCount + " of " + findings.length + " findings.";
  }

  filterEvidence();
  evidenceFilter.closest("fieldset").hidden = false;
  evidenceFilter.addEventListener("change", filterEvidence);
}

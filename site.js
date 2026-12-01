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

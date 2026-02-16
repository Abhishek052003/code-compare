let programs = [];

async function loadProgram() {
  const response = await fetch("data/programs.json");
  programs = await response.json();

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  console.log("Programs loaded:", programs);
  console.log("Slug:", slug);

  const program = programs.find(p => p.slug === slug);

  if (!program) {
    document.body.innerHTML = "<h2>Program Not Found</h2>";
    return;
  }

  renderProgram(program);
}

function renderProgram(program) {
  document.getElementById("programTitle").textContent = program.title;
  document.getElementById("programCategory").textContent = 
    `${program.category} | ${program.difficulty}`;

  renderConcept(program);
  renderAlgorithm(program);
  renderCode(program);
  renderCompare(program);
}

function renderConcept(program) {
  const section = document.getElementById("conceptSection");

  section.innerHTML = `
    <div class="section-box">
      <h2>Concept</h2>
      <p><strong>What:</strong> ${program.concept.what}</p>
      <p><strong>Why:</strong> ${program.concept.why}</p>
      <p><strong>Example:</strong> ${program.concept.real_world_example}</p>
    </div>
  `;
}

function renderAlgorithm(program) {
  const section = document.getElementById("algorithmSection");

  const steps = program.algorithm.map(step => `<li>${step}</li>`).join("");

  section.innerHTML = `
    <div class="section-box">
      <h2>Algorithm</h2>
      <ol>${steps}</ol>
    </div>
  `;
}

function renderCode(program) {
  const section = document.getElementById("codeSection");

  section.innerHTML = `<h2>Code Implementations</h2>`;

  program.languages.forEach(lang => {
    const codeHTML = `
      <div class="section-box">
        <h3>${lang.name}</h3>
        <div class="code-block">
          <button class="copy-btn">Copy</button>
          <pre>${lang.code}</pre>
        </div>
        <p><strong>Time Complexity:</strong> ${lang.time_complexity}</p>
        <p><strong>Space Complexity:</strong> ${lang.space_complexity}</p>
      </div>
    `;

    section.innerHTML += codeHTML;
  });

  activateCopyButtons();
}

function activateCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach(button => {
    button.addEventListener("click", function () {
      const code = this.nextElementSibling.innerText;
      navigator.clipboard.writeText(code);
      this.textContent = "Copied!";
      setTimeout(() => this.textContent = "Copy", 2000);
    });
  });
}

function renderCompare(program) {
  const section = document.getElementById("compareSection");

  const languageOptions = program.languages
    .map(lang => `<option value="${lang.name}">${lang.name}</option>`)
    .join("");

  section.innerHTML = `
    <div class="section-box">
      <h2>Compare Languages</h2>
      <select id="lang1">${languageOptions}</select>
      <select id="lang2">${languageOptions}</select>
      <button id="compareBtn">Compare</button>
      <div id="compareResult"></div>
    </div>
  `;

  document.getElementById("compareBtn").addEventListener("click", () => {
    const l1 = document.getElementById("lang1").value;
    const l2 = document.getElementById("lang2").value;

    if (l1 === l2) {
      alert("Select two different languages.");
      return;
    }

    const langA = program.languages.find(l => l.name === l1);
    const langB = program.languages.find(l => l.name === l2);

    document.getElementById("compareResult").innerHTML = `
      <h3>${l1} vs ${l2}</h3>
      <table border="1" cellpadding="10">
        <tr>
          <th>Feature</th>
          <th>${l1}</th>
          <th>${l2}</th>
        </tr>
        <tr>
          <td>Time Complexity</td>
          <td>${langA.time_complexity}</td>
          <td>${langB.time_complexity}</td>
        </tr>
        <tr>
          <td>Space Complexity</td>
          <td>${langA.space_complexity}</td>
          <td>${langB.space_complexity}</td>
        </tr>
      </table>
    `;
  });
}

loadProgram();

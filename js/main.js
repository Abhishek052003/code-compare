let programs = [];

const container = document.getElementById("programsContainer");
const searchInput = document.getElementById("searchInput");
const difficultyFilter = document.getElementById("difficultyFilter");
const categoryFilter = document.getElementById("categoryFilter");

async function loadPrograms() {
  const response = await fetch("./data/programs.json");
  programs = await response.json();

  populateCategories();
  renderPrograms(programs);
}

function populateCategories() {
  const categories = [...new Set(programs.map(p => p.category))];

  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

function renderPrograms(data) {
  container.innerHTML = "";

  data.forEach(program => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${program.title}</h3>
      <p>${program.short_description}</p>
      <span class="badge ${program.difficulty.toLowerCase()}">
        ${program.difficulty}
      </span>
    `;

    card.addEventListener("click", () => {
      window.location.href = `program.html?slug=${program.slug}`;
    });

    container.appendChild(card);
  });
}

function applyFilters() {
  let filtered = programs;

  const searchTerm = searchInput.value.toLowerCase();
  const difficulty = difficultyFilter.value;
  const category = categoryFilter.value;

  if (searchTerm) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(searchTerm)
    );
  }

  if (difficulty) {
    filtered = filtered.filter(p =>
      p.difficulty === difficulty
    );
  }

  if (category) {
    filtered = filtered.filter(p =>
      p.category === category
    );
  }

  renderPrograms(filtered);
}

searchInput.addEventListener("input", applyFilters);
difficultyFilter.addEventListener("change", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

loadPrograms();

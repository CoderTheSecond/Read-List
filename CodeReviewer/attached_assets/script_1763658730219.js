// === Smooth Scroll ===
function smoothScrollSetup() {
  document.querySelectorAll('.sidebar nav a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      document.querySelector(link.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
}

// === Load Data ===
async function loadData() {
  const res = await fetch('data.json');
  const data = await res.json();
  renderData(data);
  applyTags();
  smoothScrollSetup();
  setupSearch();
  setupCategoryToggle();
  setupAddEntryButton(data); // <-- THIS WAS ADDED
}

// === Render from JSON ===
function renderData(data) {
  const sidebar = document.getElementById('sidebarLinks');
  const content = document.getElementById('content');

  for (const [category, entries] of Object.entries(data)) {
    // Sidebar link
    const link = document.createElement('a');
    link.href = `#${category}`;
    link.textContent = toTitle(category);
    sidebar.appendChild(link);

    // Main section
    const section = document.createElement('section');
    section.classList.add('category');
    section.id = category;

    const header = document.createElement('h2');
    header.classList.add('category-header');
    header.textContent = toTitle(category);
    section.appendChild(header);

    const div = document.createElement('div');
    div.classList.add('content');

    entries.forEach(item => {
      const details = document.createElement('details');
      details.setAttribute('data-tags', item.tags.join(', '));

      const summary = document.createElement('summary');
      summary.textContent = item.title;

      const p = document.createElement('p');
      p.textContent = item.desc;

      details.appendChild(summary);
      details.appendChild(p);
      div.appendChild(details);
    });

    section.appendChild(div);
    content.appendChild(section);
  }
}

function toTitle(str) {
  return str.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());
}

// === Search ===
function setupSearch() {
  const searchBar = document.getElementById("searchBar");
  searchBar.addEventListener("input", () => {
    const term = searchBar.value.toLowerCase();
    document.querySelectorAll("details").forEach(d => {
      const text = d.querySelector("summary").textContent.toLowerCase();
      d.style.display = text.includes(term) ? "block" : "none";
    });
  });
}

// === Collapsible Categories ===
function setupCategoryToggle() {
  document.querySelectorAll(".category-header").forEach(header => {
    header.addEventListener("click", () => {
      const section = header.parentElement;
      section.classList.toggle("collapsed");
    });
  });
}

// === Tag Colors ===
const tagColors = {
  "action": "#ff4b4b",
  "adventure": "#ff944b",
  "fantasy": "#b347ff",
  "sci-fi": "#4bb8ff",
  "romance": "#ff66b2",
  "slice of life": "#91ff91",
  "horror": "#ff4040",
  "mystery": "#e0e05a",
  "psychological": "#9f4fff",
  "comedy": "#ffff7a",
  "drama": "#ff9a76",
  "political": "#ffaa00",
  "dark fantasy": "#5a2d91",
  "superhero": "#008cff",
  "gothic":"#a88fff"
};

// === Add Colored Tags on Expand ===
function applyTags() {
  document.querySelectorAll("details").forEach(details => {
    const tagsString = details.getAttribute("data-tags");
    if (!tagsString) return;

    const tags = tagsString.split(",").map(t => t.trim());
    const tagContainer = document.createElement("div");
    tagContainer.classList.add("tag-container");

    tags.forEach(tag => {
      const span = document.createElement("span");
      span.classList.add("tag");
      span.textContent = tag;
      span.style.backgroundColor = tagColors[tag.toLowerCase()] || "#6a5acd";
      tagContainer.appendChild(span);
    });

    details.addEventListener("toggle", () => {
      if (details.open && !details.querySelector(".tag-container")) {
        const summary = details.querySelector("summary");
        summary.before(tagContainer);
      }
    });
  });
}

loadData();

// === Floating Button Modal Setup ===
function setupAddEntryButton(data) {
  const addBtn = document.getElementById("addBtn");
  const modal = document.getElementById("modal");
  const categorySelect = document.getElementById("categorySelect");
  const cancelEntry = document.getElementById("cancelEntry");
  const saveEntry = document.getElementById("saveEntry");

  // Populate dropdown with categories
  Object.keys(data).forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = toTitle(cat);
    categorySelect.appendChild(option);
  });

  addBtn.addEventListener("click", () => modal.classList.remove("hidden"));
  cancelEntry.addEventListener("click", () => {
    modal.classList.add("hidden");
    clearForm();
  });

  saveEntry.addEventListener("click", () => {
    const category = categorySelect.value;
    const title = document.getElementById("newTitle").value.trim();
    const desc = document.getElementById("newDesc").value.trim();
    const tags = document.getElementById("newTags").value.split(",").map(t => t.trim()).filter(Boolean);

    if (!title || !desc || tags.length === 0) {
      alert("Please fill in all fields.");
      return;
    }

    const newEntry = { title, desc, tags };
    data[category].push(newEntry);

    localStorage.setItem("myReadList", JSON.stringify(data));

    // Re-render that category only
    renderSingleEntry(category, newEntry);

    modal.classList.add("hidden");
    clearForm();
  });

  function clearForm() {
    document.getElementById("newTitle").value = "";
    document.getElementById("newDesc").value = "";
    document.getElementById("newTags").value = "";
  }
}

function renderSingleEntry(category, item) {
  const section = document.getElementById(category);
  const container = section.querySelector(".content");

  const details = document.createElement("details");
  details.setAttribute("data-tags", item.tags.join(", "));

  const summary = document.createElement("summary");
  summary.textContent = item.title;

  const p = document.createElement("p");
  p.textContent = item.desc;

  details.appendChild(summary);
  details.appendChild(p);
  container.appendChild(details);

  // Re-apply tag behavior
  const tags = item.tags.map(t => t.trim());
  const tagContainer = document.createElement("div");
  tagContainer.classList.add("tag-container");

  tags.forEach(tag => {
    const span = document.createElement("span");
    span.classList.add("tag");
    span.textContent = tag;
    span.style.backgroundColor = tagColors[tag.toLowerCase()] || "#6a5acd";
    tagContainer.appendChild(span);
  });

  details.addEventListener("toggle", () => {
    if (details.open && !details.querySelector(".tag-container")) {
      const summary = details.querySelector("summary");
      summary.before(tagContainer);
    }
  });
}




// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Sam's Campus Cafe";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Hide or show the welcome note and update the button.
function toggleNote() {
  const hidden = note.classList.toggle("d-none");
  noteBtn.textContent = hidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!hidden));
}

noteBtn.addEventListener("click", toggleNote);

const themeBtn = document.querySelector("#themeBtn");
const root = document.documentElement;

// Switch the page between light and dark mode.
function toggleTheme() {
  const isDark = root.getAttribute("data-bs-theme") === "dark";
  root.setAttribute("data-bs-theme", isDark ? "light" : "dark");
  themeBtn.textContent = isDark ? "Dark mode" : "Light mode";
  themeBtn.setAttribute("aria-pressed", String(!isDark));
}

themeBtn.addEventListener("click", toggleTheme);

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const savedIds = new Set();

// Return Free, Under $5, or the dollar price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  }
  if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}

// Return the HTML for one menu card.
function cardHTML(item) {
  const saved = savedIds.has(item.id);
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">${item.title}</h2>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button" class="save-btn btn-solid theme-primary${saved ? " is-saved" : ""}" data-id="${item.id}" aria-pressed="${saved ? "true" : "false"}">${saved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </div>`;
}

// Draw the menu cards from an array.
function drawCards(list) {
  tourList.innerHTML = list.map(cardHTML).join("");
}

// Toggle a Save button and update how many items are saved.
function onTourListClick(event) {
  const button = event.target.closest(".save-btn");
  if (!button) {
    return;
  }
  const id = Number(button.dataset.id);
  const saved = button.classList.toggle("is-saved");
  if (saved) {
    savedIds.add(id);
  } else {
    savedIds.delete(id);
  }
  button.textContent = saved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(saved));
  savedCount.textContent = String(savedIds.size);
}

tourList.addEventListener("click", onTourListClick);

// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.
// - One update() function: filter the items, draw them, update #count.
// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
// - #searchBox (input event) sets query. Ignore capital letters.
// - #count shows "Showing 3 of 8 items". If nothing matches, show a message.

let activeCategory = "All";
let query = "";

const count = document.querySelector("#count");
const searchBox = document.querySelector("#searchBox");
const filterButtons = document.querySelectorAll(".filter-btn");

// Filter the menu by category and title, then redraw the cards and the count.
function update() {
  const shown = items.filter((item) => {
    const categoryMatches = activeCategory === "All" || item.category === activeCategory;
    const titleMatches = item.title.toLowerCase().includes(query.toLowerCase());
    return categoryMatches && titleMatches;
  });

  drawCards(shown);

  if (shown.length === 0) {
    count.textContent = "No items match your search.";
  } else {
    count.textContent = `Showing ${shown.length} of ${items.length} items`;
  }
}

// Set the active category and redraw the matching cards.
function onFilterClick(event) {
  const button = event.target.closest(".filter-btn");
  if (!button) {
    return;
  }
  activeCategory = button.dataset.category;
  filterButtons.forEach((filterButton) => {
    const active = filterButton === button;
    filterButton.classList.toggle("is-active", active);
    filterButton.setAttribute("aria-pressed", String(active));
  });
  update();
}

document.querySelector("#filters").addEventListener("click", onFilterClick);

// Search titles as the visitor types, ignoring capital letters.
searchBox.addEventListener("input", () => {
  query = searchBox.value;
  update();
});

update();

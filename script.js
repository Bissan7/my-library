// ---------- 1. Grab the elements ----------
const titleInput = document.getElementById("title-input");
const typeSelect = document.getElementById("type");
const addBtn = document.getElementById("add-btn");
const search = document.getElementById("search");
const list = document.getElementById("list");
const completedList = document.getElementById("completed-list");
const trashBtn = document.getElementById("trash-btn");
const trashPanel = document.getElementById("trash-panel");
const trashList = document.getElementById("trash-list");
const btnFilter = document.querySelectorAll("[data-filter]");

let currentFilter = "all";
let searchText = "";
const TRASH_DAYS = 10;

// ---------- 2. Open and close the trash ----------
trashBtn.addEventListener("click", () => {
  trashPanel.hidden = !trashPanel.hidden;
});

// ---------- 3. The Item class ----------
class Item {
  constructor(type, title) {
    this.type = type;
    this.title = title;
    this.id = Date.now();
    this.done = false;
    this.deletedAt = null;
    this.rating = null;
    this.notes = "";
  }

  toggle() {
    this.done = !this.done;
  }

  moveToTrash() {
    this.deletedAt = Date.now();
  }

  restore() {
    this.deletedAt = null;
  }
}

let items = [];

// ---------- 4. Show the main lists ----------
function render() {
  list.innerHTML = "";
  completedList.innerHTML = "";

  items.forEach(item => {
    // Deleted items are shown only in the trash
    if (item.deletedAt !== null) {
      return;
    }

    // Filter and search apply only to the To do list
    if (!item.done) {
      if (currentFilter !== "all" && item.type !== currentFilter) {
        return;
      }
      if (!item.title.toLowerCase().includes(searchText)) {
        return;
      }
    }

    const li = document.createElement("li");

    const titleSpan = document.createElement("span");
    titleSpan.textContent = item.title;

    const typeSpan = document.createElement("span");
    typeSpan.textContent = item.type;

    li.appendChild(titleSpan);
    li.appendChild(typeSpan);

    const toggleBtn = document.createElement("button");
    if (item.done) {
      toggleBtn.textContent = "Move back";
    } else {
      toggleBtn.textContent = "Mark as done";
    }
    toggleBtn.addEventListener("click", () => {
      item.toggle();
      update();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      item.moveToTrash();
      update();
    });

    li.appendChild(toggleBtn);
    li.appendChild(deleteBtn);

    if (item.done) {
      // Rating and notes (completed items only)
      const ratingSelect = document.createElement("select");

      const emptyOption = document.createElement("option");
      emptyOption.value = "";
      emptyOption.textContent = "No rating";
      ratingSelect.appendChild(emptyOption);

      for (let i = 1; i <= 5; i++) {
        const option = document.createElement("option");
        option.value = i;
        option.textContent = i;
        ratingSelect.appendChild(option);
      }

      if (item.rating === null) {
        ratingSelect.value = "";
      } else {
        ratingSelect.value = item.rating;
      }

      const notesInput = document.createElement("textarea");
      notesInput.placeholder = "Notes";
      notesInput.value = item.notes;

      const saveBtn = document.createElement("button");
      saveBtn.textContent = "Save";
      saveBtn.addEventListener("click", () => {
        if (ratingSelect.value === "") {
          item.rating = null;
        } else {
          item.rating = Number(ratingSelect.value);
        }
        item.notes = notesInput.value;
        update();
      });

      li.appendChild(ratingSelect);
      li.appendChild(notesInput);
      li.appendChild(saveBtn);

      completedList.appendChild(li);
    } else {
      list.appendChild(li);
    }
  });
}

// ---------- 5. Show the trash ----------
function renderTrash() {
  trashList.innerHTML = "";

  const deletedItems = items.filter(item => item.deletedAt !== null);

  deletedItems.forEach(item => {
    const li = document.createElement("li");

    const titleSpan = document.createElement("span");
    titleSpan.textContent = item.title;

    const typeSpan = document.createElement("span");
    typeSpan.textContent = item.type;

    li.appendChild(titleSpan);
    li.appendChild(typeSpan);

    const restoreBtn = document.createElement("button");
    restoreBtn.textContent = "Restore";
    restoreBtn.addEventListener("click", () => {
      item.restore();
      update();
    });

    li.appendChild(restoreBtn);
    trashList.appendChild(li);
  });

  trashBtn.textContent = `Trash (${deletedItems.length})`;
}

// NEW: mark the selected filter button with the "active" class
function updateFilterButtons() {
  btnFilter.forEach(button => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });
}

// ---------- 6. One function for every change ----------
function update() {
  save();
  render();
  renderTrash();
  updateFilterButtons(); // NEW
}

// ---------- 7. Events ----------
addBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const type = typeSelect.value;

  if (title === "") {
    return;
  }

  const newItem = new Item(type, title);
  items.push(newItem);

  titleInput.value = "";

  // NEW: reset the filter and the search so the new item is visible
  currentFilter = "all";
  searchText = "";
  search.value = "";

  update();
});

btnFilter.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    update();
  });
});

search.addEventListener("input", () => {
  searchText = search.value.toLowerCase();
  update();
});

// ---------- 8. Save and load ----------
function save() {
  localStorage.setItem("items", JSON.stringify(items));
}

function load() {
  const saved = localStorage.getItem("items");
  if (saved === null) {
    return;
  }

  // NEW: try/catch so a damaged saved text does not break the page
  try {
    const data = JSON.parse(saved);

    data.forEach(obj => {
      const item = new Item(obj.type, obj.title);
      item.id = obj.id;
      item.done = obj.done;
      item.deletedAt = obj.deletedAt;
      item.rating = obj.rating;
      item.notes = obj.notes;
      items.push(item);
    });
  } catch (error) {
    console.error("Could not read the saved items:", error);
  }
}

// ---------- 9. Delete old trash items ----------
function cleanTrash() {
  const limit = TRASH_DAYS * 24 * 60 * 60 * 1000;

  items = items.filter(item => {
    return item.deletedAt === null || Date.now() - item.deletedAt < limit;
  });
}

// ---------- 10. Start ----------
load();
cleanTrash();
update();

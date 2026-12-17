// ==========================================
// 1. SELECT HTML ELEMENTS USING querySelector
// ==========================================

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");

const totalTasks = document.querySelector("#totalTasks");
const completedTasks = document.querySelector("#completedTasks");
const remainingTasks = document.querySelector("#remainingTasks");

const progressBar = document.querySelector("#progressBar");
const progressPercent = document.querySelector("#progressPercent");

const taskSummary = document.querySelector("#taskSummary");
const clearCompleted = document.querySelector("#clearCompleted");
const searchInput = document.querySelector("#searchInput");
const todayDate = document.querySelector("#todayDate");

const filterButtons = document.querySelectorAll(".filter-btn");

// ==========================================
// 2. INITIALIZE VARIABLES
// ==========================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";
let searchText = "";

// Display today's date
todayDate.textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

// ==========================================
// 3. SAVE TASKS IN LOCAL STORAGE
// ==========================================

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ==========================================
// 4. DISPLAY TASKS USING DOM METHODS
// ==========================================

function displayTasks() {
  // Remove previously displayed tasks
  taskList.innerHTML = "";

  // Filter tasks based on selected filter and search
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      currentFilter === "all" ||
      (currentFilter === "active" && !task.completed) ||
      (currentFilter === "completed" && task.completed);

    const matchesSearch = task.text
      .toLowerCase()
      .includes(searchText.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Dynamically create task elements
  filteredTasks.forEach((task) => {
    // Create list item
    const li = document.createElement("li");

    li.classList.add("task-item");

    li.dataset.id = task.id;

    if (task.completed) {
      li.classList.add("completed");
    }

    // Create checkbox
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.classList.add("task-check");

    checkbox.checked = task.completed;

    checkbox.setAttribute("aria-label", "Mark task as completed");

    // Create task text
    const span = document.createElement("span");

    span.classList.add("task-text");

    // textContent prevents user input from being interpreted as HTML
    span.textContent = task.text;

    // Create action buttons container
    const actions = document.createElement("div");

    actions.classList.add("task-actions");

    // Create edit button
    const editBtn = document.createElement("button");

    editBtn.textContent = "Edit";
    editBtn.classList.add("action-btn", "edit-btn");

    editBtn.dataset.action = "edit";

    // Create delete button
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("action-btn", "delete-btn");

    deleteBtn.dataset.action = "delete";

    // Append buttons to actions container
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    // Append all elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(actions);

    // Append list item to task list
    taskList.appendChild(li);
  });

  // Display empty state when no matching tasks exist
  emptyState.style.display = filteredTasks.length === 0 ? "block" : "none";

  if (tasks.length === 0) {
    emptyState.querySelector("h3").textContent = "No tasks yet!";
    emptyState.querySelector("p").textContent =
      "Add your first task and get started!";
  } else if (filteredTasks.length === 0) {
    emptyState.querySelector("h3").textContent = "No matching tasks";
    emptyState.querySelector("p").textContent = "Try another filter or search.";
  }

  // Update statistics
  updateStatistics();
}

// ==========================================
// 5. ADD NEW TASK
// ==========================================

function addTask(event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    taskInput.focus();
    return;
  }

  // Create a task object
  const newTask = {
    id: Date.now().toString() + Math.random().toString(36).slice(2),

    text: taskText,

    completed: false,
  };

  // Add task to array
  tasks.push(newTask);

  // Save and display
  saveTasks();

  displayTasks();

  // Clear input
  taskInput.value = "";

  taskInput.focus();
}

// Listen for form submission
taskForm.addEventListener("submit", addTask);

// ==========================================
// 6. EVENT DELEGATION - COMPLETE TASK
// ==========================================

// One event listener handles all dynamically
// generated checkboxes inside the parent list.

taskList.addEventListener("change", function (event) {
  if (event.target.classList.contains("task-check")) {
    const li = event.target.closest(".task-item");

    if (!li) return;

    const taskId = li.dataset.id;

    const task = tasks.find((t) => t.id === taskId);

    if (task) {
      task.completed = event.target.checked;

      saveTasks();

      displayTasks();
    }
  }
});

// ==========================================
// 7. EVENT DELEGATION - EDIT AND DELETE
// ==========================================

taskList.addEventListener("click", function (event) {
  // Find the clicked button
  const button = event.target.closest("button");

  if (!button) return;

  // Find the parent list item
  const li = button.closest(".task-item");

  if (!li || !taskList.contains(li)) return;

  const taskId = li.dataset.id;

  const task = tasks.find((t) => t.id === taskId);

  if (!task) return;

  // EDIT TASK
  if (button.dataset.action === "edit") {
    const updatedText = prompt("Edit your task:", task.text);

    if (updatedText === null) return;

    if (updatedText.trim() === "") {
      alert("Task cannot be empty!");

      return;
    }

    task.text = updatedText.trim();
  }

  // DELETE TASK
  else if (button.dataset.action === "delete") {
    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) return;

    // Remove the selected list item from DOM
    taskList.removeChild(li);

    // Remove task from JavaScript array
    tasks = tasks.filter((t) => t.id !== taskId);
  }

  // Save updated data
  saveTasks();

  // Refresh the task list
  displayTasks();
});

// ==========================================
// 8. FILTER TASKS
// ==========================================

filterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;

    // Update active filter styling
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    displayTasks();
  });
});

// ==========================================
// 9. SEARCH TASKS
// ==========================================

searchInput.addEventListener("input", function () {
  searchText = searchInput.value.trim();

  displayTasks();
});

// ==========================================
// 10. CLEAR COMPLETED TASKS
// ==========================================

clearCompleted.addEventListener("click", function () {
  const hasCompletedTasks = tasks.some((task) => task.completed);

  if (!hasCompletedTasks) {
    alert("There are no completed tasks to clear!");

    return;
  }

  const confirmClear = confirm("Delete all completed tasks?");

  if (!confirmClear) return;

  // Remove completed tasks from array
  tasks = tasks.filter((task) => !task.completed);

  saveTasks();

  displayTasks();
});

// ==========================================
// 11. UPDATE STATISTICS AND PROGRESS
// ==========================================

function updateStatistics() {
  const total = tasks.length;

  const completed = tasks.filter((task) => task.completed).length;

  const remaining = total - completed;

  totalTasks.textContent = total;

  completedTasks.textContent = completed;

  remainingTasks.textContent = remaining;

  // Calculate completion percentage
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  progressPercent.textContent = percentage + "%";

  progressBar.style.width = percentage + "%";

  taskSummary.textContent = `${total} ${total === 1 ? "task" : "tasks"} total`;
}

// ==========================================
// 12. RESTORE TASKS WHEN PAGE LOADS
// ==========================================

// Display previously saved tasks
displayTasks();

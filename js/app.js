// js/app.js

import { getAppData, saveAppData } from "./store.js";
import { renderTasks } from "./ui.js";
import { changeShift, addTask, toggleTask, resetShift, removeTask} from "./events.js";

document.addEventListener("DOMContentLoaded", () => {
const taskList = document.getElementById("taskList");
  const data = getAppData();
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");

  themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  });
document.getElementById("resetShift").addEventListener("click", () => {
  if (confirm("Reset tasks for this shift?")) {
    resetShift();
  }
});

  // Initialize default shift
  if (!data.shifts.today) {
    data.shifts.today = "morning";
    saveAppData(data);
  }

  // Initial render
  renderTasks(data.shifts.tasks[data.shifts.today]);
  setActiveButton(data.shifts.today);

  // Shift selector
  document.querySelectorAll(".shift-selector button").forEach(btn => {
    btn.addEventListener("click", () => {
      const shift = btn.dataset.shift;
      setActiveButton(shift);
      changeShift(shift);
    });
  });

  // Add task form
  const form = document.getElementById("addTaskForm");
  const input = document.getElementById("taskInput");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input.value.trim()) return;
    addTask(input.value.trim());
    input.value = "";
  });

  // Toggle task completion
  taskList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;

  const index = li.dataset.index;

  if (e.target.classList.contains("delete-btn")) {
    removeTask(index);
  } else {
    toggleTask(index);
  }
});


function setActiveButton(activeShift) {
  document.querySelectorAll(".shift-selector button").forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.shift === activeShift
    );
  });
}
});
// js/ui.js

export function renderTasks(tasks) {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.dataset.index = index;

    li.innerHTML = `
      <span class="task-text ${task.done ? "done" : ""}">
        ${task.text}
      </span>
      <button class="delete-btn">❌</button>
    `;

    if (task.done) li.classList.add("done");

    list.appendChild(li);
  });

  updateProgress(tasks);
}

export function updateProgress(tasks) {
  const progressBar = document.getElementById("progressBar");
  if (!progressBar) return;

  const completed = tasks.filter(t => t.done).length;
  const percent = tasks.length
    ? (completed / tasks.length) * 100
    : 0;

  progressBar.style.width = `${percent}%`;
}


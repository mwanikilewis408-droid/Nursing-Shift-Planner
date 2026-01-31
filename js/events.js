import { getAppData, saveAppData } from "./store.js";
import { renderTasks } from "./ui.js";
import { SHIFT_TEMPLATES } from "./shifts.js";
import { onTaskCompleted } from "./game.js";

/* ------------------------
   CHANGE SHIFT
------------------------- */
export function changeShift(newShift) {
  const data = getAppData();

  data.shifts.today = newShift;

  // Load template if empty
  if (data.shifts.tasks[newShift].length === 0) {
    data.shifts.tasks[newShift] = SHIFT_TEMPLATES[newShift].map(t => ({
      text: t,
      done: false
    }));
  }

  saveAppData(data);
  renderTasks(data.shifts.tasks[newShift]);
}

/* ------------------------
   ADD TASK
------------------------- */
export function addTask(text) {
  const data = getAppData();
  const shift = data.shifts.today;

  data.shifts.tasks[shift].push({
    text,
    done: false
  });

  saveAppData(data);
  renderTasks(data.shifts.tasks[shift]);
}

/* ------------------------
   TOGGLE TASK
------------------------- */
export function toggleTask(index) {
  const data = getAppData();
  const shift = data.shifts.today;

  const task = data.shifts.tasks[shift][index];
  task.done = !task.done;

  // 🪝 Gamification hook
  if (task.done) {
    onTaskCompleted("shift");
  }

  saveAppData(data);
  renderTasks(data.shifts.tasks[shift]);
}
export function resetShift() {
  const data = getAppData();
  const shift = data.shifts.today;

  data.shifts.tasks[shift] = [];
  saveAppData(data);
  renderTasks([]);
}
export function removeTask(index) {
  const data = getAppData();
  const shift = data.shifts.today;

  data.shifts.tasks[shift].splice(index, 1);

  saveAppData(data);
  renderTasks(data.shifts.tasks[shift]);
}

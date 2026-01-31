const STORAGE_KEY = "nursing_app";

export function getAppData() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
    shifts: {
      today: null,
      tasks: {
        morning: [],
        evening: [],
        night: []
      }
    },
     stats: {
      xp: 0,
      level: 1,
      streaks: {}
    }
  };
}

export function saveAppData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

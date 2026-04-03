const habitInput = document.getElementById("habitInput");
const addHabitBtn = document.getElementById("addHabitBtn");
const habitList = document.getElementById("habitList");
const currentDate = document.getElementById("currentDate");
const quoteText = document.getElementById("quoteText");
const bestStreak = document.getElementById("bestStreak");
const habitCountBadge = document.getElementById("habitCountBadge");
const progressCount = document.getElementById("progressCount");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const STORAGE_KEY = "habitflow_data";

const quotes = [
  "Small steps every day build big results.",
  "Consistency beats motivation.",
  "Your future is built by what you repeat today.",
  "One small win today is still progress.",
  "Discipline creates freedom."
];

let habits = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function getTodayKey() {
  return new Date().toISOString().split("T")[0];
}

function formatDate() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function saveHabits() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

function calculateStreak(completedDates) {
  if (!completedDates || completedDates.length === 0) return 0;

  const dateSet = new Set(completedDates);
  let streak = 0;
  const current = new Date();

  while (true) {
    const key = current.toISOString().split("T")[0];
    if (dateSet.has(key)) {
      streak++;
      current.setDate(current.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

function addHabit() {
  const name = habitInput.value.trim();

  if (name === "") {
    alert("Please enter a habit name.");
    return;
  }

  const newHabit = {
    id: Date.now(),
    name: name,
    completedDates: []
  };

  habits.unshift(newHabit);
  habitInput.value = "";
  saveHabits();
  renderHabits();
}

function toggleHabit(id) {
  const today = getTodayKey();

  habits = habits.map(habit => {
    if (habit.id === id) {
      const alreadyDone = habit.completedDates.includes(today);

      if (alreadyDone) {
        habit.completedDates = habit.completedDates.filter(date => date !== today);
      } else {
        habit.completedDates.push(today);
      }
    }
    return habit;
  });

  saveHabits();
  renderHabits();
}

function deleteHabit(id) {
  habits = habits.filter(habit => habit.id !== id);
  saveHabits();
  renderHabits();
}

function updateStats() {
  const total = habits.length;
  const today = getTodayKey();
  const completedToday = habits.filter(habit => habit.completedDates.includes(today)).length;

  let longest = 0;
  habits.forEach(habit => {
    const streak = calculateStreak(habit.completedDates);
    if (streak > longest) longest = streak;
  });

  const percent = total === 0 ? 0 : Math.round((completedToday / total) * 100);

  bestStreak.textContent = longest;
  habitCountBadge.textContent = `${total} Habit${total !== 1 ? "s" : ""}`;
  progressCount.textContent = `${completedToday} / ${total}`;
  progressText.textContent = `${percent}% completed today`;
  progressFill.style.width = `${percent}%`;
}

function renderHabits() {
  if (habits.length === 0) {
    habitList.innerHTML = `
      <div class="empty-state">
        <h3>No habits yet</h3>
        <p>Add your first habit to start building your streak.</p>
      </div>
    `;
    updateStats();
    return;
  }

  const today = getTodayKey();

  habitList.innerHTML = habits.map(habit => {
    const doneToday = habit.completedDates.includes(today);
    const streak = calculateStreak(habit.completedDates);
    const totalDone = habit.completedDates.length;

    return `
      <div class="habit-item">
        <div class="habit-left">
          <input 
            type="checkbox" 
            class="habit-check" 
            ${doneToday ? "checked" : ""} 
            onchange="toggleHabit(${habit.id})"
          />
          <div class="habit-info">
            <h3>${habit.name}</h3>
            <p>Total completions: ${totalDone}</p>
            ${doneToday ? `<span class="done-label">Done today</span>` : ""}
          </div>
        </div>

        <div class="habit-actions">
          <div class="streak-pill">${streak} day streak</div>
          <button class="delete-btn" onclick="deleteHabit(${habit.id})">Delete</button>
        </div>
      </div>
    `;
  }).join("");

  updateStats();
}

addHabitBtn.addEventListener("click", addHabit);

habitInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addHabit();
  }
});

currentDate.textContent = formatDate();
quoteText.textContent = quotes[Math.floor(Math.random() * quotes.length)];

renderHabits();
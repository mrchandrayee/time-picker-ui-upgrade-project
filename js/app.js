const $ = selector => document.querySelector(selector);

const input = $("#picker-input");
const drop = $("#dropdown");
const hourWheel = $("#hour-wheel");
const minuteWheel = $("#minute-wheel");
const doneBtn = $("#done-btn");
const cancelBtn = $("#cancel-btn");
const nowBtn = $("#now-mode");
const timeModeBtn = $("#time-mode");
const periodBtns = [...document.querySelectorAll(".period-btn")];
const timeValue = $("#time-value");
const periodBadge = $("#period-badge");

let selectedTime = { hour: 1, minute: 0, period: "AM" };
let draftTime = { ...selectedTime };

function createWheel(container, count, formatter) {
  container.replaceChildren();
  for (let value = 1; value <= count; value++) {
    const item = document.createElement("div");
    item.className = "wheel-item";
    item.dataset.value = value;
    item.textContent = formatter(value);
    item.addEventListener("click", () => setWheelValue(container, value));
    container.append(item);
  }
}

function setWheelValue(container, value) {
  const items = [...container.querySelectorAll(".wheel-item")];
  items.forEach(item => item.classList.toggle("selected", Number(item.dataset.value) === value));
  const selected = items.find(item => Number(item.dataset.value) === value);
  if (selected) selected.scrollIntoView({ block: "center", behavior: "smooth" });
  if (container === hourWheel) draftTime.hour = value;
  else draftTime.minute = value - 1;
}

function setPeriod(period) {
  draftTime.period = period;
  periodBtns.forEach(button => button.classList.toggle("active", button.dataset.period === period));
}

function renderWheels() {
  setWheelValue(hourWheel, draftTime.hour);
  setWheelValue(minuteWheel, draftTime.minute + 1);
  setPeriod(draftTime.period);
}

function createWheelScrollSelection(container, key, count) {
  container.addEventListener("scroll", () => {
    const center = container.scrollTop + container.clientHeight / 2;
    const index = Math.max(0, Math.min(count - 1, Math.round((center - 90) / 36)));
    const value = key === "hour" ? index + 1 : index;
    draftTime[key] = value;
    container.querySelectorAll(".wheel-item").forEach((item, i) => {
      item.classList.toggle("selected", i === index);
    });
  });
}

function formatAndDisplay(time) {
  timeValue.textContent = `${String(time.hour).padStart(2,"0")} : ${String(time.minute).padStart(2,"0")}`;
  periodBadge.textContent = time.period;
}

function openPicker() {
  draftTime = { ...selectedTime };
  renderWheels();
  drop.hidden = false;
  $("#premium-picker").classList.add("open");
  input.setAttribute("aria-expanded", "true");
}

function closePicker() {
  drop.hidden = true;
  $("#premium-picker").classList.remove("open");
  input.setAttribute("aria-expanded", "false");
}

function saveTime() {
  selectedTime = { ...draftTime };
  formatAndDisplay(selectedTime);
  closePicker();
}

function setCurrentTime() {
  const now = new Date();
  let hour = now.getHours() % 12;
  if (hour === 0) hour = 12;
  draftTime = {
    hour,
    minute: now.getMinutes(),
    period: now.getHours() >= 12 ? "PM" : "AM"
  };
  renderWheels();
  timeModeBtn.classList.remove("active");
  nowBtn.classList.add("active");
}

input.addEventListener("click", () => {
  if (drop.hidden) openPicker();
  else closePicker();
});

doneBtn.addEventListener("click", saveTime);
cancelBtn.addEventListener("click", closePicker);
nowBtn.addEventListener("click", setCurrentTime);
timeModeBtn.addEventListener("click", () => {
  nowBtn.classList.remove("active");
  timeModeBtn.classList.add("active");
});

periodBtns.forEach(button => {
  button.addEventListener("click", () => setPeriod(button.dataset.period));
});

document.addEventListener("click", event => {
  if (!$("#premium-picker").contains(event.target)) closePicker();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePicker();
});

createWheel(hourWheel, 12, value => String(value).padStart(2, "0"));
createWheel(minuteWheel, 60, value => String(value - 1).padStart(2, "0"));
createWheelScrollSelection(hourWheel, "hour", 12);
createWheelScrollSelection(minuteWheel, "minute", 60);
formatAndDisplay(selectedTime);

// Basic picker and premium picker stay synchronized after a native selection.
$("#basic-time").addEventListener("change", event => {
  if (!event.target.value) return;
  const [hours, minutes] = event.target.value.split(":").map(Number);
  let hour = hours % 12;
  if (hour === 0) hour = 12;
  selectedTime = { hour, minute: minutes, period: hours >= 12 ? "PM" : "AM" };
  formatAndDisplay(selectedTime);
});

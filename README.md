# Time Picker UI Upgrade — Runnable Project

A functional recreation of the uploaded **“Time Picker UI Upgrade — HTML | CSS | JS”** video.

## UI and behavior
- Basic native time input.
- Premium custom time picker with purple accents and rounded card.
- Selected time display with clock icon and AM/PM badge.
- Scrollable hour wheel (01–12) and minute wheel (00–59).
- AM / PM toggle buttons.
- Time and Now mode buttons.
- Cancel closes without saving; Done applies the selection.
- Click outside or press Escape to close.
- Basic and premium time values synchronize.
- Responsive layout.

Default premium value: **01 : 00 AM**.

## Run locally
No build step or package installation is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Project structure

```text
time-picker-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Readable code extracted from the video

### JavaScript visible in the editor

```javascript
const input = $("#pickerInput");
const drop = $("#dropdown");

input.onclick = () =>
  drop.classList.toggle("show");

createWheel(hourWheel, 12);
createWheel(minuteWheel, 60);

doneBtn.onclick = saveTime;
cancelBtn.onclick = closePicker;
nowBtn.onclick = setCurrentTime;

periodBtns.forEach(btn =>
  btn.onclick = () => setPeriod(btn)
);
```

### HTML visible in the editor

```html
<div class="picker-input">09:15 <span>PM</span></div>
<div class="dropdown">
  <div class="wheel-area">
    <div id="hourWheel"></div>
    <div id="minuteWheel"></div>
    <div class="period-toggle"></div>
  </div>
</div>
```

### CSS visible in the editor

```css
.time-picker {
  width: 360px;
  padding: 22px;
  background: #fff;
  border-radius: 26px;
  box-shadow: 0 20px 60px #0001;
}

.picker-input {
  height: 62px;
  padding: 0 18px;
  border: 2px solid #E6E4FF;
  border-radius: 18px;
}

.wheel {
  height: 210px;
  padding: 78px 0;
  overflow: auto;
}

.wheel-item.active {
  color: #583DF5;
  font-size: 26px;
}

.period-btn.active, .done {
  background: #5B3DF5;
  color: #fff;
}
```

The video panels are small, so only the legible portions are transcribed above. The complete
working project expands those visible snippets with functional wheel selection, time state,
and popup controls. It is a reconstruction, not a byte-for-byte copy of the original source.

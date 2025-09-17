# ColorfulTodo

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![Version](https://img.shields.io/badge/version-1.0.0-brightgreen.svg) ![Status](https://img.shields.io/badge/status-active-success.svg)

---

## Overview

**ColorfulTodo** is a lightweight, browser‑based todo‑list application that brings a splash of color to everyday task management.  Its vibrant UI lets you assign a hue to each task, switch between multiple visual themes, and enjoy smooth drag‑and‑drop reordering.  All data is stored locally, so the app works offline without any server or build step.

Key features include:
- Color‑coded tasks for quick visual categorisation.
- Multiple UI themes (light, dark, pastel, etc.) with easy switching.
- Full CRUD operations – add, edit, complete, delete.
- Powerful filters (All / Active / Completed) and search.
- Drag‑and‑drop reordering of tasks.
- Keyboard shortcuts for rapid interaction.

---

## Tech Stack

- **HTML5** – structure and markup.
- **CSS3** – styling, CSS variables for theming, and responsive layout.
- **JavaScript (ES6+)** – application logic, localStorage persistence, event handling, and drag‑and‑drop.

---

## Installation / Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ColorfulTodo.git
   cd ColorfulTodo
   ```
2. **Open the app** – simply open `index.html` in a modern browser (Chrome, Firefox, Edge, Safari). No npm, webpack, or other build steps are required.

---

## Usage Guide

| Action | How to do it |
|--------|--------------|
| **Add a task** | Type the task description in the input field at the top and press **Enter** or click the **Add** button. |
| **Edit a task** | Double‑click the task text, modify it, and press **Enter** or click outside to save. |
| **Complete a task** | Click the checkbox on the left of a task. Completed tasks get a strikethrough style. |
| **Delete a task** | Click the trash‑can icon that appears when you hover over a task. |
| **Filter tasks** | Use the filter buttons **All**, **Active**, **Completed** located below the list. |
| **Search** | Type keywords into the search box to instantly filter visible tasks. |
| **Drag‑and‑drop** | Click and hold a task, then drag it to a new position in the list. Release to drop. |
| **Switch theme** | Use the theme selector dropdown in the header to pick a different visual theme. |
| **Keyboard shortcuts** | - `Ctrl + N` – focus the new‑task input. <br> - `Enter` – add a new task (when input is focused). <br> - `Esc` – cancel edit mode. <br> - `Ctrl + D` – delete the currently focused task. |

---

## Customization – Adding New Color Themes

1. **Define CSS variables** – Open `style.css` and add a new block under the `:root` selector (or create a dedicated theme selector). Example:
   ```css
   /* Theme: Ocean */
   .theme-ocean {
       --bg-color: #e0f7fa;
       --primary-color: #006064;
       --accent-color: #00bcd4;
       --text-color: #004d40;
   }
   ```
2. **Add the theme to the selector** – Edit the `<select id="theme-select">` element in `index.html` and insert a new `<option>`:
   ```html
   <option value="theme-ocean">Ocean</option>
   ```
3. **Apply the theme** – The JavaScript in `app.js` toggles the class on the `<body>` based on the selected value, so no further code changes are needed.
4. **Persist selection** – The app already saves the chosen theme in `localStorage`; the new theme will be remembered automatically.

---

## Contributing

We welcome contributions! Follow these steps:
1. **Fork** the repository.
2. **Clone** your fork locally.
3. Create a new branch for your feature or bug‑fix:
   ```bash
   git checkout -b feature/awesome-feature
   ```
4. Make your changes, ensuring the existing functionality is not broken.
5. **Commit** with clear messages and **push** to your fork.
6. Open a **Pull Request** against the `main` branch of the original repository.
7. Please adhere to the existing code style (ES6 modules, 2‑space indentation) and update the README if you add new features.

---

## License

[MIT License](LICENSE) – *Replace this placeholder with the actual license file when available.*

---

## File Structure

```
ColorfulTodo/
├─ index.html      # Main markup – contains the header, task input, list container, and theme selector.
├─ style.css       # Styling, CSS variables for themes, layout, and animations.
├─ app.js          # Core JavaScript – handles CRUD, persistence, drag‑and‑drop, filters, shortcuts, and theme switching.
└─ README.md       # Documentation (this file).
```

Each implementation detail lives in the file indicated above, making the project easy to navigate and extend.

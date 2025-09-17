// app.js - ColorfulTodo core logic
// All code is wrapped in an IIFE and exposed via the global TodoApp namespace

(() => {
  const STORAGE_KEY = 'colorfulTodoTasks';
  const THEME_KEY = 'colorfulTodoTheme';

  /*** ---------- 1. Data Model & Persistence ---------- ***/
  class Task {
    constructor(id, title, description = '', completed = false, order = 0) {
      this.id = id;
      this.title = title;
      this.description = description;
      this.completed = completed;
      this.order = order;
    }
    toggleComplete() {
      this.completed = !this.completed;
    }
    update({ title, description }) {
      if (title !== undefined) this.title = title;
      if (description !== undefined) this.description = description;
    }
  }

  const TaskStore = (() => {
    let tasks = [];
    const load = () => {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        try {
          const arr = JSON.parse(raw);
          tasks = arr.map(t => new Task(t.id, t.title, t.description, t.completed, t.order));
        } catch (e) {
          console.error('Failed to parse tasks from storage', e);
          tasks = [];
        }
      } else {
        tasks = [];
      }
    };
    const save = () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    };
    const add = task => {
      tasks.push(task);
      // assign order as last index
      task.order = tasks.length - 1;
    };
    const update = task => {
      const idx = tasks.findIndex(t => t.id === task.id);
      if (idx !== -1) tasks[idx] = task;
    };
    const remove = id => {
      tasks = tasks.filter(t => t.id !== id);
    };
    const reorder = (oldIdx, newIdx) => {
      if (oldIdx === newIdx) return;
      const [moved] = tasks.splice(oldIdx, 1);
      tasks.splice(newIdx, 0, moved);
      // update order properties
      tasks.forEach((t, i) => (t.order = i));
    };
    const getAll = () => tasks.slice().sort((a, b) => a.order - b.order);
    const getFiltered = filter => {
      const all = getAll();
      switch (filter) {
        case 'active':
          return all.filter(t => !t.completed);
        case 'completed':
          return all.filter(t => t.completed);
        default:
          return all;
      }
    };
    // expose methods
    return { load, save, add, update, remove, reorder, getAll, getFiltered };
  })();

  // Load tasks immediately
  TaskStore.load();

  /*** ---------- 2. UI Rendering ---------- ***/
  const renderTask = task => {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.dataset.id = task.id;
    li.draggable = true;
    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.className = 'task-checkbox';
    // Title span
    const titleSpan = document.createElement('span');
    titleSpan.className = 'task-title';
    titleSpan.textContent = task.title;
    // Description paragraph (optional)
    const descP = document.createElement('p');
    descP.className = 'task-desc';
    descP.textContent = task.description;
    if (!task.description) descP.style.display = 'none';
    // Edit button
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'task-edit btn';
    editBtn.textContent = 'Edit';
    // Delete button
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'task-delete btn';
    delBtn.textContent = 'Delete';

    // Assemble
    li.appendChild(checkbox);
    li.appendChild(titleSpan);
    li.appendChild(descP);
    li.appendChild(editBtn);
    li.appendChild(delBtn);

    // Event listeners
    checkbox.addEventListener('change', () => {
      task.toggleComplete();
      TaskStore.update(task);
      TaskStore.save();
      renderTaskList(currentFilter);
    });

    editBtn.addEventListener('click', () => {
      enterEditMode(li, task);
    });

    delBtn.addEventListener('click', () => {
      TaskStore.remove(task.id);
      TaskStore.save();
      renderTaskList(currentFilter);
    });

    // Drag & Drop listeners (will use shared handlers)
    li.addEventListener('dragstart', handleDragStart);
    li.addEventListener('dragover', handleDragOver);
    li.addEventListener('drop', handleDrop);
    li.addEventListener('dragend', handleDragEnd);

    return li;
  };

  const taskListEl = document.getElementById('task-list');
  let currentFilter = 'all';

  const renderTaskList = (filter = 'all') => {
    currentFilter = filter;
    // clear
    while (taskListEl.firstChild) taskListEl.removeChild(taskListEl.firstChild);
    const tasks = TaskStore.getFiltered(filter);
    tasks.forEach(task => {
      const li = renderTask(task);
      taskListEl.appendChild(li);
    });
  };

  /*** ---------- 3. Inline Editing ---------- ***/
  const enterEditMode = (li, task) => {
    // replace title and description with inputs
    li.innerHTML = '';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.disabled = true; // keep visual alignment
    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.value = task.title;
    titleInput.className = 'edit-title';
    const descTextarea = document.createElement('textarea');
    descTextarea.value = task.description;
    descTextarea.className = 'edit-desc';
    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.textContent = 'Save';
    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.textContent = 'Cancel';

    li.appendChild(checkbox);
    li.appendChild(titleInput);
    li.appendChild(descTextarea);
    li.appendChild(saveBtn);
    li.appendChild(cancelBtn);

    const finishEdit = (save) => {
      if (save) {
        const newTitle = titleInput.value.trim();
        const newDesc = descTextarea.value.trim();
        if (newTitle) {
          task.update({ title: newTitle, description: newDesc });
          TaskStore.update(task);
          TaskStore.save();
        }
      }
      renderTaskList(currentFilter);
    };

    saveBtn.addEventListener('click', () => finishEdit(true));
    cancelBtn.addEventListener('click', () => finishEdit(false));
    // blur handling
    titleInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        finishEdit(true);
      } else if (e.key === 'Escape') {
        finishEdit(false);
      }
    });
    descTextarea.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        finishEdit(false);
      }
    });
  };

  /*** ---------- 4. CRUD Event Handlers ---------- ***/
  const addTaskBtn = document.getElementById('add-task-btn');
  const newTitleInput = document.getElementById('new-task-title');
  const newDescInput = document.getElementById('new-task-desc');

  const createAndAddTask = () => {
    const title = newTitleInput.value.trim();
    if (!title) return;
    const desc = newDescInput.value.trim();
    const id = crypto.randomUUID();
    const order = TaskStore.getAll().length; // append
    const task = new Task(id, title, desc, false, order);
    TaskStore.add(task);
    TaskStore.save();
    newTitleInput.value = '';
    newDescInput.value = '';
    renderTaskList(currentFilter);
    newTitleInput.focus();
  };

  addTaskBtn.addEventListener('click', createAndAddTask);
  newTitleInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      createAndAddTask();
    }
  });

  /*** ---------- 5. Filtering ---------- ***/
  const filterNav = document.getElementById('filter-nav');
  filterNav.addEventListener('click', e => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    const selected = btn.dataset.filter;
    // update active class and aria-pressed
    filterNav.querySelectorAll('button[data-filter]').forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    renderTaskList(selected);
  });

  /*** ---------- 6. Drag‑and‑Drop Reordering ---------- ***/
  let dragSourceIndex = null;

  function handleDragStart(e) {
    const li = e.currentTarget;
    li.classList.add('dragging');
    dragSourceIndex = Array.from(taskListEl.children).indexOf(li);
    e.dataTransfer.effectAllowed = 'move';
    // Firefox requires data
    e.dataTransfer.setData('text/plain', li.dataset.id);
  }

  function handleDragOver(e) {
    e.preventDefault(); // allow drop
    const draggingEl = taskListEl.querySelector('.dragging');
    const afterElement = getDragAfterElement(e.clientY);
    if (afterElement == null) {
      taskListEl.appendChild(draggingEl);
    } else {
      taskListEl.insertBefore(draggingEl, afterElement);
    }
  }

  function getDragAfterElement(y) {
    const draggableElements = [...taskListEl.querySelectorAll('.task-item:not(.dragging)')];
    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
  }

  function handleDrop(e) {
    e.preventDefault();
    const draggingEl = taskListEl.querySelector('.dragging');
    if (!draggingEl) return;
    const dropIndex = Array.from(taskListEl.children).indexOf(draggingEl);
    TaskStore.reorder(dragSourceIndex, dropIndex);
    TaskStore.save();
    renderTaskList(currentFilter);
  }

  function handleDragEnd(e) {
    const li = e.currentTarget;
    li.classList.remove('dragging');
    // cleanup any stray classes
    taskListEl.querySelectorAll('.dragging').forEach(el => el.classList.remove('dragging'));
  }

  /*** ---------- 7. Theme Switching ---------- ***/
  const themeSelect = document.getElementById('theme-select');
  const themes = [
    { name: 'Default', className: '' },
    { name: 'Pastel', className: 'theme-pastel' },
    { name: 'Dark', className: 'theme-dark' },
  ];

  const applyTheme = themeClass => {
    document.body.className = themeClass; // replace all classes (simple approach)
  };

  const loadTheme = () => {
    const saved = localStorage.getItem(THEME_KEY) || '';
    const theme = themes.find(t => t.className === saved) || themes[0];
    applyTheme(theme.className);
    // set select value
    themeSelect.value = theme.className;
  };

  // populate select
  themes.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t.className;
    opt.textContent = t.name;
    themeSelect.appendChild(opt);
  });

  themeSelect.addEventListener('change', () => {
    const cls = themeSelect.value;
    applyTheme(cls);
    localStorage.setItem(THEME_KEY, cls);
  });

  /*** ---------- 8. Keyboard Shortcuts ---------- ***/
  document.addEventListener('keydown', e => {
    const activeEl = document.activeElement;
    const isInput = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA');
    if (!isInput) {
      if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        newTitleInput.focus();
      } else if (e.key === 'Escape') {
        // clear any open inputs
        newTitleInput.value = '';
        newDescInput.value = '';
      }
    }
  });

  /*** ---------- 9. Initialisation ---------- ***/
  document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    renderTaskList('all');
    // other listeners already attached during definition
  });

  // expose for debugging / potential external use
  window.TodoApp = {
    Task,
    TaskStore,
    renderTaskList,
    addTask: createAndAddTask,
  };
})();

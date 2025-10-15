
const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const listEl = document.getElementById('todo-list');

const STORAGE_KEY = 'my_todos_v1';
let tasks = [];

function saveTasks(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    tasks = JSON.parse(raw);
    if (!Array.isArray(tasks)) tasks = [];
  } catch {
    tasks = [];
  }
}

function renderTasks() {
  listEl.innerHTML = '';
  if (tasks.length === 0) {
    listEl.innerHTML = '<li style="text-align:center;color:#777"></li>';
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';

    const span = document.createElement('span');
    span.textContent = task.text;
    span.style.flex = '1';
    span.style.cursor = 'pointer';
    span.addEventListener('click', () => toggleComplete(task.id));

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeTask(task.id);
    });

    li.appendChild(span);
    li.appendChild(removeBtn);
    listEl.appendChild(li);
  });
}

function addTask(text) {
  const task = { id: Date.now(), text, completed: false };
  tasks.push(task);
  saveTasks();
  renderTasks();
}

function removeTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function toggleComplete(id) {
  tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
  saveTasks();
  renderTasks();
}

addBtn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return alert('Please enter a task');
  addTask(text);
  input.value = '';
});

input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addBtn.click();
});

window.addEventListener('DOMContentLoaded', () => {
  loadTasks();
  renderTasks();
});


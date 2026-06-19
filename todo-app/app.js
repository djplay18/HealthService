class TodoApp {
  constructor() {
    this.todos = [];
    this.currentFilter = 'all';
    this.storageKey = 'todoList';
    this.init();
  }

  init() {
    this.loadFromStorage();
    this.setupEventListeners();
    this.render();
  }

  setupEventListeners() {
    // Add task
    document.getElementById('addBtn').addEventListener('click', () => this.addTodo());
    document.getElementById('todoInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.addTodo();
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => this.setFilter(e.target.dataset.filter));
    });

    // Clear buttons
    document.getElementById('clearCompleted').addEventListener('click', () => this.clearCompleted());
    document.getElementById('clearAll').addEventListener('click', () => this.clearAll());
  }

  addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();

    if (!text) {
      alert('Please enter a task!');
      return;
    }

    const todo = {
      id: Date.now(),
      text: text,
      completed: false,
      priority: 'medium',
      createdAt: new Date().toISOString(),
      dueDate: null
    };

    this.todos.push(todo);
    this.saveToStorage();
    input.value = '';
    input.focus();
    this.render();
  }

  deleteTodo(id) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this.saveToStorage();
    this.render();
  }

  toggleTodo(id) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.saveToStorage();
      this.render();
    }
  }

  setFilter(filter) {
    this.currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
    this.render();
  }

  getFilteredTodos() {
    switch (this.currentFilter) {
      case 'active':
        return this.todos.filter(todo => !todo.completed);
      case 'completed':
        return this.todos.filter(todo => todo.completed);
      default:
        return this.todos;
    }
  }

  clearCompleted() {
    const completedCount = this.todos.filter(t => t.completed).length;
    if (completedCount === 0) {
      alert('No completed tasks to clear!');
      return;
    }
    if (confirm(`Clear ${completedCount} completed task(s)?`)) {
      this.todos = this.todos.filter(t => !t.completed);
      this.saveToStorage();
      this.render();
    }
  }

  clearAll() {
    if (this.todos.length === 0) {
      alert('No tasks to clear!');
      return;
    }
    if (confirm(`Clear all ${this.todos.length} task(s)? This cannot be undone.`)) {
      this.todos = [];
      this.saveToStorage();
      this.render();
    }
  }

  updateStats() {
    const total = this.todos.length;
    const completed = this.todos.filter(t => t.completed).length;
    const active = total - completed;

    document.getElementById('totalTasks').textContent = `Total: ${total}`;
    document.getElementById('completedTasks').textContent = `Completed: ${completed}`;
    document.getElementById('activeTasks').textContent = `Active: ${active}`;
  }

  formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  render() {
    const todoList = document.getElementById('todoList');
    const emptyState = document.getElementById('emptyState');
    const filteredTodos = this.getFilteredTodos();

    todoList.innerHTML = '';

    if (filteredTodos.length === 0) {
      emptyState.classList.add('show');
      todoList.style.display = 'none';
    } else {
      emptyState.classList.remove('show');
      todoList.style.display = 'block';
      filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
          <input 
            type="checkbox" 
            class="checkbox" 
            ${todo.completed ? 'checked' : ''}
            onchange="app.toggleTodo(${todo.id})"
          >
          <div style="flex: 1;">
            <span class="todo-text">${this.escapeHtml(todo.text)}</span>
            ${todo.dueDate ? `<br><span class="due-date">📅 ${this.formatDate(todo.dueDate)}</span>` : ''}
          </div>
          <span class="priority-badge priority-${todo.priority}">${todo.priority}</span>
          <button class="delete-btn" onclick="app.deleteTodo(${todo.id})">Delete</button>
        `;
        todoList.appendChild(li);
      });
    }

    this.updateStats();
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  saveToStorage() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
      alert('Failed to save tasks. Your storage might be full.');
    }
  }

  loadFromStorage() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.todos = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load from localStorage:', e);
      this.todos = [];
    }
  }
}

// Initialize the app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new TodoApp();
});

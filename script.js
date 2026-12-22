
// Selecting Required HTML Elements
const taskField = document.getElementById('taskInput');
const dateField = document.getElementById('taskDate');
const importantCheckbox = document.getElementById('markImportant');
const allTasksContainer = document.getElementById('taskList');
const importantTasksContainer = document.getElementById('importantList');
const pendingTasksContainer = document.getElementById('pendingList');
const notificationContainer = document.getElementById('notificationsList');
const loggedInUser = document.getElementById('userDisplay');

// Calendar Element
const calendarElement = document.getElementById('calendarContainer');

// Initialize Chart.js Progress Chart
const chartContext = document.getElementById('progressChart').getContext('2d');

const weeklyChart = new Chart(chartContext, {
  type: 'bar',
  data: {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [{
      label: 'Tasks Completed',
      data: [0, 0, 0, 0, 0, 0, 0],
      backgroundColor: 'rgba(59, 130, 246, 0.7)',
    }]
  },
  options: {
    responsive: true,
    scales: {
      x: {
        beginAtZero: true
      },
      y: {
        beginAtZero: true
      }
    }
  }
});

// Array to Store All Tasks
let taskRecords = [];

// Check Login Status and Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  const currentUser = localStorage.getItem('todoUser');

  if (currentUser) {
    loggedInUser.innerText = currentUser;
  } else {
    window.location.href = 'index.html';
  }

  retrieveTasks();
  createCalendar();
});

// Function to Create a New Task
function addTask() {
  const taskName = taskField.value.trim();
  const selectedDate = dateField.value;
  const isImportant = importantCheckbox.checked;

  if (taskName && selectedDate) {
    const taskEntry = {
      task: taskName,
      date: selectedDate,
      important: isImportant,
      completed: false
    };

    taskRecords.push(taskEntry);

    storeTasks();
    displayTasks();

    taskField.value = '';
    dateField.value = '';
    importantCheckbox.checked = false;
  }
}

// Function to Display Tasks in Their Respective Sections
function displayTasks() {
  allTasksContainer.innerHTML = '';
  importantTasksContainer.innerHTML = '';
  pendingTasksContainer.innerHTML = '';

  taskRecords.forEach((entry, position) => {
    const listElement = document.createElement('li');

    listElement.innerHTML = `
      ${entry.task} - ${entry.date}
      <span class="task-status ${entry.completed ? 'tick' : 'cross'}">
        ${entry.completed ? '✓' : '✗'}
      </span>
      <button onclick="deleteTask(${position})">Delete</button>
      <button onclick="toggleTaskStatus(${position})">
        ${entry.completed ? 'Undo' : 'Complete'}
      </button>
      <button onclick="markImportantTask(${position})">
        ${entry.important ? 'Unmark Important' : 'Mark Important'}
      </button>
    `;

    if (entry.important) {
      importantTasksContainer.appendChild(listElement);
    } else if (entry.completed) {
      listElement.classList.add('completed');
      allTasksContainer.appendChild(listElement);
    } else {
      pendingTasksContainer.appendChild(listElement);
    }
  });

  refreshProgressChart();
}

// Function to Change Task Completion Status
function toggleTaskStatus(position) {
  taskRecords[position].completed = !taskRecords[position].completed;

  storeTasks();
  displayTasks();
}

// Function to Add or Remove Important Status
function markImportantTask(position) {
  taskRecords[position].important = !taskRecords[position].important;

  storeTasks();
  displayTasks();
}

// Function to Remove a Task
function deleteTask(position) {
  taskRecords.splice(position, 1);

  storeTasks();
  displayTasks();
}

// Function to Save Tasks in Browser Storage
function storeTasks() {
  localStorage.setItem('tasks', JSON.stringify(taskRecords));
}

// Function to Retrieve Previously Saved Tasks
function retrieveTasks() {
  const savedRecords = localStorage.getItem('tasks');

  if (savedRecords) {
    taskRecords = JSON.parse(savedRecords);
    displayTasks();
  }
}

// Function to Create the Current Month's Calendar
function createCalendar() {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const monthStart = new Date(currentYear, currentMonth, 1);
  const monthEnd = new Date(currentYear, currentMonth + 1, 0);
  const totalDays = monthEnd.getDate();

  calendarElement.innerHTML = '';

  // Add Each Day to the Calendar
  for (let dayNumber = 1; dayNumber <= totalDays; dayNumber++) {
    const calendarDay = document.createElement('div');

    calendarDay.innerText = dayNumber;
    calendarDay.classList.add('calendar-day');

    calendarElement.appendChild(calendarDay);
  }
}

// Function to Refresh Weekly Task Completion Statistics
function refreshProgressChart() {
  const completedTasks = [0, 0, 0, 0, 0, 0, 0];

  taskRecords.forEach(entry => {
    const taskDateObject = new Date(entry.date);
    const weekdayIndex = taskDateObject.getDay();

    if (entry.completed) {
      completedTasks[weekdayIndex]++;
    }
  });

  // Refresh Chart with Updated Values
  weeklyChart.data.datasets[0].data = completedTasks;
  weeklyChart.update();
}

// Function to Log Out the Current User
function logout() {
  localStorage.removeItem('todoUser');
  window.location.href = 'index.html';
}

// Function to Display Notifications
function showNotification(message) {
  const notificationElement = document.createElement('li');

  notificationElement.innerText = message;
  notificationContainer.appendChild(notificationElement);
}

// Automatically Generate Reminder Notifications
setInterval(() => {
  showNotification('Reminder: Complete your task!');
}, 30000);

let tasksDb = [];
let filtered = false;

// Add Task
function addTask() {
  const taskInput = document.getElementById('todo-input');
  const taskDate = document.getElementById('todo-date');

  if (validateInput(taskInput.value, taskDate.value)) {
    const newTask = {
      task: taskInput.value.trim(),
      date: taskDate.value,
      status: 'Not Done',
    };

    tasksDb.push(newTask);
    renderTasks(tasksDb);

    taskInput.value = '';
    taskDate.value = '';
  }
}

// Render Tasks
function renderTasks(list) {
  const taskList = document.getElementById('task-list');
  taskList.innerHTML = '';

  if (list.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" class="text-center text-gray-500 py-3">No tasks added yet</td></tr>`;
    return;
  }

  list.forEach((taskObj, index) => {
    const statusColor =
      taskObj.status === 'Done' ? 'text-green-600 font-semibold' : 'text-gray-600';

    taskList.innerHTML += `
      <tr class="hover:bg-gray-50">
        <td class="border px-3 py-2">${taskObj.task}</td>
        <td class="border px-3 py-2">${taskObj.date}</td>
        <td class="border px-3 py-2 text-center ${statusColor}">
          ${taskObj.status}
          <button onclick="toggleStatus(${index})" 
            class="ml-2 bg-green-500 text-white text-xs rounded px-2 py-1 hover:bg-green-600">
            ✓
          </button>
        </td>
        <td class="border px-3 py-2 text-center">
          <button onclick="deleteTask(${index})" 
            class="bg-red-500 text-white text-xs rounded px-2 py-1 hover:bg-red-600">
            Delete
          </button>
        </td>
      </tr>`;
  });
}

// Toggle Status
function toggleStatus(index) {
  tasksDb[index].status =
    tasksDb[index].status === 'Done' ? 'Not Done' : 'Done';
  renderTasks(tasksDb);
}

// Delete One Task
function deleteTask(index) {
  if (confirm('Are you sure you want to delete this task?')) {
    tasksDb.splice(index, 1);
    renderTasks(tasksDb);
  }
}

// Delete All
function deleteAllTasks() {
  if (confirm('Delete all tasks?')) {
    tasksDb = [];
    renderTasks(tasksDb);
  }
}

// Filter Function
function applyFilter() {
  const filterType = document.getElementById('filter-type').value;
  let filteredList = [...tasksDb];

  if (filterType === 'name') {
    filteredList.sort((a, b) => a.task.localeCompare(b.task));
    filtered = true;
  } else if (filterType === 'status') {
    filteredList.sort((a, b) => {
      if (a.status === b.status) return 0;
      return a.status === 'Done' ? -1 : 1;
    });
    filtered = true;
  } else {
    alert('Please select a filter type.');
    return;
  }

  renderTasks(filteredList);
}

// Reset Filter
function resetFilter() {
  filtered = false;
  renderTasks(tasksDb);
}

// Validate Inputs
function validateInput(task, date) {
  if (task.trim() === '' || date.trim() === '') {
    alert('Please enter both task and due date.');
    return false;
  }
  return true;
}
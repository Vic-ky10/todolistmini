// Get input and list
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

// Function to add task
function addTask() {
  let taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create <li>
  let li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleTask(this)">${taskText}</span>
    <button onclick="deleteTask(this)">❌</button>
  `;

  taskList.appendChild(li);
  taskInput.value = "";
}

// Mark task as done/undone
function toggleTask(element) {
  element.parentElement.classList.toggle("done");
}

// Delete task
function deleteTask(button) {
  button.parentElement.remove();
}

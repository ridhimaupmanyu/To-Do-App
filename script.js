function createTask() {
  const taskInput = document.getElementById('inputTask');
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Task cannot be empty");

  } else {
    const newTask = document.createElement('li');
    newTask.textContent = taskText;

    const taskList = document.getElementById('taskList');
    taskList.appendChild(newTask);

    taskInput.value = "";

    updateTask(newTask);
    deleteTask(newTask);

  }
}

function deleteTask(newTask) {
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = "Delete";
  deleteBtn.id = "deleteButton";
  newTask.appendChild(deleteBtn);
  deleteBtn.onclick = function () {
    newTask.remove()
  }
}

function updateTask(newTask) {

  const taskText = document.createElement("span");
  taskText.textContent = newTask.textContent.trim();
  newTask.textContent = "";
  newTask.appendChild(taskText);

  const input = document.createElement("input");
  input.style.display = "none";
  newTask.appendChild(input);

  const btn = document.createElement("button");
  btn.textContent = "Edit";
  btn.id = "editButton";
  newTask.appendChild(btn);

  btn.onclick = () => {
    if (btn.textContent === "Edit") {
      input.value = taskText.textContent;
      taskText.style.display = "none";
      input.style.display = "inline";
      btn.textContent = "Save";-
    } else {
      if (input.value.trim()) {
        taskText.textContent = input.value.trim();
        input.style.display = "none";
        taskText.style.display = "inline";
        btn.textContent = "Edit";
      } else {
        alert("Task cannot be empty");
      }
    }
  };
}

document.getElementById("addTask").addEventListener("click", createTask)


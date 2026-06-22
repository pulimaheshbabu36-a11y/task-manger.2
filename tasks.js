const taskList = document.getElementById("taskList");
const API_URL = "http://localhost:5000/api/tasks";

async function fetchTasks() {
  try {
    const response = await fetch(API_URL);
    const tasks = await response.json();

    taskList.innerHTML = "";

    tasks.forEach((task) => {
      const div = document.createElement("div");
      div.className = "task-card";

      div.innerHTML = `
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <p><b>Status:</b> ${task.status}</p>
        <button onclick="deleteTask('${task._id}')">Delete</button>
      `;

      taskList.appendChild(div);
    });
  } catch (error) {
    console.log("Error fetching tasks:", error);
    alert("Could not load tasks. Make sure backend is running.");
  }
}

async function deleteTask(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    fetchTasks();
  } catch (error) {
    console.log("Error deleting task:", error);
    alert("Could not delete task.");
  }
}

fetchTasks();
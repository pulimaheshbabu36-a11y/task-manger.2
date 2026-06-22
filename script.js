const taskForm = document.getElementById("taskForm");

const API_URL = "http://localhost:5000/api/tasks";

taskForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const status = document.getElementById("status").value;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: title,
        description: description,
        status: status
      })
    });

    if (!response.ok) {
      alert("Task not added");
      return;
    }

    window.location.href = "tasks.html";
  } catch (error) {
    alert("Backend server is not running");
    console.log(error);
  }
});
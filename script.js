const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

//counter variable to track the task index

let taskIndex = 1;


taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskInput = document.getElementById("task-input");
  const taskText = taskInput.value.trim();

  if (taskText !== "") {
    // Create a new Task Item
    const taskItem = document.createElement("li");
    taskItem.classList.add("task-item");
    taskItem.textContent = `${taskIndex}- ${taskText}`;


taskItem.addEventListener("click", function (){
   console.log("Completed");
    this.classList.toggle("Completed");
})

    //Append the task item to the list
    taskList.appendChild(taskItem);

    // Increment the task index
    taskIndex++;
    // Clear the input field
    taskInput.value = "";
  }
});

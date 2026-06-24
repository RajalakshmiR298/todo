const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function addTask() {
    
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Task text
    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;
    taskSpan.classList.add("task-text");

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    // Toggle completion when the task text is clicked
    taskSpan.addEventListener("click", () => {
        taskSpan.classList.toggle("completed");
    });

    // Delete task
    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    // Button container
    const btnGroup = document.createElement("div");
    btnGroup.classList.add("btn-group");

    // Add buttons to group
    btnGroup.appendChild(deleteBtn);

    // Add task text and buttons to list item
    li.appendChild(taskSpan);
    li.appendChild(btnGroup);

    // Add list item to task list
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";
}

// Add button click
addBtn.addEventListener("click", addTask);

// Enter key support
taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});
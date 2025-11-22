const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e){
    if (e.key === "Enter") addTask();
});

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span class="taskText">${taskText}</span>
        <button class="deleteBtn">X</button>
    `;

    li.addEventListener("click", function(e){
        if (e.target.classList.contains("deleteBtn")) {
            li.remove();
        } else {
            li.classList.toggle("completed");
        }
    });

    taskList.appendChild(li);
    taskInput.value = "";
}
 
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>

        <div class="task-buttons">
            <button class="complete-btn">✔</button>
            <button class="delete-btn">🗑</button>
        </div>
    `;

    li.querySelector(".complete-btn").addEventListener("click", () => {
        li.querySelector("span").classList.toggle("completed");
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
    });

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
const input = document.getElementById("todo-input")
const addbtn = document.getElementById("add_button")
const clearbtn = document.getElementById("clear_button")
const list = document.getElementById("todo-list")

const saved = localStorage.getItem("todos")
const todos = saved ? JSON.parse(saved) : [];

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function createTodoNode(todo, index) {
    const li = document.createElement("li")
    const checkbox = document.createElement("input")
    checkbox.type = "checkbox";
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked
        render();
        saveTodos();
    })

    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    if (todo.completed) {
        textSpan.classList.add("completed");
    }

    textSpan.addEventListener("dblclick", () => {
        const newText = prompt("Edit todo", todo.text);
        if (newText !== null && newText.trim() !== "") {
            todo.text = newText.trim()
            render();
            saveTodos();
        }
    });

    const delBtn = document.createElement("button");
    delBtn.innerHTML = "&times;";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => {
        todos.splice(index, 1);
        render();
        saveTodos();
    })

    const leftSide = document.createElement("div");
    leftSide.style.display = "flex";
    leftSide.style.alignItems = "center";
    leftSide.appendChild(checkbox);
    leftSide.appendChild(textSpan);

    li.appendChild(leftSide);
    li.appendChild(delBtn);
    return li;
}

function render() {
    list.innerHTML = "";
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index)
        list.appendChild(node)
    });
}

function addTodos() {
    const text = input.value.trim();
    if (!text) return;
    todos.push({ text, completed: false });
    input.value = "";
    render();
    saveTodos();
}

addbtn.addEventListener("click", addTodos);
input.addEventListener("keypress", (e) => {
    if (e.key === 'Enter') addTodos();
});

clearbtn.addEventListener("click", () => {
    if (todos.length > 0 && confirm("Are you sure you want to clear all tasks?")) {
        todos.length = 0;
        render();
        saveTodos();
    }
});
render();

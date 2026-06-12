let allTasks = {};
const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const tasks = document.querySelectorAll(".task");
const columns = [todo, progress, done];
tasks.forEach((task) => {
  task.addEventListener("drag", (e) => {
    drapElement = task;
  });
});
const dragEnterOnColumn = (column) => {
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  });
  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });
  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  column.addEventListener("drop", (e) => {
    e.preventDefault();
    column.appendChild(drapElement);
    column.classList.remove("hover-over");

    columns.forEach((col) => {
      const tasks = col.querySelectorAll(".task");
      const count = col.querySelector(".right");
      count.innerText = tasks.length;
    });
  });
};
dragEnterOnColumn(todo);
dragEnterOnColumn(progress);
dragEnterOnColumn(done);

// Add new task feature
const toggleAddTask = document.querySelector("#toggle-model");
const bg = document.querySelector(".bg");
const model = document.querySelector(".model");
const addNewTask = document.querySelector("#add-new-task");

toggleAddTask.addEventListener("click", (e) => {
  model.classList.add("active");
});
bg.addEventListener("click", (e) => {
  model.classList.remove("active");
});

addNewTask.addEventListener("click", (e) => {
  const taskInput = document.querySelector("#taskInput").value;
  const taskDesc = document.querySelector("#taskDesc").value;

  const div = document.createElement("div");
  div.classList.add("task");
  div.setAttribute("draggable", "true");

  div.innerHTML = `
        <h2>${taskInput}</h2>
        <p>${taskDesc}</p>
        <button>Delete</button>
    `;
  todo.appendChild(div);

  const deleteBtn = div.querySelector("button");
  deleteBtn.addEventListener("click", () =>{
    div.remove();
  })

  columns.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");
    allTasks[col.id] = Array.from(tasks).map(t => {
      return {
        title: t.querySelector("h2").innerText,
        description: t.querySelector("p").innerText
      }
    });
    count.innerText = tasks.length;
  });

  div.addEventListener("drag", (e) => {
    drapElement = div;
  });

  model.classList.remove("active");
});

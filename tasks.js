const fs = require("fs");

const FILE = "./tasks.json";

function loadTasks() {

    if (!fs.existsSync(FILE)) {
        return [];
    }

    const data = fs.readFileSync(FILE, "utf8");

    if (data.trim() === "") {
        return [];
    }

    return JSON.parse(data);
}

function saveTasks(tasks) {

    fs.writeFileSync(
        FILE,
        JSON.stringify(tasks, null, 2)
    );
}

function addTask(title, priority) {

    const tasks = loadTasks();

    const newTask = {
        id: Date.now(),
        title: title,
        priority: priority
    };

    tasks.push(newTask);

    saveTasks(tasks);

    console.log("Task Added!");
}

function viewTasks() {

    const tasks = loadTasks();

    if (tasks.length === 0) {

        console.log("No Tasks Found.");

        return;
    }

    tasks.forEach((task, index) => {

        console.log(
            `${index + 1}. ${task.title} | Priority: ${task.priority} | ID: ${task.id}`
        );
    });
}

function updateTask(id, newTitle) {

    const tasks = loadTasks();

    const task = tasks.find(
        t => t.id == id
    );

    if (!task) {

        console.log("Task Not Found.");

        return;
    }

    task.title = newTitle;

    saveTasks(tasks);

    console.log("Task Updated.");
}

function deleteTask(id) {

    let tasks = loadTasks();

    const before = tasks.length;

    tasks = tasks.filter(
        t => t.id != id
    );

    if (tasks.length === before) {

        console.log("Task Not Found.");

        return;
    }

    saveTasks(tasks);

    console.log("Task Deleted.");
}

function updatePriority(id, newPriority) {

    const tasks = loadTasks();

    const task = tasks.find(
        t => t.id == id
    );

    if (!task) {

        console.log("Task Not Found.");

        return;
    }

    task.priority = newPriority;

    saveTasks(tasks);

    console.log("Priority Updated.");
}

module.exports = {
    addTask,
    viewTasks,
    updateTask,
    deleteTask,
    updatePriority
};
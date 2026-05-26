const readline = require("readline");

const {
    addTask,
    viewTasks,
    updateTask,
    deleteTask,
    updatePriority
} = require("./tasks");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu() {

    console.log("\n===== TASK MANAGER =====");
    console.log("1. View Tasks");
    console.log("2. Add Task");
    console.log("3. Update Task");
    console.log("4. Delete Task");
    console.log("5. Update Priority");
    console.log("6. Exit");

    rl.question(
        "Choose option: ",
        function(choice) {

            if (choice === "1") {

                viewTasks();

                showMenu();
            }

            else if (choice === "2") {

                rl.question(
                    "Enter Task Title: ",
                    function(title) {

                        rl.question(
                            "Enter Priority (High/Medium/Low): ",
                            function(priority) {

                                addTask(
                                    title,
                                    priority
                                );

                                showMenu();
                            }
                        );
                    }
                );
            }

            else if (choice === "3") {

                viewTasks();

                rl.question(
                    "Enter Task ID: ",
                    function(id) {

                        rl.question(
                            "New Title: ",
                            function(newTitle) {

                                updateTask(
                                    id,
                                    newTitle
                                );

                                showMenu();
                            }
                        );
                    }
                );
            }

            else if (choice === "4") {

                viewTasks();

                rl.question(
                    "Enter Task ID: ",
                    function(id) {

                        deleteTask(id);

                        showMenu();
                    }
                );
            }

           else if (choice === "5") {

    viewTasks();

    rl.question(
        "Enter Task ID: ",
        function(id) {

            rl.question(
                "New Priority (High/Medium/Low): ",
                function(priority) {

                    updatePriority(
                        id,
                        priority
                    );

                    showMenu();
                }
            );
        }
    );
}

else if (choice === "6") {

    console.log("Goodbye!");

    rl.close();
}

            else {

                console.log(
                    "Invalid Choice."
                );

                showMenu();
            }
        }
    );
}

showMenu();
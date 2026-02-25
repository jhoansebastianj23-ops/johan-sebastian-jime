
function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 1, nombre: "Juan Pérez" });
        }, 1500);
    });
}

function getTasksByUser(userId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                "Hacer la tarea",
                "Estudiar Async/Await",
                "Practicar JavaScript"
            ]);
        }, 1000);
    });
}

async function loadUserTasks() {
    try {
        const user = await getUser();
        const tasks = await getTasksByUser(user.id);

        console.log("Usuario:", user.nombre);
        console.log("Tareas:");
        console.log(tasks);
    } catch (error) {
        console.error("Error:", error);
    }
}

// Llamamos la función
loadUserTasks();
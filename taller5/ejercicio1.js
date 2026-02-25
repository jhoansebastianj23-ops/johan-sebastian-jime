
function getUsers() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const error = false; // Cambia a true para probar el error

            if (!error) {
                resolve([
                    { id: 1, nombre: "Juan" },
                    { id: 2, nombre: "María" },
                    { id: 3, nombre: "Carlos" }
                ]);
            } else {
                reject("Error al cargar los usuarios");
            }
        }, 2000);
    });
}

async function loadUsers() {
    try {
        const users = await getUsers();
        console.log("Usuarios cargados:");
        console.log(users);
    } catch (error) {
        console.error("Ocurrió un error:", error);
    }
}

// Llamamos la función
loadUsers();
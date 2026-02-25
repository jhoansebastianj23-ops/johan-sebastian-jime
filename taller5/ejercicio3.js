
function login(email, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const emailCorrecto = "admin@gmail.com";
            const passwordCorrecto = "123456";

            if (email === emailCorrecto && password === passwordCorrecto) {
                resolve("Login exitoso");
            } else {
                reject("Credenciales incorrectas");
            }
        }, 2000);
    });
}

async function startLogin() {
    try {
        const mensaje = await login("admin@gmail.com", "123456");
        console.log(mensaje);
    } catch (error) {
        console.error(error);
    }
}

// Llamamos la función
startLogin();
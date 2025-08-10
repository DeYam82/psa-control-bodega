document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // Credenciales de administrador
            const ADMIN_USER = 'admin';
            const ADMIN_PASS = 'clave123';

            if (username === ADMIN_USER && password === ADMIN_PASS) {
                // Autenticación exitosa, redirigir al formulario
                window.location.href = 'formulario.html';
            } else {
                // Credenciales incorrectas, mostrar mensaje de error
                errorMessage.textContent = 'Usuario o contraseña incorrectos.';
                errorMessage.style.display = 'block'; // Asegurarse de que el mensaje sea visible
            }
        });
    }
});
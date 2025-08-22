document.addEventListener('DOMContentLoaded', () => {
    const mensajeBienvenida = document.getElementById('mensaje-bienvenida');
    const tituloJuego = document.getElementById('titulo-juego');
    const logoutBtn = document.getElementById('logout-btn');

    // Función para obtener los datos del usuario de la sesión
    const getSessionUser = () => {
        const cookies = document.cookie.split('; ').reduce((acc, current) => {
            const [key, value] = current.split('=');
            acc[key] = value;
            return acc;
        }, {});
        
        return {
            username: cookies.username,
            rol: cookies.rol
        };
    };

    const user = getSessionUser();

    if (user.username && user.rol) {
        mensajeBienvenida.textContent = `Hola, ${decodeURIComponent(user.username)}! Tu rol es: ${user.rol}.`;
        tituloJuego.textContent = `¡Bienvenido a la Aventura!`;
    } else {
        // Si no hay sesión, redirigir al login
        alert('Necesitas iniciar sesión para acceder a esta página.');
        window.location.href = 'index.html';
    }

    // Lógica para el botón de cerrar sesión
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Borrar las cookies para cerrar la sesión
        document.cookie.split(';').forEach(c => {
            document.cookie = c.replace(/^ +/, '').replace(/=.*/, `=;expires=${new Date().toUTCString()};path=/`);
        });
        alert('Sesión cerrada correctamente.');
        window.location.href = 'index.html';
    });
});
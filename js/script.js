document.addEventListener('DOMContentLoaded', () => {

    // Lógica para la ventana modal de "Conoce más"
    const modalConoceMas = document.getElementById("modal-conoce-mas");
    const modalBodyConoceMas = document.getElementById("modal-body-conoce-mas");
    const btnConoceMas = document.getElementById("main-btn-conoce-mas");

    btnConoceMas.addEventListener('click', () => {
        modalBodyConoceMas.innerHTML = `
            <h2>Acerca de la plataforma</h2>
            <p>La idea de "Asistente Virtual Educativo" nació de la necesidad de crear una herramienta que combine la diversión de los videojuegos con la importancia del aprendizaje. Nos dimos cuenta de que los niños aprenden mejor cuando están comprometidos y motivados, y no hay mejor manera de lograrlo que a través del juego.</p>
            <p>Nuestro equipo de educadores, diseñadores y desarrolladores se unió para crear una plataforma que no solo enseña, sino que inspira a los niños a explorar, a resolver problemas y a desarrollar habilidades esenciales para la vida de una manera única y entretenida. Como estudiantes de sexto semestre, este proyecto representa nuestro esfuerzo por aplicar conocimientos técnicos para crear una herramienta educativa y divertida.</p>
        `;
        modalConoceMas.style.display = "block";
    });

    // Lógica para las ventanas modales de las actividades
    const modalActividad = document.getElementById("modal-actividad");
    const modalBodyActividad = document.getElementById("modal-body-actividad");
    const activityCards = document.querySelectorAll(".actividad-card");

    activityCards.forEach(card => {
        card.addEventListener('click', () => {
            const activity = card.getAttribute('data-activity');
            let content = '';

            if (activity === 'aprender-letras') {
                content = '<img src="images/aprender-letras.png" alt="Aprender letras">';
            } else if (activity === 'dibujar') {
                content = '<img src="images/dibujar.png" alt="Dibujar">';
            } else if (activity === 'rompecabezas') {
                content = '<img src="images/rompecabezas.png" alt="Rompecabezas">';
            } else if (activity === 'juego-de-numeros') {
                content = '<img src="images/juego-de-numeros.png" alt="Juego de números">';
            } else if (activity === 'dias-de-la-semana') {
                content = '<img src="images/dias-de-la-semana.png" alt="Días de la semana">';
            } else if (activity === 'rutinas-diarias') {
                content = '<img src="images/rutinas-diarias.png" alt="Rutinas diarias">';
            }

            modalBodyActividad.innerHTML = content;
            modalActividad.style.display = "block";
        });
    });

    // Cierre de ambas ventanas modales
    document.querySelectorAll(".close-btn").forEach(btn => {
        btn.addEventListener('click', () => {
            modalConoceMas.style.display = "none";
            modalActividad.style.display = "none";
        });
    });

    window.addEventListener('click', (event) => {
        if (event.target == modalConoceMas) {
            modalConoceMas.style.display = "none";
        }
        if (event.target == modalActividad) {
            modalActividad.style.display = "none";
            const video = modalBodyActividad.querySelector('video');
            if (video) {
                video.pause();
            }
        }
    });

});
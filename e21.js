document.addEventListener('DOMContentLoaded', function() {
    const btnMostrarTareas = document.getElementById('btn-mostrar-tareas');
    const listaTareas = document.getElementById('lista-tareas');
    
    btnMostrarTareas.addEventListener('click', function() {
        const jsonTareas = `
        [
            {"titulo": "Estudiar JavaScript", "completada": true},
            {"titulo": "Hacer ejercicio", "completada": false},
            {"titulo": "Leer un libro", "completada": true},
            {"titulo": "Preparar la cena", "completada": false}
        ]
        `;
        
        const tareas = JSON.parse(jsonTareas);
        
        listaTareas.innerHTML = '';
        
        tareas.forEach(tarea => {
            const li = document.createElement('li');
            li.textContent = tarea.titulo;
            
            if (tarea.completada) {
                li.classList.add('tarea-completada');
            }
            
            listaTareas.appendChild(li);
        });
    });
});
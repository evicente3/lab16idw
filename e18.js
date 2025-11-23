document.addEventListener('DOMContentLoaded', function() {
    const btnMostrarLibros = document.getElementById('btn-mostrar-libros');
    const tablaLibros = document.getElementById('tabla-libros');
    btnMostrarLibros.addEventListener('click', function() {
        const jsonLibros = `
        [
            {"titulo": "Cien años de soledad", "autor": "Gabriel García Márquez"},
            {"titulo": "1984", "autor": "George Orwell"},
            {"titulo": "El Quijote", "autor": "Miguel de Cervantes"},
            {"titulo": "Rayuela", "autor": "Julio Cortázar"}
        ]
        `;
        const libros = JSON.parse(jsonLibros);
        const tabla = document.createElement('table');
        const thead = document.createElement('thead');
        const trHead = document.createElement('tr');
        const thTitulo = document.createElement('th');
        thTitulo.textContent = 'Título';
        const thAutor = document.createElement('th');
        thAutor.textContent = 'Autor';
        trHead.appendChild(thTitulo);
        trHead.appendChild(thAutor);
        thead.appendChild(trHead);
        tabla.appendChild(thead);
        const tbody = document.createElement('tbody');
        libros.forEach(libro => {
            const tr = document.createElement('tr');
            const tdTitulo = document.createElement('td');
            tdTitulo.textContent = libro.titulo;
            const tdAutor = document.createElement('td');
            tdAutor.textContent = libro.autor;
            tr.appendChild(tdTitulo);
            tr.appendChild(tdAutor);
            tbody.appendChild(tr);
        });
        tabla.appendChild(tbody);
        tablaLibros.innerHTML = '';
        tablaLibros.appendChild(tabla);
    });
});
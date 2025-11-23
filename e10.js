document.addEventListener('DOMContentLoaded', function() {
    const btnGenerarTabla = document.getElementById('btn-generar-tabla');
    const tablaProductos = document.getElementById('tabla-productos');
    const productos = [
        { nombre: "Laptop", precio: 3500 },
        { nombre: "Mouse", precio: 80 },
        { nombre: "Teclado", precio: 120 },
        { nombre: "Monitor", precio: 800 }
    ];
    btnGenerarTabla.addEventListener('click', function() {
        tablaProductos.innerHTML = '';

        const tabla = document.createElement('table');
        const thead = document.createElement('thead');
        const trHead = document.createElement('tr');
        const thNombre = document.createElement('th');
        thNombre.textContent = 'Nombre';
        const thPrecio = document.createElement('th');
        thPrecio.textContent = 'Precio';
        trHead.appendChild(thNombre);
        trHead.appendChild(thPrecio);
        thead.appendChild(trHead);
        tabla.appendChild(thead);
        const tbody = document.createElement('tbody');
        productos.forEach(producto => {
            const tr = document.createElement('tr');
            const tdNombre = document.createElement('td');
            tdNombre.textContent = producto.nombre;
            const tdPrecio = document.createElement('td');
            tdPrecio.textContent = `S/. ${producto.precio}`;
            tr.appendChild(tdNombre);
            tr.appendChild(tdPrecio);
            tbody.appendChild(tr);
        });
        tabla.appendChild(tbody);
        tablaProductos.appendChild(tabla);
    });
});
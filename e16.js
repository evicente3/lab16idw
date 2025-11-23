document.addEventListener('DOMContentLoaded', function() {
    const btnMostrarProductos = document.getElementById('btn-mostrar-productos');
    const listaProductos = document.getElementById('lista-productos');
    
    btnMostrarProductos.addEventListener('click', function() {
        const productos = [
            { nombre: "Laptop", precio: 3500 },
            { nombre: "Mouse", precio: 80 },
            { nombre: "Teclado", precio: 120 },
            { nombre: "Monitor", precio: 800 }
        ];
        
        const jsonProductos = JSON.stringify(productos);
        const productosParseados = JSON.parse(jsonProductos);
        
        listaProductos.innerHTML = '';
        
        productosParseados.forEach(producto => {
            const li = document.createElement('li');
            li.textContent = producto.nombre;
            listaProductos.appendChild(li);
        });
    });
});
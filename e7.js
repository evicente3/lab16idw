document.addEventListener('DOMContentLoaded', function() {
    const inputElemento = document.getElementById('input-elemento');
    const btnAgregar = document.getElementById('btn-agregar');
    const btnEliminarUltimo = document.getElementById('btn-eliminar-ultimo');
    const listaElementos = document.getElementById('lista-elementos');
    
    btnAgregar.addEventListener('click', function() {
        const texto = inputElemento.value.trim();
        if (texto) {
            const nuevoElemento = document.createElement('li');
            nuevoElemento.textContent = texto;
            listaElementos.appendChild(nuevoElemento);
            inputElemento.value = '';
        }
    });
    
    btnEliminarUltimo.addEventListener('click', function() {
        const ultimoElemento = listaElementos.lastElementChild;
        if (ultimoElemento) {
            listaElementos.removeChild(ultimoElemento);
        }
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const contador = document.getElementById('contador');
    const btnIncrementar = document.getElementById('btn-incrementar');
    const btnDecrementar = document.getElementById('btn-decrementar');
    const mensajeContador = document.getElementById('mensaje-contador');
    
    let valor = 0;
    
    btnIncrementar.addEventListener('click', function() {
        valor++;
        contador.textContent = valor;
        mensajeContador.textContent = '';
    });
    
    btnDecrementar.addEventListener('click', function() {
        if (valor > 0) {
            valor--;
            contador.textContent = valor;
            mensajeContador.textContent = '';
        } else {
            mensajeContador.textContent = 'El contador no puede ser menor a cero';
            mensajeContador.className = 'error';
        }
    });
});
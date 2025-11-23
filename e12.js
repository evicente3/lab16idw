document.addEventListener('DOMContentLoaded', function() {
    const cuadrado = document.getElementById('cuadrado-animado');
    const btnMover = document.getElementById('btn-mover');
    const btnReiniciar = document.getElementById('btn-reiniciar');
    
    btnMover.addEventListener('click', function() {
        cuadrado.classList.add('mover');
    });
    
    btnReiniciar.addEventListener('click', function() {
        cuadrado.classList.remove('mover');
    });
});
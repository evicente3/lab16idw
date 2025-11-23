document.addEventListener('DOMContentLoaded', function() {
    const miniaturas = document.querySelectorAll('.miniatura');
    const imagenPrincipal = document.getElementById('imagen-principal');
    
    miniaturas.forEach(miniatura => {
        miniatura.addEventListener('click', function() {
            imagenPrincipal.src = miniatura.src;
        });
    });
});
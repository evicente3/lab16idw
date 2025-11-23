document.getElementById('btn-modo-oscuro').addEventListener('click', function() {
    document.body.classList.toggle('modo-oscuro');
    if (document.body.classList.contains('modo-oscuro')) {
        this.textContent = 'Desactivar modo oscuro';
    } else {
        this.textContent = 'Activar modo oscuro';
    }
});
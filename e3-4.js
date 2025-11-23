document.addEventListener('DOMContentLoaded', function() {
    const textoParrafo = document.getElementById('texto-parrafo');
    const btnCambiarTexto = document.getElementById('btn-cambiar-texto');
    
    let textoOriginal = true;
    
    btnCambiarTexto.addEventListener('click', function() {
        if (textoOriginal) {
            textoParrafo.textContent = 'Texto cambiado';
        } else {
            textoParrafo.textContent = 'Texto original';
        }
        textoOriginal = !textoOriginal;
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formulario-validacion');
    const nombreInput = document.getElementById('nombre');
    const correoInput = document.getElementById('correo');
    
    formulario.addEventListener('submit', function(event) {
        event.preventDefault();

        limpiarErrores();
        
        let hayErrores = false;

        if (!nombreInput.value.trim()) {
            mostrarError(nombreInput, 'El nombre es obligatorio');
            hayErrores = true;
        }

        if (!correoInput.value.trim()) {
            mostrarError(correoInput, 'El correo es obligatorio');
            hayErrores = true;
        } else if (!validarEmail(correoInput.value)) {
            mostrarError(correoInput, 'El formato del correo no es válido');
            hayErrores = true;
        }
        
        if (!hayErrores) {
            alert('Formulario enviado correctamente');
            formulario.reset();
        }
    });
    
    function mostrarError(input, mensaje) {
        const error = document.createElement('span');
        error.textContent = mensaje;
        error.className = 'error';
        input.parentNode.appendChild(error);
    }
    
    function limpiarErrores() {
        const errores = document.querySelectorAll('.error');
        errores.forEach(error => error.remove());
    }
    
    function validarEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
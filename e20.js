document.addEventListener('DOMContentLoaded', function() {
    const inputNombreUsuario = document.getElementById('input-nombre-usuario');
    const btnGuardarUsuario = document.getElementById('btn-guardar-usuario');
    
    btnGuardarUsuario.addEventListener('click', function() {
        const nombre = inputNombreUsuario.value.trim();
        
        if (nombre) {
            const usuario = {
                nombre: nombre,
                fecha: new Date().toLocaleString()
            };
            
            const jsonUsuario = JSON.stringify(usuario);
            console.log('Datos del usuario:', jsonUsuario);
            alert('Datos guardados en consola');
            inputNombreUsuario.value = '';
        } else {
            alert('Por favor, ingresa tu nombre');
        }
    });
});
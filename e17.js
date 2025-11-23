document.addEventListener('DOMContentLoaded', function() {
    const btnGuardarLocal = document.getElementById('btn-guardar-local');
    const btnRecuperarLocal = document.getElementById('btn-recuperar-local');
    const datosUsuario = document.getElementById('datos-usuario');
    btnGuardarLocal.addEventListener('click', function() {
        const usuario = {
            nombre: "Carlos",
            correo: "carlos@example.com",
            rol: "Administrador"
        };
        
        const jsonUsuario = JSON.stringify(usuario);
        localStorage.setItem("usuario", jsonUsuario);
        alert('Datos guardados en localStorage');
    });
    btnRecuperarLocal.addEventListener('click', function() {
        const datos = localStorage.getItem("usuario");
        if (datos) {
            const usuario = JSON.parse(datos);
            datosUsuario.innerHTML = `
                <h3>Datos del usuario:</h3>
                <p>Nombre: ${usuario.nombre}</p>
                <p>Correo: ${usuario.correo}</p>
                <p>Rol: ${usuario.rol}</p>
            `;
        } else {
            datosUsuario.innerHTML = '<p>No hay datos guardados</p>';
        }
    });
});
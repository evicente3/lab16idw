document.addEventListener('DOMContentLoaded', function() {
    const formularioUsuario = document.getElementById('formulario-usuario');
    const tablaUsuarios = document.querySelector('#tabla-usuarios tbody');
    let usuarios = [];
    let usuarioEditando = null;
    formularioUsuario.addEventListener('submit', function(event) {
        event.preventDefault();
        const nombre = document.getElementById('nombre-usuario').value;
        const edad = document.getElementById('edad-usuario').value;
        if (usuarioEditando) {
            usuarioEditando.nombre = nombre;
            usuarioEditando.edad = edad;
            usuarioEditando = null;
            formularioUsuario.querySelector('button[type="submit"]').textContent = 'Agregar usuario';
        } else {
            const usuario = {
                id: Date.now(),
                nombre: nombre,
                edad: edad
            };
            usuarios.push(usuario);
        }
        actualizarTabla();
        formularioUsuario.reset();
    });
    function actualizarTabla() {
        tablaUsuarios.innerHTML = '';
        usuarios.forEach(usuario => {
            const tr = document.createElement('tr');
            tr.dataset.id = usuario.id;
            const tdNombre = document.createElement('td');
            tdNombre.textContent = usuario.nombre;
            const tdEdad = document.createElement('td');
            tdEdad.textContent = usuario.edad;
            const tdAcciones = document.createElement('td');
            const btnEditar = document.createElement('button');
            btnEditar.textContent = 'Editar';
            btnEditar.addEventListener('click', function() {
                editarUsuario(usuario);
            });
            const btnEliminar = document.createElement('button');
            btnEliminar.textContent = 'Eliminar';
            btnEliminar.addEventListener('click', function() {
                eliminarUsuario(usuario.id);
            });
            tdAcciones.appendChild(btnEditar);
            tdAcciones.appendChild(btnEliminar);
            tr.appendChild(tdNombre);
            tr.appendChild(tdEdad);
            tr.appendChild(tdAcciones);
            tablaUsuarios.appendChild(tr);
        });
    }
    function editarUsuario(usuario) {
        document.getElementById('nombre-usuario').value = usuario.nombre;
        document.getElementById('edad-usuario').value = usuario.edad;
        usuarioEditando = usuario;
        formularioUsuario.querySelector('button[type="submit"]').textContent = 'Actualizar usuario';
    }
    function eliminarUsuario(id) {
        usuarios = usuarios.filter(usuario => usuario.id !== id);
        actualizarTabla();
    }
});
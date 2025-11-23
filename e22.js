document.addEventListener('DOMContentLoaded', function() {
    const formularioPerfil = document.getElementById('formulario-perfil');
    const perfilGuardado = document.getElementById('perfil-guardado');
    
    // Cargar perfil si existe
    cargarPerfil();
    
    formularioPerfil.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const nombre = document.getElementById('nombre-perfil').value;
        const edad = document.getElementById('edad-perfil').value;
        const pais = document.getElementById('pais-perfil').value;
        
        const perfil = {
            nombre: nombre,
            edad: edad,
            pais: pais,
            fechaActualizacion: new Date().toLocaleString()
        };
        
        // Guardar en localStorage
        const jsonPerfil = JSON.stringify(perfil);
        localStorage.setItem('perfil', jsonPerfil);
        
        // Mostrar perfil guardado
        mostrarPerfil(perfil);
        
        // Limpiar formulario
        formularioPerfil.reset();
    });
    
    function cargarPerfil() {
        const datos = localStorage.getItem('perfil');
        
        if (datos) {
            const perfil = JSON.parse(datos);
            mostrarPerfil(perfil);
            
            // Rellenar formulario con datos existentes
            document.getElementById('nombre-perfil').value = perfil.nombre;
            document.getElementById('edad-perfil').value = perfil.edad;
            document.getElementById('pais-perfil').value = perfil.pais;
        }
    }
    
    function mostrarPerfil(perfil) {
        perfilGuardado.innerHTML = `
            <h3>Perfil guardado:</h3>
            <p><strong>Nombre:</strong> ${perfil.nombre}</p>
            <p><strong>Edad:</strong> ${perfil.edad}</p>
            <p><strong>País:</strong> ${perfil.pais}</p>
            <p><strong>Última actualización:</strong> ${perfil.fechaActualizacion}</p>
        `;
    }
});
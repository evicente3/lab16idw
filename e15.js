document.addEventListener('DOMContentLoaded', function() {
    const btnConvertirObjeto = document.getElementById('btn-convertir-objeto');
    const resultadoObjeto = document.getElementById('resultado-objeto');
    
    btnConvertirObjeto.addEventListener('click', function() {
        const cadenaJson = '{"nombre":"Ana","edad":25,"ciudad":"Arequipa"}';
        const objeto = JSON.parse(cadenaJson);
        
        resultadoObjeto.textContent = `Nombre: ${objeto.nombre}, Edad: ${objeto.edad}, Ciudad: ${objeto.ciudad}`;
    });
});
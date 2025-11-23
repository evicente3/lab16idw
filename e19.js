document.addEventListener('DOMContentLoaded', function() {
    const btnModificarJson = document.getElementById('btn-modificar-json');
    const jsonOriginal = document.getElementById('json-original');
    const jsonModificado = document.getElementById('json-modificado');
    btnModificarJson.addEventListener('click', function() {
        const jsonString = '{"nombre":"Ana","edad":25,"ciudad":"Arequipa"}';
        jsonOriginal.textContent = `JSON Original: ${jsonString}`;
        const objeto = JSON.parse(jsonString);
        objeto.edad = 26;
        const jsonModificadoString = JSON.stringify(objeto);
        jsonModificado.textContent = `JSON Modificado: ${jsonModificadoString}`;
    });
});
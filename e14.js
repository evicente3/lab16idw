document.addEventListener('DOMContentLoaded', function() {
    const btnConvertirJson = document.getElementById('btn-convertir-json');
    const resultadoJson = document.getElementById('resultado-json');
    
    btnConvertirJson.addEventListener('click', function() {
        const persona = {
            nombre: "Ana",
            edad: 25,
            ciudad: "Arequipa"
        };
        
        const jsonPersona = JSON.stringify(persona);
        resultadoJson.textContent = jsonPersona;
        console.log(jsonPersona);
    });
});
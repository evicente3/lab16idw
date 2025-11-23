document.addEventListener('DOMContentLoaded', function() {
    const listaDelegacion = document.getElementById('lista-delegacion');
    
    listaDelegacion.addEventListener('click', function(event) {
        if (event.target.tagName === 'LI') {
            event.target.remove();
        }
    });
});
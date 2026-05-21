// Esperamos a que todo el HTML cargue
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleccionamos el formulario usando su ID
    const formContacto = document.getElementById('form-contacto');

    // Añadimos un "escuchador de eventos" para cuando se envíe (submit)
    formContacto.addEventListener('submit', function(evento) {
        
        // Previene que la página se recargue (comportamiento por defecto)
        evento.preventDefault();

        // Recogemos los valores de los inputs
        const emailIngresado = document.getElementById('email').value;
        const mensajeIngresado = document.getElementById('mensaje').value;

        // url 
        const endpointFormspree = "https://formspree.io/f/mojrydoo";

        // Enviamos los datos a Formspree
        fetch(endpointFormspree, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            // Empaquetamos los datos en formato JSON
            body: JSON.stringify({
                email: emailIngresado,
                mensaje: mensajeIngresado
            })
        })
        .then(response => {
            if (response.ok) {
                // Si el envío fue exitoso, mostramos tu alerta personalizada
                alert(`¡Mensaje enviado a las profundidades!\n\nPronto recibiremos el pacto desde la cuenta: ${emailIngresado}`);
                // Limpiamos los campos del formulario
                formContacto.reset();
            } else {
                // Si Formspree devuelve un error
                alert("Hubo un error en el ritual. No pudimos enviar el mensaje.");
            }
        })
        .catch(error => {
            // Si hay un error de conexión (sin internet, etc.)
            alert("Las conexiones con el inframundo están fallando. Revisa tu internet.");
        });
    });
});
function mostrarMotivacion() {
    const mensajes = [
        "¡Sigue adelante! Cada paso que das te acerca más a tu meta. 🚀📚"
        , "¡Eres capaz de lograr cosas increíbles! 🌟💪"
        , "¡No te rindas! La perseverancia es la clave del éxito. 🔑🏆"
        , "¡Cada día es una nueva oportunidad para aprender y crecer! 🌱📖"
    ];
    const random = Math.floor(Math.random() * mensajes.length);
    document.getElementById("motivacion").innerText = mensajes[random];
}
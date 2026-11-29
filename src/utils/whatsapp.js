export function crearEnlaceWhatsApp(telefono, mensaje) {
    const esDispositivoMovil =
        /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const texto = encodeURIComponent(mensaje);

    return esDispositivoMovil
        ? `https://wa.me/${telefono}?text=${texto}`
        : `https://web.whatsapp.com/send?phone=${telefono}&text=${texto}`;
}

export function abrirChatWhatsApp(url) {
    const ventana = window.open(url, "_blank");
    if (!ventana) return false;

    ventana.opener = null;
    return true;
}

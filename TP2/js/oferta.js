$(document).ready(function() {
  // Establecer la duración de la oferta (por ejemplo, 2 minutos desde ahora)
  const tiempoLimite = new Date().getTime() + (2 * 60 * 1000);

  const temporizador = setInterval(function() {
    const ahora = new Date().getTime();
    const diferencia = tiempoLimite - ahora;

    if (diferencia <= 0) {
      clearInterval(temporizador);
      $("#tiempo-restante").text("00:00");
      $("#btn-creatina").prop("disabled", true).text("Oferta finalizada ❌");
      $(".temporizador").css("color", "red");
      return;
    }

    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    // Actualiza el contador visualmente
    $("#tiempo-restante").text(
      `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`
    );
  }, 1000);
});

const urlBase = "https://mindicador.cl/api/";
const boton = document.getElementById("convertir");

boton.addEventListener("click", async () => {
  const monto = document.getElementById("monto").value;
  const moneda = document.getElementById("moneda").value;
  const resultado = document.getElementById("resultado");

  if (!monto) {
    resultado.textContent = "Por favor ingresa un monto válido.";
    return;
  }

  try {
    const res = await fetch(urlBase + moneda);
    if (!res.ok) throw new Error("No se pudo obtener la información");

    const data = await res.json();
    const valorHoy = data.serie[0].valor;

    const conversion = (monto / valorHoy).toFixed(2);
    resultado.textContent = `💰 $${monto} CLP son ${conversion} ${moneda.toUpperCase()}`;

    // Llamar a la función para mostrar el gráfico
    mostrarGrafico(data.serie.slice(0, 10).reverse());
  } catch (error) {
    console.log("Error al conectar con la API, usando datos locales...", error);

    // Si falla el fetch, usamos el JSON local
    const resLocal = await fetch("js/datos.json");
    const dataLocal = await resLocal.json();

    const valorLocal = dataLocal[moneda].valor;
    const conversion = (monto / valorLocal).toFixed(2);
    resultado.textContent = `💰 $${monto} CLP son ${conversion} ${moneda.toUpperCase()} (modo offline)`;
  }
});

function mostrarGrafico(serie) {
  const ctx = document.getElementById("grafico").getContext("2d");
  const fechas = serie.map(d => d.fecha.split("T")[0]);
  const valores = serie.map(d => d.valor);

  new Chart(ctx, {
    type: "line",
    data: {
      labels: fechas,
      datasets: [{
        label: "Historial últimos 10 días",
        data: valores,
        borderWidth: 2,
        fill: false,
      }]
    },
  });
}

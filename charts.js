// charts.js
let chartInstance = null;

function actualizarTablaYGrafico(entries) {
  // Tabla
  const tbody = $('#tablaDatos');
  tbody.empty();

  entries.forEach((entry, index) => {
    const candidato = entry["8_Por_cul_candidato_"] || "-";
    const edad = entry["2_Por_favor_indique_"] ? entry["2_Por_favor_indique_"].join(", ") : "-";
    const sexo = entry["3_Por_favor_indique_"] || "-";
    const fila = `<tr>
      <td>${index + 1}</td>
      <td>${candidato}</td>
      <td>${edad}</td>
      <td>${sexo}</td>
    </tr>`;
    tbody.append(fila);
  });

  // Gráfico
  const conteo = {};
  entries.forEach(entry => {
    const candidato = entry["8_Por_cul_candidato_"] ? entry["8_Por_cul_candidato_"].trim() : "No definido";
    conteo[candidato] = (conteo[candidato] || 0) + 1;
  });

  const labels = Object.keys(conteo);
  const data = Object.values(conteo);
  const colores = labels.map(() => generarColorAleatorio());

  const ctx = document.getElementById('candidatoChart').getContext('2d');
  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Cantidad de votos por candidato',
        data: data,
        backgroundColor: colores
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

function generarColorAleatorio() {
  const r = Math.floor(Math.random() * 255);
  const g = Math.floor(Math.random() * 255);
  const b = Math.floor(Math.random() * 255);
  return `rgba(${r}, ${g}, ${b}, 0.6)`;
}

// map.js
let map = null;
let markersLayer = null;

function inicializarMapa() {
  if (!map) {
    map = L.map('map').setView([-24.8, -65.4], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
    markersLayer = L.layerGroup().addTo(map);
  }
}

function actualizarMapa(entries) {
  if (!map) inicializarMapa();
  markersLayer.clearLayers();

  entries.forEach(entry => {
    if (entry["1_Geolocalizacin"] && entry["1_Geolocalizacin"].latitude && entry["1_Geolocalizacin"].longitude) {
      const lat = entry["1_Geolocalizacin"].latitude;
      const lng = entry["1_Geolocalizacin"].longitude;

      const popupContent = `<strong>Encuesta:</strong><br>
        Usuario: ${entry.created_by || '-'}<br>
        Edad: ${entry["2_Por_favor_indique_"] ? entry["2_Por_favor_indique_"].join(", ") : '-'}<br>
        Sexo: ${entry["3_Por_favor_indique_"] || '-'}<br>
        Candidato: ${entry["8_Por_cul_candidato_"] || '-'}`;

      L.marker([lat, lng]).addTo(markersLayer).bindPopup(popupContent);
    }
  });
}

// datacollect.js
function obtenerTokenYDatos() {
  const params = {
    grant_type: API_CONFIG.grant_type,
    client_id: API_CONFIG.client_id,
    client_secret: API_CONFIG.client_secret
  };

  $.ajax({
    url: API_CONFIG.tokenUrl,
    type: 'POST',
    contentType: 'application/json',
    data: JSON.stringify(params),
    success: function(response) {
      const token = response.access_token;
      obtenerEntradas(token);
    },
    error: function(xhr) {
      console.error("Error al obtener token:", xhr.responseText);
    }
  });
}

function obtenerEntradas(token) {
  const url = `https://five.epicollect.net/api/export/entries/${API_CONFIG.projectSlug}?form_ref=${API_CONFIG.formRef}`;

  $.ajax({
    url: url,
    type: 'GET',
    headers: { Authorization: 'Bearer ' + token },
    success: function(response) {
      const entries = response.data.entries;
      actualizarMapa(entries);
      actualizarTablaYGrafico(entries);
    },
    error: function(xhr) {
      console.error("Error al traer datos:", xhr.responseText);
    }
  });
}

//// datacollect.js

// let TOKEN = null; // Guardamos el token globalmente

// // Función para obtener el token
// function obtenerToken() {
//   const params = {
//     grant_type: API_CONFIG.grant_type,
//     client_id: API_CONFIG.client_id,
//     client_secret: API_CONFIG.client_secret
//   };

//   return $.ajax({
//     url: API_CONFIG.tokenUrl,
//     type: 'POST',
//     contentType: 'application/json',
//     data: JSON.stringify(params)
//   }).then(response => {
//     TOKEN = response.access_token;

//     // Opcional: programar renovación del token antes de que expire
//     if (response.expires_in) {
//       setTimeout(obtenerToken, (response.expires_in - 60) * 1000); // renovar 1 minuto antes
//     }

//     return TOKEN;
//   }).catch(xhr => {
//     console.error("Error al obtener token:", xhr.responseText);
//   });
// }

// // Función para obtener entradas usando el token guardado
// function obtenerEntradas() {
//   if (!TOKEN) {
//     console.warn("Token no disponible. Solicitando uno nuevo...");
//     return obtenerToken().then(() => obtenerEntradas());
//   }

//   const url = `https://five.epicollect.net/api/export/entries/${API_CONFIG.projectSlug}?form_ref=${API_CONFIG.formRef}`;

//   $.ajax({
//     url: url,
//     type: 'GET',
//     headers: { Authorization: 'Bearer ' + TOKEN },
//     success: function(response) {
//       const entries = response.data.entries;
//       actualizarMapa(entries);
//       actualizarTablaYGrafico(entries);
//     },
//     error: function(xhr) {
//       console.error("Error al traer datos:", xhr.responseText);

//       // Si da error 401 (token expirado), renovar token
//       if (xhr.status === 401) {
//         TOKEN = null;
//         obtenerEntradas();
//       }
//     }
//   });
// }

// // Inicialización: obtener token y luego cargar datos
// obtenerToken().then(() => {
//   obtenerEntradas();

//   // Actualizar datos cada X minutos (ej: 5 min)
//   setInterval(obtenerEntradas, 5 * 60 * 1000);
// });

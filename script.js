// Guardar reporte en localStorage
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reporteForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value;
      const condicion = document.getElementById("condicion").value;
      const infraccion = document.getElementById("infraccion").value;
      const comentario = document.getElementById("comentario").value;
      const fecha = new Date().toLocaleString();

      const reporte = { fecha, nombre, condicion, infraccion, comentario };
      let reportes = JSON.parse(localStorage.getItem("reportes")) || [];
      reportes.push(reporte);
      localStorage.setItem("reportes", JSON.stringify(reportes));

      document.getElementById("mensaje").innerText = "✅ Reporte guardado";
      form.reset();
    });
  }

  // Mostrar reportes en admin.html
  const tabla = document.getElementById("tablaReportes");
  if (tabla) {
    let reportes = JSON.parse(localStorage.getItem("reportes")) || [];
    const tbody = tabla.querySelector("tbody");
    reportes.forEach(r => {
      const fila = document.createElement("tr");
      fila.innerHTML = `<td>${r.fecha}</td><td>${r.nombre}</td><td>${r.condicion}</td><td>${r.infraccion}</td><td>${r.comentario}</td>`;
      tbody.appendChild(fila);
    });
  }
});

// Exportar CSV
function descargarCSV() {
  let reportes = JSON.parse(localStorage.getItem("reportes")) || [];
  if (reportes.length === 0) {
    alert("No hay reportes para exportar");
    return;
  }

  let csv = "Fecha,Nombre,Condición,Infracción,Comentario\n";
  reportes.forEach(r => {
    csv += `"${r.fecha}","${r.nombre}","${r.condicion}","${r.infraccion}","${r.comentario}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "reportes.csv";
  link.click();
}

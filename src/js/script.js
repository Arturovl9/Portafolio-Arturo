// El PDF se genera con la impresión del navegador para que el texto sea
// real (seleccionable y legible por los ATS), no una imagen.
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('export-pdf-btn');
  if (!btn) return;
  const titulo = document.title;

  btn.addEventListener('click', function () {
    document.title = 'Arturo_Vega_CV'; // nombre sugerido del archivo
    window.print();
  });
  window.addEventListener('afterprint', function () {
    document.title = titulo;
  });
});

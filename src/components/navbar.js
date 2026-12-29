// Componente compartido: la barra de navegación de todas las páginas.
// Para añadir otra página, agrega una línea en "paginas".
(function () {
  const raiz = new URL('../../', document.currentScript.src);
  const paginas = [
    { nombre: 'Genérico', ruta: 'index.html' },
    { nombre: 'Soporte TI', ruta: 'src/soporte.html' }
  ];

  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.setAttribute('aria-label', 'Versiones del CV');

  const actual = location.pathname.endsWith('/') ? location.pathname + 'index.html' : location.pathname;

  paginas.forEach(function (p) {
    const a = document.createElement('a');
    const url = new URL(p.ruta, raiz);
    a.href = url.href;
    a.textContent = p.nombre;
    if (url.pathname === actual) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  });

  document.body.prepend(nav);
})();

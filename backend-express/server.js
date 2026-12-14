const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const novedades = [
  { id: 1, titulo: 'Novedades en NativeScript 8', categoria: 'Móvil', descripcion: 'Mejoras de rendimiento y compatibilidad con Angular.' },
  { id: 2, titulo: 'Estado reactivo con NgRx Store', categoria: 'Arquitectura', descripcion: 'Uso de actions, reducers y selectors en apps híbridas.' },
  { id: 3, titulo: 'APIs REST con Express y Ngrok', categoria: 'Backend', descripcion: 'Exposición de endpoints locales hacia dispositivos móviles.' },
  { id: 4, titulo: 'Persistencia con ApplicationSettings', categoria: 'Almacenamiento', descripcion: 'Guardado de preferencias clave-valor en Android e iOS.' }
];

app.get('/api/novedades', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase();

  if (!q) {
    return res.json(novedades);
  }

  const filtrados = novedades.filter(
    (item) =>
      item.titulo.toLowerCase().includes(q) ||
      item.categoria.toLowerCase().includes(q) ||
      item.descripcion.toLowerCase().includes(q)
  );

  res.json(filtrados);
});

app.listen(PORT, () => {
  console.log(`Express corriendo en http://localhost:${PORT}`);
});
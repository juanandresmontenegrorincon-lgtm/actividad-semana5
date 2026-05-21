const express = require('express');
const app = express();

// Necesario para recibir datos en formato JSON (para POST)
app.use(express.json());

// Ruta GET para la raíz
app.get('/', (req, res) => {
  res.send('Servidor activo');
});

// Ruta GET para /saludo
app.get('/saludo', (req, res) => {
  res.send('Hola comunidad');
});

// Ruta GET con parámetro :nombre
app.get('/mensaje/:nombre', (req, res) => {
  const nombre = req.params.nombre;
  res.send('Hola ' + nombre);
});

// Ruta POST para recibir reportes
app.post('/reporte', (req, res) => {
  const mensaje = req.body.mensaje;
  res.json({
    estado: "Reporte recibido",
    mensaje: mensaje
  });
});

// Iniciar servidor en puerto 3000
app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});

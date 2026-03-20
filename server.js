require('dotenv').config(); // Carga variables de entorno
const express = require('express');
const cors = require('cors');

const productRoutes = require('./src/routes/product.routes');
const globalErrorHandler = require('./src/middlewares/error.middleware');

const app = express();

// Middlewares generales
app.use(cors());
app.use(express.json());

// Conectar archivo de rutas a una URL base
app.use('/api/v1/products', productRoutes);

// Atrapar cualquier ruta que no coincida (Manejo 404) - CORREGIDO PARA EXPRESS 5
app.use((req, res, next) => {
  const err = new Error(`No se puede encontrar ${req.originalUrl} en este servidor`);
  err.statusCode = 404;
  next(err); // Enviar error al siguiente paso
});

// Inyectar el manejador global de errores
app.use(globalErrorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
// Recibe obligatoriamente cuatro argumentos 
const globalErrorHandler = (err, req, res, next) => {
  // Identifica si trae código, si no, asigna 500 por defecto 
  const statusCode = err.statusCode || 500;
  
  // Extrae el mensaje de error [cite: 64]
  const message = err.message || 'Error interno del servidor';

  // Envía respuesta única en formato JSON 
  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message
  });
};

module.exports = globalErrorHandler;
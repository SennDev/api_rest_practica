const validateSchema = (schema) => { // Acepta el esquema como parámetro 
  return (req, res, next) => {
    try {
      // Intenta validar el req.body 
      schema.parse(req.body);
      next(); // Instrucción de continuar 
    } catch (error) {
      // Captura errores de Zod y envía 400 detallando fallos 
      res.status(400).json({
        status: 'error',
        message: 'Error de validación de datos',
        errors: error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }))
      });
    }
  };
};

module.exports = validateSchema;
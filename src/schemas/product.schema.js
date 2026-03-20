const { z } = require('zod');

const productSchema = z.object({
  name: z.string()
    .min(5, "El nombre debe tener al menos 5 caracteres") 
    .regex(/^[^\s].*/, "El nombre no puede comenzar con un espacio"), 
  sku: z.string()
    .regex(/^[a-zA-Z0-9]+$/, "El SKU debe ser estrictamente alfanumérico, sin espacios ni símbolos"),
  price: z.number()
    .positive("El precio debe ser un número positivo"), 
  stock: z.number()
    .int("El stock debe ser un número entero")
    .min(0, "El stock mínimo es 0") 
});

module.exports = { productSchema };
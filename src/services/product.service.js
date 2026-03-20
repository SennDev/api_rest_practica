// Base de datos en memoria (arreglo) 
let productsDB = [];

const createProduct = async (productData) => {
  // Verificar si el SKU ya existe 
  const exists = productsDB.find((p) => p.sku === productData.sku);
  if (exists) {
    const error = new Error("El SKU ya existe en la base de datos");
    error.statusCode = 400;
    throw error; // Lanza un error si existe 
  }

  const newProduct = { id: Date.now(), ...productData };
  productsDB.push(newProduct);
  return newProduct;
};

// Estructura CRUD adicional
const getAllProducts = async () => {
  return productsDB;
};

module.exports = {
  createProduct,
  getAllProducts,
};
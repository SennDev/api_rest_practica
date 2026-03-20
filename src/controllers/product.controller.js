const productService = require('../services/product.service');
const catchAsync = require('../utils/catchAsync');

// Extraer cuerpo y delegar al servicio 
const createProduct = catchAsync(async (req, res) => {
  const newProduct = await productService.createProduct(req.body);
  res.status(201).json({
    status: 'success',
    data: newProduct
  });
});

const getAllProducts = catchAsync(async (req, res) => {
  const products = await productService.getAllProducts();
  res.status(200).json({
    status: 'success',
    results: products.length,
    data: products
  });
});

module.exports = {
  createProduct,
  getAllProducts,
};
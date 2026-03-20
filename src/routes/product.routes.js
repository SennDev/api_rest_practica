const express = require('express');
const productController = require('../controllers/product.controller');
const validateSchema = require('../middlewares/validate.middleware');
const { productSchema } = require('../schemas/product.schema');

const router = express.Router();  

// Vincular métodos 
router.route('/')
  .get(productController.getAllProducts)
  .post(validateSchema(productSchema), productController.createProduct);

module.exports = router;
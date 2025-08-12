const {
  ListProductService,
  CreateProductService,
  UpdateProdductService,
  DeleteService,
  GetProductService,
} = require('../controllers/product.controller');

const router = require('express').Router();
router.get('/list', ListProductService);
router.get('/create', CreateProductService);
router.get('/update', UpdateProdductService);
router.get('/delete/:id', DeleteService);
router.get('/:id', GetProductService);
module.exports = {
  ProductRouter: router,
};

const { ProductRouter } = require('./product.route');

const router = require('express').Router();
router.use('/product', ProductRouter);

module.exports = {
  AllRoutes: router,
};

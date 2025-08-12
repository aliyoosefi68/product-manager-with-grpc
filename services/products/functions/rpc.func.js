const { ProductModel } = require('../model/product.model');

//Get All Product
async function ListProductService(call, callback) {
  try {
    const products = await ProductModel.find({});
    callback(null, { products });
  } catch (error) {
    callback(error, null);
  }
}
//Create Product
async function CreateProductService(call, callback) {
  try {
    const { title, price } = call.request;
    await ProductModel.create({ title, price });
    callback(null, { status: 'Created successfully!' });
  } catch (error) {
    callback(error, null);
  }
}

async function GetProductService(call, callback) {
  try {
    const { id } = call.request;
    const product = await ProductModel.findOne({ id });
    callback(null, product);
  } catch (error) {
    callback(error, null);
  }
}
async function DeleteService(call, callback) {
  try {
    const { id } = call.request;
    await ProductModel.deleteOne({ id });
    callback(null, { status: 'Delete successfully!' });
  } catch (error) {
    callback(error, null);
  }
}
async function UpdateProdductService(call, callback) {}

module.exports = {
  ListProductService,
  GetProductService,
  CreateProductService,
  UpdateProdductService,
  DeleteService,
};

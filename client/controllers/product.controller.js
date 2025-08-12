const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');
const productProtoPath = path.join(
  __dirname,
  '..',
  '..',
  'protos',
  'product.proto'
);
const productProto = protoLoader.loadSync(productProtoPath);
const { productPackage } = grpc.loadPackageDefinition(productProto);
const productServiceURL = 'localhost:4001';

const productClient = new productPackage.ProductService(
  productServiceURL,
  grpc.credentials.createInsecure()
);

async function ListProductService(req, res, next) {
  productClient.ListProductService(null, (err, data) => {
    if (err) return res.json(err);
    return res.json(data);
  });
}
function CreateProductService(req, res, next) {
  const { title, price } = req.query;
  productClient.CreateProductService({ title, price }, (err, data) => {
    if (err) return res.json(err);
    return res.json(data);
  });
}
function GetProductService(req, res, next) {
  const { id } = req.params;
  productClient.GetProductService({ id }, (err, data) => {
    if (err) return res.json(err);
    return res.json(data);
  });
}
function DeleteService(req, res, next) {
  const { id } = req.params;
  productClient.DeleteService({ id }, (err, data) => {
    if (err) return res.json(err);
    return res.json(data);
  });
}
function UpdateProdductService(req, res, next) {}

module.exports = {
  ListProductService,
  GetProductService,
  CreateProductService,
  UpdateProdductService,
  DeleteService,
};

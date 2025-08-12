// const { default: mongoose } = require('mongoose');

// const ProductSchema = new mongoose.Schema({
//   id: { type: Number },
//   title: { type: String },
//   price: { type: String },
// });

// ProductSchema.pre('save', function (next) {
//   const self = this;
//   self.constructor.count(async function (err, data) {
//     if (err) return next(err);
//     self.set({ id: data + 1 });
//     next();
//   });
// });

// module.exports = {
//   ProductModel: mongoose.model('product', ProductSchema),
// };

const { default: mongoose } = require('mongoose');

const ProductSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  title: { type: String, required: true },
  price: { type: Number, required: true },
});

ProductSchema.pre('save', async function (next) {
  try {
    if (!this.id) {
      const count = await this.constructor.countDocuments();
      this.id = count + 1;
    }
    next();
  } catch (err) {
    next(err);
  }
});

module.exports = {
  ProductModel: mongoose.model('product', ProductSchema),
};

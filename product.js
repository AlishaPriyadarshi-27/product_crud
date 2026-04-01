const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"]
  },
  price: {
    type: Number,
    required: true,
    min: [0, "Price must be positive"]
  },
  category: {
    type: String,
    required: true
  },
  inStock: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Optional: virtual field
productSchema.virtual("priceWithTax").get(function () {
  return this.price * 1.18;
});

module.exports = mongoose.model("Product", productSchema);
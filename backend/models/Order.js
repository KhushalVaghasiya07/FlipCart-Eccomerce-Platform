const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    guestId: {
      type: String,
      default: null,
    },

    userId: {
      type: String,
      default: null,
    },

    items: [
      {
        id: String,
        _id: String,
        name: String,
        image: String,
        price: Number,
        quantity: Number,
      },
    ],

    total: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      default: "processing",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Order", orderSchema);
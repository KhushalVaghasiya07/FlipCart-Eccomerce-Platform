const express = require("express");

const router = express.Router();

const {
  createOrder,
  getUserOrders,
  getGuestOrders,
} = require("../controllers/orderController");

router.post("/", createOrder);

router.get("/user/:userId", getUserOrders);

router.get("/guest/:guestId", getGuestOrders);

module.exports = router;
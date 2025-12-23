const express = require("express");
const router = express.Router();
const { addToCart, updateCartItem, removeFromCart } = require('../controllers/cartController');
const protect = require("../middleware/authMiddleware");

router.post("/", protect, addToCart);          // Maps to POST /cart
router.put("/:productId", protect, updateCartItem); // Maps to PUT /cart/:id
router.delete("/:productId", protect, removeFromCart); // Maps to DELETE /cart/:id

module.exports = router;
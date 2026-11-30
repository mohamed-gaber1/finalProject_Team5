const express = require("express");
const router = express.Router();

const {
    addToWishlist,
    getWishlist,
    removeFromWishlist,
    moveToCart,
} = require("../controllers/wishlist.controller");

const authMiddleware = require("../middlewares/auth.middleware");

router.post("/:productId/move-to-cart", authMiddleware, moveToCart);

router.post("/:productId", authMiddleware, addToWishlist);

router.get("/", authMiddleware, getWishlist);

router.delete("/:productId", authMiddleware, removeFromWishlist);

module.exports = router;

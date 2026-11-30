const express = require("express");

const router = express.Router();

const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const authMiddleware = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");

router.get("/", getAllProducts);
router.get("/:id", getProductById);

router.post("/", authMiddleware, authorize("Admin"), createProduct);
router.put("/:id", authMiddleware, authorize("Admin"), updateProduct);
router.delete("/:id", authMiddleware, authorize("Admin"), deleteProduct);

module.exports = router;

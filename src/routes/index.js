import express from "express";
import productRoutes from "../modules/product/product.route.js";
import categoryRoutes from "../modules/category/category.routes.js";
import cartRoutes from "../modules/cart/cart.route.js";
import orderRoutes from "../modules/order/order.route.js";

const router = express.Router();

router.use("/products", productRoutes);
router.use("/categories", categoryRoutes);
router.use("/cart", cartRoutes);
router.use("/orders", orderRoutes);

export default router;

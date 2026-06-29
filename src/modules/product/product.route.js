import express from "express";
import validateRequest from "../../middlewares/validateRequest.js";
import { productController } from "./product.controller.js";
import { productValidation } from "./product.validation.js";

const router = express.Router();

router.post(
  "/",
  validateRequest(productValidation.createProductValidation),
  productController.createProduct,
);

router.get("/", productController.getAllProducts);
router.get("/:id", productController.getSingleProduct);

router.patch(
  "/:id",
  validateRequest(productValidation.updateProductValidation),
  productController.updateProduct,
);

router.delete("/:id", productController.deleteProduct);

export default router;

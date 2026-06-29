import express from "express";
import validateRequest from "../../middlewares/validateRequest.js";
import { cartController } from "./cart.controller.js";
import { cartValidation } from "./cart.validation.js";

const router = express.Router();

router.post(
  "/",
  validateRequest(cartValidation.addToCartValidation),
  cartController.addToCart,
);

router.get("/:userId", cartController.getUserCart);

router.patch(
  "/:id",
  validateRequest(cartValidation.updateCartValidation),
  cartController.updateCartItem,
);

router.delete("/:id", cartController.removeCartItem);

export default router;

import express from "express";
import validateRequest from "../../middlewares/validateRequest.js";
import { orderController } from "./order.controller.js";
import { orderValidation } from "./order.validation.js";

const router = express.Router();

router.post(
  "/",
  validateRequest(orderValidation.createOrderValidation),
  orderController.createOrder,
);

router.get("/", orderController.getAllOrders);
router.get("/user/:userId", orderController.getUserOrders);
router.get("/:id", orderController.getSingleOrder);

router.patch(
  "/:id/status",
  validateRequest(orderValidation.updateOrderStatusValidation),
  orderController.updateOrderStatus,
);

export default router;

import { z } from "zod";

const createOrderValidation = z.object({
  body: z.object({
    userId: z.string().min(1, "User id is required"),
    items: z.string().min(1, "Items is required"),
    totalAmount: z.number().positive("Total amount must be positive"),
    paymentStatus: z.enum(["pending", "paid", "failed"]).optional(),
    orderStatus: z
      .enum(["pending", "processing", "shipped", "delivered", "cancelled"])
      .optional(),
    shippingAddress: z.string().min(1, "Shipping address is required"),
  }),
});

const updateOrderStatusValidation = z.object({
  body: z.object({
    paymentStatus: z.enum(["pending", "paid", "failed"]).optional(),
    orderStatus: z
      .enum(["pending", "processing", "shipped", "delivered", "cancelled"])
      .optional(),
  }),
});

export const orderValidation = {
  createOrderValidation,
  updateOrderStatusValidation,
};

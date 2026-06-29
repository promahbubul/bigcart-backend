import { z } from "zod";

const addToCartValidation = z.object({
  body: z.object({
    userId: z.string().min(1, "User id is required"),
    productId: z.string().min(1, "Product id is required"),
    quantity: z.number().int().positive("Quantity must be positive"),
    price: z.number().positive("Price must be positive"),
  }),
});

const updateCartValidation = z.object({
  body: z.object({
    quantity: z.number().int().positive().optional(),
    price: z.number().positive().optional(),
  }),
});

export const cartValidation = {
  addToCartValidation,
  updateCartValidation,
};

import { z } from "zod";

const createProductValidation = z.object({
  body: z.object({
    name: z.string().min(1, "Product name is required"),
    slug: z.string().min(1, "Slug is required"),
    description: z.string().optional(),
    price: z.number({ required_error: "Price is required" }),
    discountPrice: z.number().optional(),
    stock: z.number().int().optional(),
    image: z.string().optional(),
    categoryId: z.string().min(1, "Category is required"),
    brand: z.string().optional(),
    isActive: z.boolean().optional(),
  }),
});

const updateProductValidation = z.object({
  body: z.object({
    name: z.string().optional(),
    slug: z.string().optional(),
    description: z.string().optional(),
    price: z.number().optional(),
    discountPrice: z.number().optional(),
    stock: z.number().int().optional(),
    image: z.string().optional(),
    categoryId: z.string().optional(),
    brand: z.string().optional(),
    isActive: z.boolean().optional(),
  }),
});

export const productValidation = {
  createProductValidation,
  updateProductValidation,
};

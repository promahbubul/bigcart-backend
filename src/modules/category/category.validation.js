import { z } from "zod";

const createCategoryValidation = z.object({
  body: z.object({
    name: z.string().min(1, "Category name is required"),
    slug: z.string().min(1, "Slug is required"),
    image: z.string().optional(),
    isActive: z.boolean().optional(),
  }),
});

const updateCategoryValidation = z.object({
  body: z.object({
    name: z.string().optional(),
    slug: z.string().optional(),
    image: z.string().optional(),
    isActive: z.boolean().optional(),
  }),
});

export const categoryValidation = {
  createCategoryValidation,
  updateCategoryValidation,
};

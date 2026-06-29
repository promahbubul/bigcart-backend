import express from "express";
import validateRequest from "../../middlewares/validateRequest.js";
import { categoryController } from "./category.controller.js";
import { categoryValidation } from "./category.validation.js";

const router = express.Router();

router.post(
  "/",
  validateRequest(categoryValidation.createCategoryValidation),
  categoryController.createCategory,
);

router.get("/", categoryController.getAllCategories);
router.get("/:id", categoryController.getSingleCategory);

router.patch(
  "/:id",
  validateRequest(categoryValidation.updateCategoryValidation),
  categoryController.updateCategory,
);

router.delete("/:id", categoryController.deleteCategory);

export default router;

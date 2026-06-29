import catchAsync from "../../utils/catchAsync.js";
import sendResponse from "../../utils/sendResponse.js";
import { productService } from "./product.service.js";

const createProduct = catchAsync(async (req, res) => {
  const result = await productService.createProduct(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "Product created successfully",
    data: result,
  });
});

const getAllProducts = catchAsync(async (req, res) => {
  const result = await productService.getAllProducts(req.query);

  sendResponse(res, {
    message: "Products retrieved successfully",
    data: result.documents,
    meta: { total: result.total },
  });
});

const getSingleProduct = catchAsync(async (req, res) => {
  const result = await productService.getSingleProduct(req.params.id);

  sendResponse(res, {
    message: "Product retrieved successfully",
    data: result,
  });
});

const updateProduct = catchAsync(async (req, res) => {
  const result = await productService.updateProduct(req.params.id, req.body);

  sendResponse(res, {
    message: "Product updated successfully",
    data: result,
  });
});

const deleteProduct = catchAsync(async (req, res) => {
  await productService.deleteProduct(req.params.id);

  sendResponse(res, {
    message: "Product deleted successfully",
    data: null,
  });
});

export const productController = {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};
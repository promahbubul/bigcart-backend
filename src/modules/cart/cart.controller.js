import catchAsync from "../../utils/catchAsync.js";
import sendResponse from "../../utils/sendResponse.js";
import { cartService } from "./cart.service.js";

const addToCart = catchAsync(async (req, res) => {
  const result = await cartService.addToCart(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "Product added to cart",
    data: result,
  });
});

const getUserCart = catchAsync(async (req, res) => {
  const result = await cartService.getUserCart(req.params.userId);

  sendResponse(res, {
    message: "Cart retrieved successfully",
    data: result.documents,
    meta: { total: result.total },
  });
});

const updateCartItem = catchAsync(async (req, res) => {
  const result = await cartService.updateCartItem(req.params.id, req.body);

  sendResponse(res, {
    message: "Cart item updated successfully",
    data: result,
  });
});

const removeCartItem = catchAsync(async (req, res) => {
  await cartService.removeCartItem(req.params.id);

  sendResponse(res, {
    message: "Cart item removed successfully",
    data: null,
  });
});

export const cartController = {
  addToCart,
  getUserCart,
  updateCartItem,
  removeCartItem,
};

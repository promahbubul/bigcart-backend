import catchAsync from "../../utils/catchAsync.js";
import sendResponse from "../../utils/sendResponse.js";
import { orderService } from "./order.service.js";

const createOrder = catchAsync(async (req, res) => {
  const result = await orderService.createOrder(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "Order created successfully",
    data: result,
  });
});

const getUserOrders = catchAsync(async (req, res) => {
  const result = await orderService.getUserOrders(req.params.userId);

  sendResponse(res, {
    message: "User orders retrieved successfully",
    data: result.documents,
    meta: { total: result.total },
  });
});

const getAllOrders = catchAsync(async (req, res) => {
  const result = await orderService.getAllOrders();

  sendResponse(res, {
    message: "Orders retrieved successfully",
    data: result.documents,
    meta: { total: result.total },
  });
});

const getSingleOrder = catchAsync(async (req, res) => {
  const result = await orderService.getSingleOrder(req.params.id);

  sendResponse(res, {
    message: "Order retrieved successfully",
    data: result,
  });
});

const updateOrderStatus = catchAsync(async (req, res) => {
  const result = await orderService.updateOrderStatus(req.params.id, req.body);

  sendResponse(res, {
    message: "Order status updated successfully",
    data: result,
  });
});

export const orderController = {
  createOrder,
  getUserOrders,
  getAllOrders,
  getSingleOrder,
  updateOrderStatus,
};

import { databases, ID, Query } from "../../config/appwrite.js";
import { env } from "../../config/env.js";

const databaseId = env.appwrite.databaseId;
const collectionId = env.appwrite.orderCollectionId;

const createOrder = async (payload) => {
  return await databases.createDocument(databaseId, collectionId, ID.unique(), payload);
};

const getUserOrders = async (userId) => {
  return await databases.listDocuments(databaseId, collectionId, [
    Query.equal("userId", userId),
    Query.orderDesc("$createdAt"),
  ]);
};

const getAllOrders = async () => {
  return await databases.listDocuments(databaseId, collectionId, [
    Query.orderDesc("$createdAt"),
  ]);
};

const getSingleOrder = async (id) => {
  return await databases.getDocument(databaseId, collectionId, id);
};

const updateOrderStatus = async (id, payload) => {
  return await databases.updateDocument(databaseId, collectionId, id, payload);
};

export const orderService = {
  createOrder,
  getUserOrders,
  getAllOrders,
  getSingleOrder,
  updateOrderStatus,
};
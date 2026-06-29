import { databases, ID, Query } from "../../config/appwrite.js";
import { env } from "../../config/env.js";

const databaseId = env.appwrite.databaseId;
const collectionId = env.appwrite.cartCollectionId;

const addToCart = async (payload) => {
  return await databases.createDocument(
    databaseId,
    collectionId,
    ID.unique(),
    payload,
  );
};

const getUserCart = async (userId) => {
  return await databases.listDocuments(databaseId, collectionId, [
    Query.equal("userId", userId),
    Query.orderDesc("$createdAt"),
  ]);
};

const updateCartItem = async (id, payload) => {
  return await databases.updateDocument(databaseId, collectionId, id, payload);
};

const removeCartItem = async (id) => {
  return await databases.deleteDocument(databaseId, collectionId, id);
};

export const cartService = {
  addToCart,
  getUserCart,
  updateCartItem,
  removeCartItem,
};

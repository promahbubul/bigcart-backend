import { databases, ID, Query } from "../../config/appwrite.js";
import { env } from "../../config/env.js";

const databaseId = env.appwrite.databaseId;
const collectionId = env.appwrite.categoryCollectionId;

const createCategory = async (payload) => {
  return await databases.createDocument(
    databaseId,
    collectionId,
    ID.unique(),
    payload,
  );
};

const getAllCategories = async () => {
  return await databases.listDocuments(databaseId, collectionId, [
    Query.orderAsc("name"),
  ]);
};

const getSingleCategory = async (id) => {
  return await databases.getDocument(databaseId, collectionId, id);
};

const updateCategory = async (id, payload) => {
  return await databases.updateDocument(databaseId, collectionId, id, payload);
};

const deleteCategory = async (id) => {
  return await databases.deleteDocument(databaseId, collectionId, id);
};

export const categoryService = {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory,
};

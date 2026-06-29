import { databases, ID, Query } from "../../config/appwrite.js";
import { env } from "../../config/env.js";

const databaseId = env.appwrite.databaseId;
const collectionId = env.appwrite.productCollectionId;

const createProduct = async (payload) => {
  return await databases.createDocument(databaseId, collectionId, ID.unique(), payload);
};

const getAllProducts = async (query) => {
  const queries = [];

  if (query.search) queries.push(Query.search("name", query.search));
  if (query.category) queries.push(Query.equal("categoryId", query.category));
  if (query.isActive) queries.push(Query.equal("isActive", query.isActive === "true"));

  queries.push(Query.orderDesc("$createdAt"));

  return await databases.listDocuments(databaseId, collectionId, queries);
};

const getSingleProduct = async (id) => {
  return await databases.getDocument(databaseId, collectionId, id);
};

const updateProduct = async (id, payload) => {
  return await databases.updateDocument(databaseId, collectionId, id, payload);
};

const deleteProduct = async (id) => {
  return await databases.deleteDocument(databaseId, collectionId, id);
};

export const productService = {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};
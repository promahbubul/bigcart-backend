import dotenv from "dotenv";

dotenv.config();

const getEnv = (key) => {
  const value = process.env[key];

  if (!value) {
    throw new Error(`${key} is required`);
  }

  return value;
};

export const env = {
  port: process.env.PORT || 5000,

  appwrite: {
    endpoint: getEnv("APPWRITE_ENDPOINT"),
    projectId: getEnv("APPWRITE_PROJECT_ID"),
    apiKey: getEnv("APPWRITE_API_KEY"),
    databaseId: getEnv("APPWRITE_DATABASE_ID"),
    productCollectionId: getEnv("APPWRITE_PRODUCT_COLLECTION_ID"),
    categoryCollectionId: getEnv("APPWRITE_CATEGORY_COLLECTION_ID"),
    cartCollectionId: getEnv("APPWRITE_CART_COLLECTION_ID"),
    orderCollectionId: getEnv("APPWRITE_ORDER_COLLECTION_ID"),
  },
};

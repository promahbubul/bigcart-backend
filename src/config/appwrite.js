import { Client, Databases, ID, Query } from "node-appwrite";
import { env } from "./env.js";

const client = new Client()
  .setEndpoint(env.appwrite.endpoint)
  .setProject(env.appwrite.projectId)
  .setKey(env.appwrite.apiKey);

export const databases = new Databases(client);
export { ID, Query };

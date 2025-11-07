import { Client, Account, Databases, Storage, Teams, Role,ID, Permission,Query} from "appwrite"

const client = new Client()

client
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || "https://fra.cloud.appwrite.io/v1")
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || "68ece1d1000abe9952c0")

export const account = new Account(client)
export const databases = new Databases(client)
export const storage = new Storage(client)
export const teams = new Teams(client)

export { client }

// Database and Collection IDs
export const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || "690dacb4002f748da872"
export const USERS_COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID || "users"
export const MENU_ITEMS_COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_MENU_ITEMS_COLLECTION_ID || "menuitems"
export const ORDERS_COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_ORDERS_COLLECTION_ID || "orders"
export const ORDER_ITEMS_COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_ORDER_ITEMS_COLLECTION_ID || "orderitems"
export const ADMIN_TEAM_ID = "690db4d40011d5d78fe2"
export { ID, Permission, Role, Query }
import { Mongo } from 'meteor/mongo';

export const Categories = new Mongo.Collection('categories');

// Define the schema structure (for reference)
// {
//   _id: String (auto-generated)
//   name: String (required)
//   number: String (required, e.g., "706000")
//   parentId: String or null (reference to parent category)
//   createdAt: Date
// }
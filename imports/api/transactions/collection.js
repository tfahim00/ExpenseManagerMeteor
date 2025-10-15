import { Mongo } from 'meteor/mongo';

export const Transactions = new Mongo.Collection('transactions');

// Define the schema structure (for reference)
// {
//   _id: String (auto-generated)
//   date: Date (required)
//   amount: Number (required)
//   description: String (optional)
//   categoryId: String (reference to Categories._id)
//   payeeId: String (reference to Payees._id)
//   createdAt: Date
// }
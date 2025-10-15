import { Mongo } from 'meteor/mongo';

export const Payees = new Mongo.Collection('payees');

// Define the schema structure (for reference)
// {
//   _id: String (auto-generated)
//   name: String (required)
//   number: String (optional, reference or account number)
//   createdAt: Date
// }
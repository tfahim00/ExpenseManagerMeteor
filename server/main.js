import { Meteor } from 'meteor/meteor';

// Import collections
import '../imports/api/categories/collection';
import '../imports/api/payees/collection';
import '../imports/api/transactions/collection';

// Import methods
import '../imports/api/categories/methods';
import '../imports/api/payees/methods';
import '../imports/api/transactions/methods';

// Import publications
import '../imports/api/categories/publications';
import '../imports/api/payees/publications';
import '../imports/api/transactions/publications';

Meteor.startup(() => {
  console.log('Server started successfully!');
  console.log('Collections, methods, and publications loaded.');
});
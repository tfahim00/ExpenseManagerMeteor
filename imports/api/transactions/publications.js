import { Meteor } from 'meteor/meteor';
import { Transactions } from './collection';

Meteor.publish('transactions.all', function() {
  // Publish all transactions
  return Transactions.find({}, {
    fields: {
      date: 1,
      amount: 1,
      description: 1,
      categoryId: 1,
      payeeId: 1,
      createdAt: 1
    },
    sort: { date: -1 } // Most recent first
  });
});

Meteor.publish('transactions.byDateRange', function(startDate, endDate) {
  check(startDate, Date);
  check(endDate, Date);
  
  return Transactions.find({
    date: {
      $gte: startDate,
      $lte: endDate
    }
  }, {
    sort: { date: -1 }
  });
});

Meteor.publish('transactions.byCategory', function(categoryId) {
  check(categoryId, String);
  
  return Transactions.find({ categoryId });
});

Meteor.publish('transactions.uncategorized', function() {
  return Transactions.find({
    $or: [
      { categoryId: null },
      { categoryId: { $exists: false } }
    ]
  }, {
    sort: { date: -1 }
  });
});
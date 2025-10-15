import { Meteor } from 'meteor/meteor';
import { Payees } from './collection';

Meteor.publish('payees.all', function() {
  // Publish all payees
  return Payees.find({}, {
    fields: {
      name: 1,
      number: 1,
      createdAt: 1
    },
    sort: { name: 1 }
  });
});

Meteor.publish('payees.byId', function(payeeId) {
  check(payeeId, String);
  
  return Payees.find({ _id: payeeId });
});
import { Meteor } from 'meteor/meteor';
import { Categories } from './collection';

Meteor.publish('categories.all', function() {
  // Publish all categories
  return Categories.find({}, {
    fields: {
      name: 1,
      number: 1,
      parentId: 1,
      createdAt: 1
    },
    sort: { number: 1 }
  });
});

Meteor.publish('categories.byId', function(categoryId) {
  check(categoryId, String);
  
  return Categories.find({ _id: categoryId });
});
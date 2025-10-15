import { Meteor } from 'meteor/meteor';
import { check, Match } from 'meteor/check';
import { Categories } from './collection';

Meteor.methods({
  /**
   * Insert a new category
   */
  'categories.insert'(categoryData) {
    check(categoryData, {
      name: String,
      number: String,
      parentId: Match.Maybe(String) // Can be string or null/undefined
    });

    // // Validation: Check if category number already exists
    // const existing = Categories.findOne({ number: categoryData.number });
    // if (existing) {
    //   throw new Meteor.Error('duplicate-number', 'Category number already exists');
    // }

    // // Validation: If parentId provided, check if parent exists
    // if (categoryData.parentId) {
    //   const parent = Categories.findOne(categoryData.parentId);
    //   if (!parent) {
    //     throw new Meteor.Error('invalid-parent', 'Parent category not found');
    //   }

    //   // Prevent circular reference: A category cannot be its own parent
    //   if (categoryData.parentId === categoryData._id) {
    //     throw new Meteor.Error('circular-reference', 'A category cannot be its own parent');
    //   }
    // }

    // Insert the category
    const categoryId = Categories.insert({
      name: categoryData.name.trim(),
      number: categoryData.number.trim(),
      parentId: categoryData.parentId || null,
      createdAt: new Date()
    });

    return categoryId;
  },

  /**
   * Update an existing category
   */
  'categories.update'(categoryId, categoryData) {
    check(categoryId, String);
    check(categoryData, {
      name: String,
      number: String,
      parentId: Match.Maybe(String)
    });

    const category = Categories.findOne(categoryId);
    if (!category) {
      throw new Meteor.Error('not-found', 'Category not found');
    }

    // Check if number is being changed and if it's duplicate
    if (categoryData.number !== category.number) {
      const existing = Categories.findOne({ 
        number: categoryData.number,
        _id: { $ne: categoryId }
      });
      if (existing) {
        throw new Meteor.Error('duplicate-number', 'Category number already exists');
      }
    }

    // Validate parent
    if (categoryData.parentId) {
      // Cannot be its own parent
      if (categoryData.parentId === categoryId) {
        throw new Meteor.Error('circular-reference', 'A category cannot be its own parent');
      }

      // Check if parent exists
      const parent = Categories.findOne(categoryData.parentId);
      if (!parent) {
        throw new Meteor.Error('invalid-parent', 'Parent category not found');
      }

      // Prevent making a child of your own descendant
      const isDescendant = checkIfDescendant(categoryId, categoryData.parentId);
      if (isDescendant) {
        throw new Meteor.Error('circular-reference', 'Cannot make a category child of its own descendant');
      }
    }

    Categories.update(categoryId, {
      $set: {
        name: categoryData.name.trim(),
        number: categoryData.number.trim(),
        parentId: categoryData.parentId || null
      }
    });

    return categoryId;
  },

  /**
   * Delete a category
   */
  'categories.remove'(categoryId) {
    check(categoryId, String);

    const category = Categories.findOne(categoryId);
    if (!category) {
      throw new Meteor.Error('not-found', 'Category not found');
    }

    // Check if category has children
    const hasChildren = Categories.findOne({ parentId: categoryId });
    if (hasChildren) {
      throw new Meteor.Error('has-children', 'Cannot delete category with child categories');
    }

    // Note: In production, you should also check if any transactions use this category
    // For now, we'll just delete it
    Categories.remove(categoryId);

    return true;
  }
});

/**
 * Helper function to check if targetId is a descendant of categoryId
 */
function checkIfDescendant(categoryId, targetId) {
  let current = Categories.findOne(targetId);
  
  while (current && current.parentId) {
    if (current.parentId === categoryId) {
      return true;
    }
    current = Categories.findOne(current.parentId);
  }
  
  return false;
}
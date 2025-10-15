import { Meteor } from 'meteor/meteor';
import { check, Match } from 'meteor/check';
import { Transactions } from './collection';
import { Categories } from '../categories/collection';
import { Payees } from '../payees/collection';

Meteor.methods({
  /**
   * Insert a new transaction
   */
  'transactions.insert'(transactionData) {
    check(transactionData, {
      date: Date,
      amount: Number,
      description: Match.Maybe(String),
      categoryId: Match.Maybe(String),
      payeeId: Match.Maybe(String)
    });

    // Validate categoryId if provided
    if (transactionData.categoryId) {
      const category = Categories.findOne(transactionData.categoryId);
      if (!category) {
        throw new Meteor.Error('invalid-category', 'Category not found');
      }
    }

    // Validate payeeId if provided
    if (transactionData.payeeId) {
      const payee = Payees.findOne(transactionData.payeeId);
      if (!payee) {
        throw new Meteor.Error('invalid-payee', 'Payee not found');
      }
    }

    const transactionId = Transactions.insert({
      date: transactionData.date,
      amount: transactionData.amount,
      description: transactionData.description ? transactionData.description.trim() : '',
      categoryId: transactionData.categoryId || null,
      payeeId: transactionData.payeeId || null,
      createdAt: new Date()
    });

    return transactionId;
  },

  /**
   * Update an existing transaction
   */
  'transactions.update'(transactionId, transactionData) {
    check(transactionId, String);
    check(transactionData, {
      date: Date,
      amount: Number,
      description: Match.Maybe(String),
      categoryId: Match.Maybe(String),
      payeeId: Match.Maybe(String)
    });

    const transaction = Transactions.findOne(transactionId);
    if (!transaction) {
      throw new Meteor.Error('not-found', 'Transaction not found');
    }

    // Validate categoryId if provided
    if (transactionData.categoryId) {
      const category = Categories.findOne(transactionData.categoryId);
      if (!category) {
        throw new Meteor.Error('invalid-category', 'Category not found');
      }
    }

    // Validate payeeId if provided
    if (transactionData.payeeId) {
      const payee = Payees.findOne(transactionData.payeeId);
      if (!payee) {
        throw new Meteor.Error('invalid-payee', 'Payee not found');
      }
    }

    Transactions.update(transactionId, {
      $set: {
        date: transactionData.date,
        amount: transactionData.amount,
        description: transactionData.description ? transactionData.description.trim() : '',
        categoryId: transactionData.categoryId || null,
        payeeId: transactionData.payeeId || null
      }
    });

    return transactionId;
  },

  /**
   * Update transaction category only
   */
  'transactions.updateCategory'(transactionId, categoryId) {
    check(transactionId, String);
    check(categoryId, Match.Maybe(String));

    const transaction = Transactions.findOne(transactionId);
    if (!transaction) {
      throw new Meteor.Error('not-found', 'Transaction not found');
    }

    if (categoryId) {
      const category = Categories.findOne(categoryId);
      if (!category) {
        throw new Meteor.Error('invalid-category', 'Category not found');
      }
    }

    Transactions.update(transactionId, {
      $set: { categoryId: categoryId || null }
    });

    return transactionId;
  },

  /**
   * Update transaction payee only
   */
  'transactions.updatePayee'(transactionId, payeeId) {
    check(transactionId, String);
    check(payeeId, Match.Maybe(String));

    const transaction = Transactions.findOne(transactionId);
    if (!transaction) {
      throw new Meteor.Error('not-found', 'Transaction not found');
    }

    if (payeeId) {
      const payee = Payees.findOne(payeeId);
      if (!payee) {
        throw new Meteor.Error('invalid-payee', 'Payee not found');
      }
    }

    Transactions.update(transactionId, {
      $set: { payeeId: payeeId || null }
    });

    return transactionId;
  },

  /**
   * Delete a transaction
   */
  'transactions.remove'(transactionId) {
    check(transactionId, String);

    const transaction = Transactions.findOne(transactionId);
    if (!transaction) {
      throw new Meteor.Error('not-found', 'Transaction not found');
    }

    Transactions.remove(transactionId);

    return true;
  }
});
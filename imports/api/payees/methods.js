import { Meteor } from 'meteor/meteor';
import { check, Match } from 'meteor/check';
import { Payees } from './collection';

Meteor.methods({
  /**
   * Insert a new payee
   */
  'payees.insert'(payeeData) {
    check(payeeData, {
      name: String,
      number: Match.Maybe(String)
    });

    // Validation: Check if payee name already exists
    const existing = Payees.findOne({ name: payeeData.name.trim() });
    if (existing) {
      throw new Meteor.Error('duplicate-name', 'Payee name already exists');
    }

    const payeeId = Payees.insert({
      name: payeeData.name.trim(),
      number: payeeData.number ? payeeData.number.trim() : '',
      createdAt: new Date()
    });

    return payeeId;
  },

  /**
   * Update an existing payee
   */
  'payees.update'(payeeId, payeeData) {
    check(payeeId, String);
    check(payeeData, {
      name: String,
      number: Match.Maybe(String)
    });

    const payee = Payees.findOne(payeeId);
    if (!payee) {
      throw new Meteor.Error('not-found', 'Payee not found');
    }

    // Check if name is being changed and if it's duplicate
    if (payeeData.name.trim() !== payee.name) {
      const existing = Payees.findOne({ 
        name: payeeData.name.trim(),
        _id: { $ne: payeeId }
      });
      if (existing) {
        throw new Meteor.Error('duplicate-name', 'Payee name already exists');
      }
    }

    Payees.update(payeeId, {
      $set: {
        name: payeeData.name.trim(),
        number: payeeData.number ? payeeData.number.trim() : ''
      }
    });

    return payeeId;
  },

  /**
   * Delete a payee
   */
  'payees.remove'(payeeId) {
    check(payeeId, String);

    const payee = Payees.findOne(payeeId);
    if (!payee) {
      throw new Meteor.Error('not-found', 'Payee not found');
    }

    // Note: In production, check if any transactions use this payee
    Payees.remove(payeeId);

    return true;
  }
});
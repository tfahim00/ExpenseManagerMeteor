import { FlowRouter } from 'meteor/ostrio:flow-router-extra';

// Import layouts
import '../../ui/layouts/mainLayout.js';

// Import pages
import '../../ui/pages/home.js';
// import '../../ui/pages/transactions/transactions.js';
// import '../../ui/pages/categories/categories.js';
// import '../../ui/pages/payees/payees.js';
// import '../../ui/pages/import/import.js';

// Routes
FlowRouter.route('/', {
  name: 'home',
  action() {
    this.render('mainLayout', 'home');
  }
});

// FlowRouter.route('/transactions', {
//   name: 'transactions',
//   action() {
//     this.render('mainLayout', 'transactions');
//   }
// });

// FlowRouter.route('/categories', {
//   name: 'categories',
//   action() {
//     this.render('mainLayout', 'categories');
//   }
// });

// FlowRouter.route('/payees', {
//   name: 'payees',
//   action() {
//     this.render('mainLayout', 'payees');
//   }
// });

// FlowRouter.route('/import', {
//   name: 'import',
//   action() {
//     this.render('mainLayout', 'import');
//   }
// });
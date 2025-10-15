import { Template } from 'meteor/templating';
import { FlowRouter } from 'meteor/ostrio:flow-router-extra';
import './navigation.html';

Template.navigation.helpers({
  isActiveRoute(routeName) {
    return FlowRouter.getRouteName() === routeName ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-600';
  }
});

Template.navigation.events({
  'click #mobile-menu-btn'(event, instance) {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
  }
});
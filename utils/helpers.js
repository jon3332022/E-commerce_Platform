// Handlebars helper functions

module.exports = {
  // Format date
  formatDate: function(date) {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  },

  // Substring helper
  substring: function(str, start, length) {
    if (!str) return '';
    return str.substring(start, start + length);
  },

  // Multiply helper
  multiply: function(a, b) {
    return (a * b).toFixed(2);
  },

  // Add helper
  plus: function(a, b) {
    return a + b;
  },

  // Subtract helper
  minus: function(a, b) {
    return a - b;
  },

  // Greater than helper
  gt: function(a, b) {
    return a > b;
  },

  // Less than helper
  lt: function(a, b) {
    return a < b;
  },

  // Equals helper
  ifEquals: function(arg1, arg2, options) {
    return (arg1 == arg2) ? options.fn(this) : options.inverse(this);
  },

  // Equals helper (alternative)
  eq: function(a, b) {
    return a === b;
  },

  // Times loop helper
  times: function(n, block) {
    let accum = '';
    for (let i = 0; i < n; ++i) {
      accum += block.fn(i);
    }
    return accum;
  },

  // Status color helper
  statusColor: function(status) {
    const colors = {
      'pending': 'warning',
      'processing': 'info',
      'shipped': 'primary',
      'delivered': 'success',
      'cancelled': 'danger'
    };
    return colors[status] || 'secondary';
  },

  // JSON stringify helper
  json: function(context) {
    return JSON.stringify(context);
  },

  // Or helper
  or: function() {
    return Array.prototype.slice.call(arguments, 0, -1).some(Boolean);
  },

  // And helper
  and: function() {
    return Array.prototype.slice.call(arguments, 0, -1).every(Boolean);
  }
};

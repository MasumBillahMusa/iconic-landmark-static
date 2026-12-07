/*
 * ICONIC LANDMARK LTD. — STATIC SITE SETTINGS
 * ------------------------------------------------------------------
 * This site has no server. Booking requests, bank slips and inquiries
 * are sent by the guest through WhatsApp or email, using the details below.
 * Change these two values, upload this file again, and every page uses them.
 */
window.ICONIC_CONFIG = {
  // WhatsApp number that receives booking requests.
  // Digits only, with country code, no "+" or spaces. Example: '8801711000000'
  // Leave empty ('') to let the guest choose the WhatsApp chat themselves.
  whatsappNumber: '8801812444497',

  // Email address that receives booking requests.
  reservationsEmail: 'reservations@iconiclandmark.com'
};

window.IconicContact = {
  whatsappLink: function (text) {
    var n = (window.ICONIC_CONFIG.whatsappNumber || '').replace(/\D/g, '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
  },
  emailLink: function (subject, body) {
    return 'mailto:' + (window.ICONIC_CONFIG.reservationsEmail || '') +
      '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  },
  escape: function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
};

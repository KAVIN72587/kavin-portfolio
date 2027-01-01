// Enquiry tracking: sends a Google Analytics event for WhatsApp, phone and email taps and for the hire-me form.
(function () {
  function send(name, extra) {
    if (typeof window.gtag !== 'function') return;
    var data = { page_path: location.pathname, transport_type: 'beacon' };
    for (var k in extra) data[k] = extra[k];
    window.gtag('event', name, data);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (/wa\.me\/|api\.whatsapp\.com/.test(href)) {
      // share buttons (wa.me/?text=...) are not enquiries
      if (href.indexOf('917010266975') !== -1) send('whatsapp_click');
    } else if (/^tel:/i.test(href)) send('phone_click');
    else if (/^mailto:kavin/i.test(href)) send('email_click');
  }, true);
  document.addEventListener('submit', function (e) {
    if (e.target.id === 'brief-form') send('enquiry_form_send');
  }, true);
})();

/* Pure logic, shared by the page and the tests. */
(function (root) {
'use strict';

var TEMPLATES = {
  en: [['Enquiry', 'Hello, I saw your business online and I would like to know more about your products and prices.'], ['Place an order', 'Hello, I would like to place an order. Please share the available options and the delivery details.'], ['Book appointment', 'Hello, I would like to book an appointment. Please tell me the available dates and timings.'], ['Get a quote', 'Hello, I need a quotation. Please tell me what details you need from me.'], ['Support', 'Hello, I need help with my recent order or service. Please assist me.'], ['Follow up', 'Hello, I am following up on my earlier enquiry. Could you please share an update?']],
  hi: [['पूछताछ', 'नमस्ते, मुझे आपके प्रोडक्ट और कीमत के बारे में जानकारी चाहिए।'], ['ऑर्डर', 'नमस्ते, मैं ऑर्डर देना चाहता/चाहती हूँ। कृपया विकल्प और डिलीवरी की जानकारी दें।'], ['अपॉइंटमेंट', 'नमस्ते, मुझे अपॉइंटमेंट बुक करना है। कृपया उपलब्ध दिन और समय बताएँ।']],
  bn: [['খোঁজখবর', 'নমস্কার, আমি আপনার পণ্য ও দাম সম্পর্কে জানতে চাই।'], ['অর্ডার', 'নমস্কার, আমি অর্ডার দিতে চাই। অনুগ্রহ করে বিকল্প ও ডেলিভারির তথ্য দিন।'], ['অ্যাপয়েন্টমেন্ট', 'নমস্কার, আমি অ্যাপয়েন্টমেন্ট বুক করতে চাই। কবে ও কখন সম্ভব জানাবেন।']],
  ne: [['सोधपुछ', 'नमस्ते, मलाई तपाईंको सामान र मूल्यबारे जानकारी चाहियो।'], ['अर्डर', 'नमस्ते, म अर्डर गर्न चाहन्छु। कृपया विकल्प र डेलिभरीको जानकारी दिनुहोस्।'], ['अपोइन्टमेन्ट', 'नमस्ते, म अपोइन्टमेन्ट लिन चाहन्छु। कृपया उपलब्ध दिन र समय बताउनुहोस्।']]
};
function digits(v) { return String(v || '').replace(/\D/g, ''); }
function phone(cc, number) {
  var c = digits(cc), p = digits(number);
  if (!c || !p) return { error: '', value: '' };
  if (c === '91' && p.length === 12 && p.indexOf('91') === 0) p = p.slice(2);
  if (c === '91' && p.length === 11 && p[0] === '0') p = p.slice(1);
  if (c === '91' ? p.length !== 10 : (p.length < 6 || p.length > 12)) return { error: 'Enter the number without country code or spaces. Indian numbers have 10 digits.', value: '' };
  return { error: '', value: c + p };
}
function link(full, message) { return full ? 'https://wa.me/' + full + (message ? '?text=' + encodeURIComponent(message) : '') : ''; }
function button(url) { return '<a href="' + url.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '" target="_blank" rel="noopener" style="display:inline-block;background:#25D366;color:#fff;padding:10px 18px;border-radius:8px;font-family:sans-serif;text-decoration:none;font-weight:600">Chat on WhatsApp</a>'; }
var Core = { TEMPLATES: TEMPLATES, phone: phone, link: link, button: button };

if (typeof module === 'object') module.exports = Core; else root.Core = Core;
})(this);

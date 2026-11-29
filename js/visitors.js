/* =============================================
   ROHIT AGARWALA — Visitor counter (GoatCounter)

   1. Counts each visit with GoatCounter: free, privacy-friendly, no cookies.
   2. Shows the total number of visitors in the footer of every page.

   Full statistics (visitors per day, pages read, where visitors came from) are at
   https://rohitagarwala.goatcounter.com after logging in to the GoatCounter account.

   If the GoatCounter code ever changes, edit SITE below. Nothing else needs to change.
   The footer number appears only once "Allow adding visitor counts on your website"
   is switched on in GoatCounter's settings; until then the footer simply leaves it out.
   ============================================= */
(function () {
  'use strict';

  var SITE = 'https://rohitagarwala.goatcounter.com';

  // 1. Count this visit. GoatCounter's script reads where to send it from data-goatcounter.
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.setAttribute('data-goatcounter', SITE + '/count');
  document.head.appendChild(script);

  // 2. Show the site's total in the footer. If it can't be loaded (counter not switched on,
  //    blocked by an ad blocker, offline), the footer stays as it is.
  var counter = document.getElementById('visitor-count');
  if (!counter || !window.fetch) return;

  fetch(SITE + '/counter/TOTAL.json')
    .then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    })
    .then(function (data) {
      if (!data || !data.count) return;
      counter.querySelector('.visitor-number').textContent = data.count;  // e.g. "1,234"
      counter.hidden = false;
    })
    .catch(function () { /* nothing to show */ });
})();

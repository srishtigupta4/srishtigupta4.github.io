/*
  Visit tracking for srishtigupta4.github.io, using GoatCounter (free, no cookies).

  The only line you might ever need to change is GOATCOUNTER_CODE below:
  it must match the "code" you picked when you signed up at goatcounter.com.
  Your stats page is then https://<code>.goatcounter.com
*/
(function () {
  var GOATCOUNTER_CODE = 'srishtigupta';

  // Don't count you previewing the site on your own computer.
  var host = location.hostname;
  if (host === 'localhost' || host === '127.0.0.1' || location.protocol === 'file:') return;

  function getQuery(name) {
    var m = location.search.match(new RegExp('[?&]' + name + '=([^&]*)'));
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : undefined;
  }

  // Tagged links: srishtigupta4.github.io/?ref=bucknell shows up as "bucknell"
  // under Referrers, so you can tell which application a visit came from.
  var tag = getQuery('ref') || getQuery('utm_source');

  window.goatcounter = {
    // Clean page names: "/" for the home page, "/research.html" etc.,
    // with the ?ref=... part left out so each page is counted in one row.
    path: function () {
      var p = location.pathname.replace(/\/index\.html$/, '/');
      return p || '/';
    },
    referrer: function () {
      return tag ? 'link: ' + tag : (document.referrer || undefined);
    }
  };

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count');
  document.head.appendChild(s);

  // PDFs (your CV, your papers) can't run tracking code themselves, so count the
  // click on the link instead. Same for clicks on your email address.
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || !window.goatcounter || !window.goatcounter.count) return;
    var href = a.getAttribute('href');
    var name = null;
    if (/\.pdf($|\?)/i.test(href)) {
      name = href.indexOf('Srishti_Gupta_CV') !== -1
        ? 'Downloaded CV'
        : 'Opened paper: ' + href.split('/').pop().replace(/\.pdf.*$/i, '');
    } else if (/^mailto:/i.test(href)) {
      name = 'Clicked email address';
    } else if (/^https?:/i.test(href) && a.hostname !== location.hostname) {
      name = 'Outbound link: ' + a.hostname;
    }
    if (name) {
      window.goatcounter.count({ path: name, title: name, event: true });
    }
  });
})();

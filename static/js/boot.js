// Runs in <head> before first paint so reveal animations never flash.
document.documentElement.classList.add('js');

// The browser may skip a page-change ripple (hidden tab, very fast clicks). That is fine, so don't let it log an error:
// some skips happen before the page is given a transition to listen to.
addEventListener('unhandledrejection', function (e) {
  if (e.reason && /^Transition was (aborted|skipped)/.test(e.reason.message)) e.preventDefault();
});
['pageswap', 'pagereveal'].forEach(function (type) {
  addEventListener(type, function (e) {
    var t = e.viewTransition, quiet = function () {};
    if (t) { t.ready.catch(quiet); t.finished.catch(quiet); }
  });
});

// While the ripple plays, the browser sends every press to <html> instead of the link under it.
// So a press ends the ripple at once, and its click is passed on to what is really there.
addEventListener('pagereveal', function (e) {
  var t = e.viewTransition;
  if (!t) return;
  var pass = function (c) {
    if (c.target !== document.documentElement || c.metaKey || c.ctrlKey || c.shiftKey || c.altKey) return;
    var el = document.elementFromPoint(c.clientX, c.clientY), hit = el && el.closest('a, button, summary');
    if (hit) hit.click();
  };
  var press = function () { t.skipTransition(); addEventListener('click', pass, { once: true, capture: true }); };
  var done = function () { removeEventListener('pointerdown', press, true); };
  addEventListener('pointerdown', press, { once: true, capture: true });
  t.finished.then(done, done);
});

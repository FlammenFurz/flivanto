'use strict';
/* Snapshot 112 (6651-6660, ?v=109): Create ist ein ehrlich
   schlanker Start-Hub (Live/Chat/Dating/Gaming/Profil).
   Kein Video-Upload, kein Video-Plattform-Bereich, keine
   keine Bearbeitung, kein doppeltes Menue, keine
   Text-Kommunikation. Dating-Karte nur mit eigenem
   Dating-Profil (echter Server-Stand, ehrlicher
   Fallback + Retry, nie geraten). */
(function () {
  var ROUTES = {
    live: { msg: 'flivanto:open-live', path: '../live/index.html#live' },
    chat: { msg: 'flivanto:open-chat', path: '../chat/index.html' },
    dating: {
      msg: { type: 'flivanto:open-profile', view: 'dating' },
      path: '../profile/index.html?view=dating'
    },
    games: { msg: 'flivanto:open-games', path: '../games/index.html' },
    profile: {
      msg: { type: 'flivanto:open-profile', view: 'profile' },
      path: '../profile/index.html?view=profile'
    }
  };
  var leaving = false, leavingTimer = null;
  function setLeaving(on) {
    leaving = on;
    clearTimeout(leavingTimer); leavingTimer = null;
    document.querySelectorAll('.card').forEach(function (c) {
      if (on) c.setAttribute('aria-disabled', 'true');
      else c.removeAttribute('aria-disabled');
    });
  }
  function go(key) {
    var r = ROUTES[key];
    if (!r || leaving) return;
    setLeaving(true);
    leavingTimer = setTimeout(function () { setLeaving(false); }, 2500);
    if (parent !== window) parent.postMessage(r.msg, location.origin);
    else location.href = r.path;
  }
  document.querySelectorAll('[data-go]').forEach(function (c) {
    c.addEventListener('click', function () {
      go(c.getAttribute('data-go'));
    });
  });
  addEventListener('pageshow', function () { setLeaving(false); });

  /* Kein Upload: gezogene/eingefuegte Dateien laden nichts. */
  function noUpload(e) {
    e.preventDefault();
    var s = document.getElementById('hubStatus');
    if (s) s.textContent =
      'Kein Upload in Flivanto – hier gibt es Live, Chaträume, Dating und Spiele.';
  }
  addEventListener('dragover', function (e) {
    if (e.dataTransfer &&
        Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) {
      e.preventDefault(); e.dataTransfer.dropEffect = 'none';
    }
  });
  addEventListener('drop', function (e) {
    if (e.dataTransfer && e.dataTransfer.files &&
        e.dataTransfer.files.length) noUpload(e);
  });
  addEventListener('paste', function (e) {
    if (e.clipboardData && e.clipboardData.files &&
        e.clipboardData.files.length) noUpload(e);
  });

  /* APK ist nur Android: auf iPhone/iPad (auch iPadOS mit
     Desktop-Kennung + Touch) APK-Satz weg, iOS-Info bleibt. */
  var ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    var apk = document.getElementById('apkLine');
    if (apk) apk.hidden = true;
  }

  /* Dating-Sichtbarkeit nur aus echtem Stand (/api/me/profile):
     ohne dating_profile_created bleibt die Karte unsichtbar.
     Fehler/offline = ehrlich sagen + Retry, nichts raten. */
  var statusEl = document.getElementById('hubStatus');
  var retryBtn = document.getElementById('retryStand');
  var datingCard = document.getElementById('datingCard');
  var loading = false, rateUntil = 0, rateStep = 0;
  function setRetry(hidden) {
    if (!retryBtn) return;
    if (hidden && document.activeElement === retryBtn) {
      var first = document.querySelector('.card:not([hidden])');
      if (first) first.focus();
    }
    retryBtn.hidden = hidden;
  }
  function hideDating() {
    if (!datingCard) return;
    if (document.activeElement === datingCard) {
      var g = document.querySelector('[data-go="games"]');
      if (g) g.focus();
    }
    datingCard.hidden = true;
  }
  function loadStand(manual) {
    if (loading) return;
    if (Date.now() < rateUntil) {
      var sec = Math.ceil((rateUntil - Date.now()) / 1000);
      if (statusEl) statusEl.textContent =
        'Zu viele Anfragen – echter Stand lädt in ' + sec +
        ' Sek. wieder. Alle Bereiche bleiben nutzbar.';
      setRetry(false);
      return;
    }
    if (!navigator.onLine) {
      hideDating();
      if (statusEl) statusEl.textContent =
        'Du bist gerade offline – Dating zeigt sich erst mit echtem Stand. Alle anderen Bereiche bleiben antippbar.';
      setRetry(false);
      return;
    }
    loading = true;
    if (retryBtn) retryBtn.disabled = true;
    if (statusEl) {
      statusEl.setAttribute('aria-busy', 'true');
      if (manual) statusEl.textContent = 'Echter Stand wird geladen …';
    }
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 6000) : null;
    fetch('/api/me/profile', {
      credentials: 'same-origin', cache: 'no-store',
      headers: { 'x-flivanto-csrf': '1' },
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (r.status === 429) {
        var ra = r.headers && r.headers.get
          ? r.headers.get('retry-after') : null;
        var ms = /^\d+$/.test(String(ra || '').trim()) ? +ra * 1000 : 0;
        if (!ms) ms = Math.min(60000, 5000 * Math.pow(2, rateStep));
        rateUntil = Date.now() + Math.min(Math.max(ms, 1000), 300000);
        rateStep = Math.min(rateStep + 1, 4);
      } else if (r.ok) rateStep = 0;
      return r.json().catch(function () { return {}; })
        .then(function (d) {
          if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
          if (!r.ok || d.ok === false) {
            var e = new Error('Stand nicht ladbar');
            e.code = r.status;
            e.apiCode = typeof d.code === 'string' ? d.code : '';
            throw e;
          }
          return d;
        });
    }).then(function (d) {
      var p = d.profile;
      if (!p || typeof p !== 'object' || Array.isArray(p)) {
        throw new Error('Profil-Antwort unvollständig');
      }
      if (p.dating_profile_created === true) {
        if (datingCard) datingCard.hidden = false;
        if (statusEl) statusEl.textContent =
          'Echter Stand geladen – tippe auf einen Bereich.';
      } else {
        hideDating();
        if (statusEl) statusEl.textContent =
          'Dating ist erst sichtbar, wenn du selbst ein Dating-Profil erstellt hast (im Profil). Alle anderen Bereiche gehen schon.';
      }
      setRetry(true);
    }).catch(function (e) {
      hideDating();
      if (statusEl) statusEl.textContent =
        (e && (e.code === 401 ||
          ['age_not_eligible', 'email_not_verified', 'deactivated']
            .indexOf(e.apiCode) >= 0))
          ? 'Anmeldung abgelaufen – bitte neu anmelden. Alle Bereiche bleiben antippbar.'
          : 'Echter Stand gerade nicht ladbar – Dating bleibt versteckt, bis er da ist. Alle anderen Bereiche bleiben nutzbar.';
      setRetry(false);
    }).finally(function () {
      if (timer) clearTimeout(timer);
      loading = false;
      if (retryBtn) retryBtn.disabled = false;
      if (statusEl) statusEl.removeAttribute('aria-busy');
    });
  }
  if (retryBtn) retryBtn.addEventListener('click', function () {
    loadStand(true);
  });
  loadStand(false);
  addEventListener('online', function () { loadStand(false); });
})();

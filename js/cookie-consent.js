/* Converter Lab - local cookie-choice notice */
'use strict';

(() => {
  const key = 'cl-cookie-choice-v1';
  const root = document.body.dataset.root || '';
  let choice = '';

  try {
    choice = localStorage.getItem(key) || '';
  } catch (error) {
    console.warn('Cookie choice could not be read from browser storage.', error);
  }
  if (choice !== 'accepted' && choice !== 'rejected') choice = '';

  const banner = document.createElement('section');
  banner.className = 'cookie-banner';
  banner.setAttribute('aria-labelledby', 'cookie-title');
  banner.setAttribute('aria-describedby', 'cookie-copy');
  banner.hidden = Boolean(choice);
  banner.innerHTML = '<h2 id="cookie-title">Your privacy choices</h2>' +
    '<p id="cookie-copy">Converter Lab does not upload your files and currently loads no advertising or analytics scripts. The app itself does not set cookies; browser storage remembers your theme and this choice. Read our <a class="cookie-privacy" href="#">privacy policy</a> or see the <a class="cookie-libraries" href="#">public libraries</a> used by the tools.</p>' +
    '<div class="cookie-actions"><button class="btn cookie-accept" type="button">Accept</button>' +
    '<button class="btn cookie-reject" type="button">Reject</button>' +
    '<button class="btn cookie-see" type="button">Accept &amp; see libraries</button></div>';
  banner.querySelector('.cookie-privacy').href = root + 'privacy.html';
  banner.querySelector('.cookie-libraries').href = root + 'licenses.html';
  document.body.append(banner);

  function choose(value) {
    try {
      localStorage.setItem(key, value);
      banner.hidden = true;
    } catch (error) {
      console.warn('Cookie choice could not be saved to browser storage.', error);
      banner.hidden = true;
      const notice = document.createElement('p');
      notice.className = 'cookie-error-toast';
      notice.setAttribute('role', 'status');
      notice.textContent = 'Browser storage is unavailable, so your choice could not be saved for next time.';
      document.body.append(notice);
      setTimeout(() => notice.remove(), 7000);
    }
  }

  banner.querySelector('.cookie-accept').addEventListener('click', () => choose('accepted'));
  banner.querySelector('.cookie-reject').addEventListener('click', () => choose('rejected'));
  banner.querySelector('.cookie-see').addEventListener('click', () => {
    choose('accepted');
    window.location.href = root + 'licenses.html';
  });

  const footerNote = document.querySelector('.foot-note');
  if (footerNote) {
    const manage = document.createElement('button');
    manage.className = 'cookie-manage';
    manage.type = 'button';
    manage.textContent = 'Cookie choices';
    manage.addEventListener('click', () => {
      banner.hidden = false;
      banner.querySelector('.cookie-accept').focus();
    });
    footerNote.append(' ', manage);
  }
})();

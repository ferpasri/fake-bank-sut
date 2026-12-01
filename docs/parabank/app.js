'use strict';
// This is an educational fixture, not authentication or a real bank.
const page = document.body.dataset.page;
const sessionKey = 'testar-demo-bank-session';
if (page === 'login') {
  // Visiting the login page explicitly starts a fresh demo session.
  sessionStorage.removeItem(sessionKey);
  const form = document.getElementById('login');
  function login() {
    const user = form.elements.username.value;
    const pass = form.elements.password.value;
    form.elements.password.value = '';
    if (user === 'john' && pass === 'demo') {
      sessionStorage.setItem(sessionKey, 'john');
      location.assign('overview.htm');
    } else {
      document.getElementById('login-message').hidden = false;
    }
  }
  form.addEventListener('submit', event => { event.preventDefault(); login(); });
  // TESTAR WdSubmitAction calls document.getElementById('login').submit().
  // Native submit() bypasses the submit event; override this instance only.
  // This also avoids sending the demo credentials over the network.
  form.submit = login;
} else if (page === 'cookies') {
  function choose(value) {
    const path = location.pathname.replace(/[^/]*$/, '');
    document.cookie = 'testar_demo_consent=' + value + '; Path=' + path + '; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    location.assign('oracle-index.htm');
  }
  document.getElementById('accept-cookies').addEventListener('click', () => choose('accepted'));
  document.getElementById('reject-cookies').addEventListener('click', () => choose('rejected'));
} else if (page === 'oracle') {
  // Preserve the exact href required by the oracle, but never visit a third party.
  document.getElementById('forums-link').addEventListener('click', event => event.preventDefault());
} else if (page === 'account') {
  if (sessionStorage.getItem(sessionKey) !== 'john') {
    location.replace('index.htm');
  } else {
    document.getElementById('logout').addEventListener('click', () => sessionStorage.removeItem(sessionKey));
    if (document.body.dataset.oracles === 'true') {
      // Intentional console fault; no failing external network request needed.
      console.error('Demo Bank: intentional browser console error for TESTAR');
    }
  }
}

(function () {
    'use strict';

    const SESSION_KEY = 'portfolio-admin-session';
    // SHA-256 of "kayto@admin\nkayto@1983". This is a local convenience gate,
    // not a substitute for authentication enforced by a server.
    const EXPECTED_DIGEST = '73216d1d4e56a49472e79f17b062337f0a63d010e51ab21f71df9637957ff629';
    const root = document.documentElement;
    const form = document.getElementById('login-form');
    const error = document.getElementById('login-error');
    const loginButton = form.querySelector('button[type="submit"]');

    try {
        if (sessionStorage.getItem(SESSION_KEY) === '1') root.classList.add('authenticated');
    } catch (_) {
        // The login form still works for this page load if storage is disabled.
    }

    form.addEventListener('submit', async event => {
        event.preventDefault();
        error.hidden = true;
        loginButton.disabled = true;

        const username = document.getElementById('login-username').value.trim().toLowerCase();
        const password = document.getElementById('login-password').value;
        try {
            const bytes = new TextEncoder().encode(`${username}\n${password}`);
            const digest = await crypto.subtle.digest('SHA-256', bytes);
            const actual = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
            if (actual !== EXPECTED_DIGEST) {
                error.hidden = false;
                document.getElementById('login-password').value = '';
                return;
            }

            try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (_) { /* Current page can still be unlocked. */ }
            root.classList.add('authenticated');
            window.location.reload();
        } catch (_) {
            error.textContent = 'Login could not be checked in this browser. Open the admin through localhost and try again.';
            error.hidden = false;
        } finally {
            loginButton.disabled = false;
        }
    });

    document.getElementById('logout-button').addEventListener('click', () => {
        try { sessionStorage.removeItem(SESSION_KEY); } catch (_) { /* Reload still returns to the login page. */ }
        root.classList.remove('authenticated');
        window.location.reload();
    });
})();

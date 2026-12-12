const root = document.documentElement;
const themeButton = document.getElementById('theme-toggle');
const menuButton = document.getElementById('hamburger-menu');
const menu = document.getElementById('nav-menu');
const form = document.getElementById('contact-form');

document.getElementById('year').textContent = new Date().getFullYear();

function setTheme(theme) {
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-checked', String(theme === 'dark'));
    themeButton.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
}

let initialTheme = 'light';
try {
    if (localStorage.getItem('theme') === 'dark') initialTheme = 'dark';
} catch { /* Storage may be disabled. */ }
setTheme(initialTheme);
themeButton.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
    try { localStorage.setItem('theme', root.dataset.theme); } catch { /* Session only. */ }
});

function setMenu(open) {
    menu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? 'Close' : 'Menu';
}

menuButton.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    setMenu(open);
    if (open) menu.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', event => {
    if (event.target !== menuButton && menu.classList.contains('open')) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
        setMenu(false);
        menuButton.focus();
    }
});
menu.closest('nav').addEventListener('focusout', event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const status = document.getElementById('contact-status');
    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = '';
    try {
        const response = await fetch(form.action, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: new FormData(form)
        });
        if (!response.ok) throw new Error('Submission failed');
        form.reset();
        status.textContent = 'Message sent. Thanks for getting in touch.';
    } catch {
        status.textContent = 'Could not send your message. Please try again or email parosh703@gmail.com.';
    } finally {
        button.disabled = false;
        button.textContent = label;
    }
});

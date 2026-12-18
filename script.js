const contactMethods = document.querySelectorAll('input[name="contact_method"]');
const phoneOption = document.getElementById('reply-phone');
const phoneField = document.getElementById('phone-field');
const phoneInput = document.getElementById('user-phone');

function updatePhoneField() {
    const needsPhone = phoneOption.checked;
    phoneField.hidden = !needsPhone;
    phoneInput.disabled = !needsPhone;
    phoneInput.required = needsPhone;
}

contactMethods.forEach((option) => {
    option.addEventListener('change', updatePhoneField);
});
window.addEventListener('pageshow', updatePhoneField);
updatePhoneField();

const menuToggle = document.querySelector('.menu-toggle');
const primaryNavigation = document.getElementById('primary-navigation');

function setMenuOpen(isOpen) {
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Закрити меню' : 'Відкрити меню');
    primaryNavigation.classList.toggle('is-open', isOpen);
}

menuToggle.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

primaryNavigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
});

window.matchMedia('(min-width: 701px)').addEventListener('change', () => setMenuOpen(false));



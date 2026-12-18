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



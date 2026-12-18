const contact = document.getElementById('contact');
const copyButton = document.getElementById('copy-email');
const copyLabel = copyButton.querySelector('span');
const email = document.getElementById('email');

document.getElementById('contact-link').addEventListener('click', (event) => {
    if (!contact.showModal) return;
    event.preventDefault();
    copyLabel.textContent = 'Copy email';
    contact.showModal();
});

copyButton.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(email.textContent);
        copyLabel.textContent = 'Copied!';
    } catch {
        window.getSelection().selectAllChildren(email);
        copyLabel.textContent = 'Email selected';
    }
});

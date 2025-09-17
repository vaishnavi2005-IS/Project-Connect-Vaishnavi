// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Live Character Count for Textarea
const messageField = document.getElementById('message');
const charCountDisplay = document.getElementById('char-count');

messageField.addEventListener('input', () => {
    const count = messageField.value.length;
    charCountDisplay.textContent = `Characters: ${count}`;
});

// Display Current Year in Footer
const yearSpan = document.getElementById('year');
yearSpan.textContent = new Date().getFullYear();

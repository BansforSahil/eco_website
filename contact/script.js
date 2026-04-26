// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
    });
});

// Contact Form Submit
const submitBtn = document.getElementById('submitBtn');
const successMsg = document.getElementById('successMsg');

submitBtn.addEventListener('click', () => {
    const fname = document.getElementById('fname').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!fname || !email || !message) {
        submitBtn.style.background = '#c0392b';
        submitBtn.textContent = 'Please fill in required fields';
        setTimeout(() => {
            submitBtn.style.background = '';
            submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
        }, 2000);
        return;
    }

    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        submitBtn.style.display = 'none';
        successMsg.classList.add('show');
    }, 1200);
});
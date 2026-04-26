// ══════════════════════════════════════════════
//  NemuWala — Shop Script
//  ✅ Filter Buttons
//  ✅ Checkout Modal
//  ✅ Razorpay Payment
//  ✅ WhatsApp Business Notification
// ══════════════════════════════════════════════

// ─────────────────────────────────────────────
// ⚙️  CONFIGURATION — EDIT THESE TWO VALUES
// ─────────────────────────────────────────────
const RAZORPAY_KEY    = 'YOUR_RAZORPAY_KEY_ID';   // e.g. rzp_live_xxxxxxxxxx
const WHATSAPP_NUMBER = '91XXXXXXXXXX';            // e.g. 919876543210 (no + or spaces)
// ─────────────────────────────────────────────


// ══════════════════════════════════════════════
// 1. FILTER BUTTONS
// ══════════════════════════════════════════════
const filterBtns   = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        productCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.3s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Inject fadeIn keyframe
const kfStyle = document.createElement('style');
kfStyle.textContent = `@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`;
document.head.appendChild(kfStyle);


// ══════════════════════════════════════════════
// 2. CHECKOUT MODAL — STATE
// ══════════════════════════════════════════════
let selectedProduct = { name: '', price: 0 };

const overlay       = document.getElementById('checkout-overlay');
const modal         = document.getElementById('checkout-modal');
const closeBtn      = document.getElementById('checkout-close');
const form          = document.getElementById('checkout-form');
const successOverlay = document.getElementById('success-overlay');
const successCloseBtn = document.getElementById('success-close-btn');


// ──────────────────────────────────────────────
// Open checkout — called from Buy Now / Quick Add
// ──────────────────────────────────────────────
function openCheckout(name, price) {
    selectedProduct = { name, price };

    document.getElementById('summary-product-name').textContent  = name;
    document.getElementById('summary-product-price').textContent = `₹${price}`;
    document.getElementById('summary-total').textContent          = `₹${price}`;
    document.getElementById('pay-btn-amount').textContent         = `₹${price}`;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Reset step indicators
    document.getElementById('step-indicator-1').classList.add('active');
    document.getElementById('step-indicator-2').classList.remove('active');
}

function closeCheckout() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}


// ──────────────────────────────────────────────
// Wire Buy Now buttons
// ──────────────────────────────────────────────
document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const name  = btn.dataset.name;
        const price = parseInt(btn.dataset.price, 10);
        openCheckout(name, price);
    });
});

// Wire Quick Add buttons
document.querySelectorAll('.quick-add').forEach(btn => {
    btn.addEventListener('click', () => {
        const name  = btn.dataset.name;
        const price = parseInt(btn.dataset.price, 10);
        openCheckout(name, price);
    });
});

// Close on × button
closeBtn.addEventListener('click', closeCheckout);

// Close on backdrop click
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeCheckout();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (overlay.classList.contains('active'))  closeCheckout();
        if (successOverlay.classList.contains('active')) closeSuccess();
    }
});


// ══════════════════════════════════════════════
// 3. FORM VALIDATION
// ══════════════════════════════════════════════
function setError(id, msg) {
    document.getElementById(id).textContent = msg;
}

function clearErrors() {
    ['err-name', 'err-phone', 'err-address', 'err-city', 'err-pincode', 'err-state']
        .forEach(id => document.getElementById(id).textContent = '');
}

function validateForm() {
    clearErrors();
    let valid = true;

    const name    = document.getElementById('c-name').value.trim();
    const phone   = document.getElementById('c-phone').value.trim();
    const address = document.getElementById('c-address').value.trim();
    const city    = document.getElementById('c-city').value.trim();
    const pincode = document.getElementById('c-pincode').value.trim();
    const state   = document.getElementById('c-state').value;

    if (!name) { setError('err-name', 'Please enter your full name'); valid = false; }

    if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
        setError('err-phone', 'Enter a valid 10-digit Indian mobile number');
        valid = false;
    }

    if (!address) { setError('err-address', 'Please enter your street address'); valid = false; }
    if (!city)    { setError('err-city', 'Please enter your city'); valid = false; }

    if (!pincode || !/^\d{6}$/.test(pincode)) {
        setError('err-pincode', 'Enter a valid 6-digit pincode');
        valid = false;
    }

    if (!state) { setError('err-state', 'Please select your state'); valid = false; }

    return valid;
}


// ══════════════════════════════════════════════
// 4. RAZORPAY PAYMENT
// ══════════════════════════════════════════════
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Activate Step 2 indicator
    document.getElementById('step-indicator-2').classList.add('active');

    initiateRazorpay();
});

function initiateRazorpay() {
    const name    = document.getElementById('c-name').value.trim();
    const phone   = document.getElementById('c-phone').value.trim();
    const email   = document.getElementById('c-email').value.trim();

    const options = {
        key:         RAZORPAY_KEY,
        amount:      selectedProduct.price * 100,   // paise
        currency:    'INR',
        name:        'NemuWala',
        description: selectedProduct.name,
        image:       '/img/logo/logo.png',
        prefill: {
            name:    name,
            contact: phone,
            email:   email || undefined,
        },
        notes: {
            product: selectedProduct.name,
            address: document.getElementById('c-address').value.trim(),
        },
        theme: { color: '#1a1a2e' },

        // ✅ Called when payment is SUCCESSFUL
        handler: function (response) {
            closeCheckout();
            sendWhatsAppNotification(response.razorpay_payment_id);
            showSuccess(response.razorpay_payment_id);
        },

        // Called when modal is closed before completing
        modal: {
            ondismiss: function () {
                document.getElementById('step-indicator-2').classList.remove('active');
            }
        }
    };

    const rzp = new Razorpay(options);

    rzp.on('payment.failed', function (response) {
        alert(`Payment failed: ${response.error.description}\nPlease try again.`);
        document.getElementById('step-indicator-2').classList.remove('active');
    });

    rzp.open();
}


// ══════════════════════════════════════════════
// 5. WHATSAPP BUSINESS NOTIFICATION
// ══════════════════════════════════════════════
function sendWhatsAppNotification(paymentId) {
    const name    = document.getElementById('c-name').value.trim();
    const phone   = document.getElementById('c-phone').value.trim();
    const email   = document.getElementById('c-email').value.trim();
    const address = document.getElementById('c-address').value.trim();
    const city    = document.getElementById('c-city').value.trim();
    const state   = document.getElementById('c-state').value;
    const pincode = document.getElementById('c-pincode').value.trim();
    const notes   = document.getElementById('c-notes').value.trim();

    const message =
`🛒 *New Order — NemuWala* 🍋

━━━━━━━━━━━━━━━━━
📦 *Product:* ${selectedProduct.name}
💰 *Amount Paid:* ₹${selectedProduct.price}
🔑 *Payment ID:* ${paymentId}
━━━━━━━━━━━━━━━━━

👤 *Customer Details*
• Name: ${name}
• Phone: +91 ${phone}${email ? `\n• Email: ${email}` : ''}

📍 *Delivery Address*
${address}
${city}, ${state} — ${pincode}
${notes ? `\n📝 Notes: ${notes}` : ''}
━━━━━━━━━━━━━━━━━
⏰ Ordered on ${new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}`;

    const encoded = encodeURIComponent(message);
    const waURL   = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

    // Open WhatsApp in a new tab
    window.open(waURL, '_blank');
}


// ══════════════════════════════════════════════
// 6. SUCCESS MODAL
// ══════════════════════════════════════════════
function showSuccess(paymentId) {
    document.getElementById('success-payment-id').textContent = paymentId || '—';
    successOverlay.classList.add('active');
}

function closeSuccess() {
    successOverlay.classList.remove('active');
    form.reset();
    clearErrors();
}

successCloseBtn.addEventListener('click', closeSuccess);
successOverlay.addEventListener('click', (e) => {
    if (e.target === successOverlay) closeSuccess();
});
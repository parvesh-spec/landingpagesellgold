
function contactWhatsApp() {
    // Facebook Pixel Contact Event Tracking
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Contact');
    }
    
    // अपना WhatsApp नंबर यहाँ डालें (बिना + के, देश कोड के साथ)
    const phoneNumber = "918684000287"; // SELL GOLD GOHANA
    const message = "नमस्ते! मैं सोना बेचना चाहता/चाहती हूँ। कृपया रेट बताएं।";
    
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

function showLocation() {
    const locationDiv = document.getElementById('location');
    if (locationDiv.style.display === 'none') {
        locationDiv.style.display = 'block';
    } else {
        locationDiv.style.display = 'none';
    }
}

// Page load animation
window.addEventListener('load', function() {
    document.querySelector('.container').style.opacity = '0';
    document.querySelector('.container').style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        document.querySelector('.container').style.transition = 'all 0.5s ease';
        document.querySelector('.container').style.opacity = '1';
        document.querySelector('.container').style.transform = 'translateY(0)';
    }, 100);
});

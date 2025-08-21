// Global variables
let selectedPlan = null;
let selectedAmount = 0;

// Handle payment button click
function handlePayment(planType, amount) {
    selectedPlan = planType;
    selectedAmount = amount;
    // Update modal content
    const planTitles = {
        'monthly': 'Monthly Membership',
        'quarterly': '3 Months Membership',
        'yearly': 'Yearly Membership'
    };
    document.getElementById('selectedPlanTitle').textContent = planTitles[planType];
    document.getElementById('selectedPlanAmount').textContent = `₹${amount.toLocaleString()}`;

    sessionStorage.setItem("planType",planType);
    sessionStorage.setItem("selectedPlanAmount",amount);

    // Show modal
    document.getElementById('paymentModal').style.display = 'block';

    // Add body scroll lock
    document.body.style.overflow = 'hidden';
}

  
// Close modal
function closeModal() {
    document.getElementById('paymentModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    selectedPlan = null;
    selectedAmount = 0;
}

// Process payment
function processPayment() {
    const selectedPaymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    const specificUserId=sessionStorage.getItem("specificUserId");

    const planType=sessionStorage.getItem("planType");
    const selectedPlanAmount=sessionStorage.getItem("selectedPlanAmount");

    // Show loading state
    const confirmBtn = document.querySelector('.confirm-pay-btn');
    const originalText = confirmBtn.innerHTML;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    confirmBtn.disabled = true;

    // Simulate payment processing
    setTimeout(() => {
        // Reset button
        confirmBtn.innerHTML = originalText;
        confirmBtn.disabled = false;

        // Show success message
        showSuccessMessage();

        // Log payment details (in real app, this would go to your backend)
        console.log('Payment Details:', {
            plan: selectedPlan,
            amount: selectedAmount,
            paymentMethod: selectedPaymentMethod,
            timestamp: new Date().toISOString()
        });

        fetch("http://localhost:8080/PaymentStatus/setPaymentStatus", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: specificUserId,
            mobileNumber: "123456",
            paymentStatus: "paid",
            selectedPlanAmount: selectedPlanAmount,
            planType: planType
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Payment failed");
        }
        return response.text();
    })
    .then(data => {
        console.log("Backend Response:", data);

        // Reset button
        confirmBtn.innerHTML = originalText;
        confirmBtn.disabled = false;

        // Show success message
        showSuccessMessage();

        // Close modal after success
        setTimeout(() => {
            closeModal();
        }, 3000);
    })
    .catch(error => {
        console.error("Error:", error);
        confirmBtn.innerHTML = originalText;
        confirmBtn.disabled = false;
        alert("Payment failed ❌");
    });

        // Close modal after success
        setTimeout(() => {
            closeModal();
        }, 3000);
    }, 2000);
}

// Show success message
function showSuccessMessage() {
    const username = sessionStorage.getItem("specificUserId");
    const modalBody = document.querySelector('.modal-body');
    const planTitles = {
        'monthly': 'Monthly Membership',
        'quarterly': '3 Months Membership',
        'yearly': 'Yearly Membership'
    };

    modalBody.innerHTML = `
        <div class="success-message">
            <i class="fas fa-check-circle" style="font-size: 48px; color: #27ae60; margin-bottom: 15px;"></i>
            <h3 style="margin-bottom: 10px;">Payment Successful!</h3>
            <p>Your ${planTitles[selectedPlan]} has been activated.</p>
            <p style="margin-top: 10px; font-size: 14px; color: #666;">
                You will receive a confirmation email shortly.
            </p>
        </div>
    `;

    // Hide footer buttons
    document.querySelector('.modal-footer').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    
    const modal = document.getElementById('paymentModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Handle escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Add smooth scrolling for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Add entrance animations
    const planCards = document.querySelectorAll('.plan-card');
    const infoCards = document.querySelectorAll('.info-card');

    // Animate plan cards on load
    planCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });

    // Animate info cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    infoCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});

// Add ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

// Add ripple effect styles
const style = document.createElement('style');
style.textContent = `
    .pay-btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add ripple effect to all pay buttons
document.addEventListener('DOMContentLoaded', function() {
    const payButtons = document.querySelectorAll('.pay-btn');
    payButtons.forEach(button => {
        button.addEventListener('click', createRipple);
    });
});
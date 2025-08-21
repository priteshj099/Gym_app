// Member dashboard functionality

// View Dashboard
function viewDashboard() {
    showMessage('Redirecting to your personal dashboard...', 'success');
    
    // Simulate dashboard loading
    setTimeout(() => {
        console.log('Navigating to member dashboard');
        // In a real application, this would redirect to the dashboard
        // window.location.href = 'dashboard.html';
        showMessage('Dashboard feature coming soon!', 'info');
    }, 1500);
}

// Renew Membership
function renewMembership() {
    showMessage('Redirecting to membership renewal...', 'success');
    
    // Simulate renewal process
    setTimeout(() => {
        console.log('Navigating to membership renewal');
        // In a real application, this would redirect to the plans page
        window.location.href = 'index.html';
    }, 1500);
}

// Book Class
function bookClass() {
    showMessage('Opening class booking system...', 'success');
    
    setTimeout(() => {
        console.log('Opening class booking');
        showMessage('Class booking feature coming soon!', 'info');
    }, 1000);
}

// View Schedule
function viewSchedule() {
    showMessage('Loading your workout schedule...', 'success');
    
    setTimeout(() => {
        console.log('Loading workout schedule');
        showMessage('Schedule feature coming soon!', 'info');
    }, 1000);
}

// Track Progress
function trackProgress() {
    showMessage('Opening progress tracker...', 'success');
    
    setTimeout(() => {
        console.log('Opening progress tracker');
        showMessage('Progress tracking feature coming soon!', 'info');
    }, 1000);
}

// Contact Trainer
function contactTrainer() {
    showMessage('Connecting you with your trainer...', 'success');
    
    setTimeout(() => {
        console.log('Contacting trainer');
        showMessage('Trainer contact feature coming soon!', 'info');
    }, 1000);
}

// Show message function
function showMessage(message, type = 'info') {
    // Remove any existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    messageDiv.textContent = message;
    
    // Style the message
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        font-weight: bold;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        animation: slideInRight 0.3s ease;
    `;
    
    // Set colors based on type
    switch(type) {
        case 'success':
            messageDiv.style.backgroundColor = '#d4edda';
            messageDiv.style.color = '#155724';
            messageDiv.style.border = '1px solid #c3e6cb';
            break;
        case 'info':
            messageDiv.style.backgroundColor = '#d1ecf1';
            messageDiv.style.color = '#0c5460';
            messageDiv.style.border = '1px solid #bee5eb';
            break;
        case 'warning':
            messageDiv.style.backgroundColor = '#fff3cd';
            messageDiv.style.color = '#856404';
            messageDiv.style.border = '1px solid #ffeaa7';
            break;
        default:
            messageDiv.style.backgroundColor = '#f8d7da';
            messageDiv.style.color = '#721c24';
            messageDiv.style.border = '1px solid #f5c6cb';
    }
    
    // Add to page
    document.body.appendChild(messageDiv);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                messageDiv.remove();
            }, 300);
        }
    }, 3000);
}

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add entrance animations on page load
document.addEventListener('DOMContentLoaded', function() {
    // Animate quick access cards
    const accessCards = document.querySelectorAll('.access-card');
    accessCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100 + 300);
    });
    
    // Animate benefit items
    const benefitItems = document.querySelectorAll('.benefit-item');
    benefitItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 50 + 800);
    });
    
    // Welcome message
    setTimeout(() => {
        showMessage('Welcome back! Your membership is active.', 'success');
    }, 1000);
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Press 'D' for dashboard
    if (event.key === 'd' || event.key === 'D') {
        if (!event.ctrlKey && !event.altKey) {
            viewDashboard();
        }
    }

    // Press 'R' for renew
    if (event.key === 'r' || event.key === 'R') {
        if (!event.ctrlKey && !event.altKey) {
            renewMembership();
        }
    }
});

// Update membership days remaining (simulate real-time update)
function updateDaysRemaining() {
    const daysElement = document.querySelector('.detail-content p');
    if (daysElement && daysElement.textContent.includes('Days')) {
        // This would typically come from a server/database
        const currentDays = parseInt(daysElement.textContent);
        if (!isNaN(currentDays)) {
            // Simulate day countdown (in real app, this would be calculated from server time)
            console.log(`Days remaining: ${currentDays}`);
        }
    }
}

// Call update function (in real app, this might be called periodically)
updateDaysRemaining();


function clearSession() {
    sessionStorage.clear();
    alert("All session data cleared!");
}
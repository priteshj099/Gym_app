let loginStatus=null;

document.addEventListener('DOMContentLoaded', function() {
    let loginStatus=sessionStorage.getItem("loginStatus");
    const selectedUserType=sessionStorage.getItem("selectedUserType");
    const specificUserId=sessionStorage.getItem("specificUserId");

    if(loginStatus!==null)
    {
        let loginDiv=document.getElementsByClassName("nav-item");
        let fifthLoginDiv=loginDiv[4];

        if(selectedUserType=="member")
        {
            fetch(`http://localhost:8080/PaymentStatus/checkPaymentStatus?username=${encodeURIComponent(specificUserId)}`, {
            method: "POST"
        })
        .then(response=>response.text())
        .then(data=>{

        if(data=="subscriber")
        {
            fifthLoginDiv.innerHTML=`<a href="member.html">
            <P style="color: black;display: inline-block;   /* or block, but inline-block works for <p> in a line */
            max-width: 100px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            vertical-align: middle; " id="headertext">${specificUserId}</P>
        </a>`;
        }
        else
        {
            fifthLoginDiv.innerHTML=`<a href="plans.html">
            <P style="color: black;display: inline-block;   /* or block, but inline-block works for <p> in a line */
            max-width: 100px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            vertical-align: middle; " id="headertext">${specificUserId}</P>
        </a>`;
        }
      })
        }

        else if(selectedUserType=="admin")
        {
            fifthLoginDiv.innerHTML=`<a href="contact.html">
            <P style="color: black;display: inline-block;   /* or block, but inline-block works for <p> in a line */
            max-width: 100px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            vertical-align: middle; " id="headertext">${specificUserId}</P>
        </a>`;
        }
    }

    const contactForm = document.getElementById('contactForm');

    // Form submission handler
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const formObject = {};

        // Convert FormData to object
        for (let [key, value] of formData.entries()) {
            formObject[key] = value;
        }

        // Validate required fields
        const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message'];
        let isValid = true;

        requiredFields.forEach(field => {
            const input = document.getElementById(field);
            if (!formObject[field] || formObject[field].trim() === '') {
                showFieldError(input, 'This field is required');
                isValid = false;
            } else {
                clearFieldError(input);
            }
        });

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const emailInput = document.getElementById('email');
        if (formObject.email && !emailRegex.test(formObject.email)) {
            showFieldError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate phone number if provided
        const phoneInput = document.getElementById('phone');
        if (formObject.phone && formObject.phone.trim() !== '') {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(formObject.phone.replace(/[\s\-\(\)]/g, ''))) {
                showFieldError(phoneInput, 'Please enter a valid phone number');
                isValid = false;
            }
        }

        if (isValid) {
            // Show loading state
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Show success message
                showSuccessMessage();

                // Reset form
                contactForm.reset();

                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                // Log form data (in real implementation, send to server)
                console.log('Form submitted:', formObject);

                // Scroll to success message
                document.querySelector('.success-message').scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }, 2000);
        }
    });

    // Show field error
    function showFieldError(input, message) {
        clearFieldError(input);

        input.style.borderColor = '#e74c3c';
        input.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.1)';

        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '5px';
        errorDiv.textContent = message;

        input.parentNode.appendChild(errorDiv);
    }

    // Clear field error
    function clearFieldError(input) {
        input.style.borderColor = '#e0e0e0';
        input.style.boxShadow = 'none';

        const existingError = input.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    // Show success message
    function showSuccessMessage() {
        // Remove existing success message if any
        const existingMessage = document.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create success message
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message show';
        successDiv.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <div>
                <strong>Message sent successfully!</strong><br>
                Thank you for contacting FORGE Gym. We'll get back to you within 24 hours.
            </div>
        `;

        // Insert before the form
        const formContainer = document.querySelector('.form-container');
        formContainer.insertBefore(successDiv, formContainer.firstChild);

        // Auto-hide after 10 seconds
        setTimeout(() => {
            successDiv.style.opacity = '0';
            setTimeout(() => {
                if (successDiv.parentNode) {
                    successDiv.remove();
                }
            }, 300);
        }, 10000);
    }

    // Real-time validation for email
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailRegex.test(this.value)) {
            showFieldError(this, 'Please enter a valid email address');
        } else {
            clearFieldError(this);
        }
    });

    // Real-time validation for phone
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(this.value.replace(/[\s\-\(\)]/g, ''))) {
                showFieldError(this, 'Please enter a valid phone number');
            } else {
                clearFieldError(this);
            }
        }
    });

    // Clear errors on input
    const allInputs = contactForm.querySelectorAll('input, select, textarea');
    allInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.parentNode.querySelector('.field-error')) {
                clearFieldError(this);
            }
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add animation to info cards on scroll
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

    // Observe info cards
    document.querySelectorAll('.info-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

contactForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const firstName=document.getElementById("firstName");
    const lastName=document.getElementById("lastName");
    const email=document.getElementById("email");
    const phone=document.getElementById("phone");
    const subject=document.getElementById("subject");
    const message=document.getElementById("message");

    fetch(`http://localhost:8080/contactus/info`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            firstName: firstName.value,
            lastName: lastName.value,
            email: email.value,
            phone: phone.value,
            subject: subject.value,
            message:message.value
        })
    }).then(response=>response.text())
    .then(data=>{
        alert(data);
    })
    })
});


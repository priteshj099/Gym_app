let loginStatus = null;

document.addEventListener("DOMContentLoaded", () => {
    let loginStatus = sessionStorage.getItem("loginStatus");
    const selectedUserType = sessionStorage.getItem("selectedUserType");
    const specificUserId = sessionStorage.getItem("specificUserId");

    if (loginStatus !== null) {
        let loginDiv = document.getElementsByClassName("nav-item");
        let memberButton = document.getElementsByClassName("floating-button")[0];
        let fifthLoginDiv = loginDiv;

        if (selectedUserType == "member") {
            // Note: This API call may fail due to CORS policy if the server is not configured correctly.
            // As discussed previously, you need to configure the server to include 'Access-Control-Allow-Origin' header.
            fetch(`http://localhost:8080/PaymentStatus/checkPaymentStatus?username=${encodeURIComponent(specificUserId)}`, {
                method: "POST"
            })
            .then(response => response.text())
            .then(data => {
                if (data == "subscriber") {
                    memberButton.innerHTML = `<a href="member.html">Become a Member</a>`;
                    // Assuming you want to update the last nav item. The original code was using a class name, which would affect multiple elements.
                    // This change targets the last nav-item element specifically.
                    loginDiv[loginDiv.length - 1].innerHTML = `<a href="member.html">
                        <P style="color: black;display: inline-block; max-width: 100px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; vertical-align: middle;" id="headertext">${specificUserId}</P>
                    </a>`;
                } else {
                    memberButton.innerHTML = `<a href="plans.html">Become a Member</a>`;
                    loginDiv[loginDiv.length - 1].innerHTML = `<a href="plans.html">
                        <P style="color: black;display: inline-block; max-width: 100px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; vertical-align: middle;" id="headertext">${specificUserId}</P>
                    </a>`;
                }
            })
            .catch(error => console.error("Failed to fetch payment status:", error));
        } else if (selectedUserType == "admin") {
            memberButton.innerHTML = `<a href="adminPreDash.html">Go to Admin Page</a>`;
            loginDiv[loginDiv.length - 1].innerHTML = `<a href="adminPreDash.html">
                <P style="color: black;display: inline-block; max-width: 100px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; vertical-align: middle;" id="headertext">${specificUserId}</P>
            </a>`;
        }
    }

    // New Professional Sliding Banner Logic
    const slidingBanner = document.getElementById('slidingBanner');
    const bannerTexts = [
        "Welcome to FORGE! The gym where strength, community, and well-being unite.",
        "Our philosophy: Transform lives with top-tier equipment, expert trainers, and a supportive atmosphere.",
        "Members enjoy advanced training zones, tailored nutrition plans, and spotless shower facilities.",
        "Security and hygiene – our facility is monitored and sanitized regularly for your safety.",
        "Worried about starting? Every level is welcome. Our trainers work with you, your goals and schedule.",
        "Join our newsletter below for updates, offers & healthy tips!",
        "FORGE: Empowering your journey, one rep at a time."
    ];
    let bannerIndex = 0;

    function showBanner() {
        // Fade out and move old text off-screen
        slidingBanner.style.opacity = 0;
        slidingBanner.style.transform = 'translateX(-150%)';
        
        // Use a short delay before changing content and fading back in
        setTimeout(() => {
            slidingBanner.textContent = bannerTexts[bannerIndex];
            // Fade in and slide new text to center
            slidingBanner.style.transition = 'opacity 1.1s, transform 1.1s cubic-bezier(.69,.35,.24,.96)';
            slidingBanner.style.opacity = 1;
            slidingBanner.style.transform = 'translateX(-50%)';
        }, 500); // Wait for half a second before changing content
    }

    function nextBanner() {
        bannerIndex = (bannerIndex + 1) % bannerTexts.length;
        showBanner();
    }
    
    // Initial display and then set interval
    showBanner();
    setInterval(nextBanner, 5000); // Every 5 seconds for a professional feel
});

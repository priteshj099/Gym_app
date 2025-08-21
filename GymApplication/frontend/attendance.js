function showSuccessMessage(message) {
            const resultElement = document.getElementById("result");
            const messageText = resultElement.querySelector(".message-text");
            
            messageText.textContent = message;
            resultElement.style.display = "flex";
            
            resultElement.style.animation = "slideIn 0.3s ease";
        }

        function showErrorMessage(message) {
            const errorElement = document.getElementById("error");
            const messageText = errorElement.querySelector(".message-text");
            
            messageText.textContent = message;
            errorElement.style.display = "flex";
            
            errorElement.style.animation = "slideIn 0.3s ease";
        }

        function showLoadingMessage(message) {
            const resultElement = document.getElementById("result");
            const messageText = resultElement.querySelector(".message-text");
            
            const loadingSpinner = '<span class="loading"></span>';
            messageText.innerHTML = loadingSpinner + message;
            
            resultElement.className = "status-message success-message";
            resultElement.style.display = "flex";
        }

        function hideLoadingMessage() {
            const resultElement = document.getElementById("result");
            resultElement.style.display = "none";
        }

        function hideAllMessages() {
            const resultElement = document.getElementById("result");
            const errorElement = document.getElementById("error");
            
            resultElement.style.display = "none";
            errorElement.style.display = "none";
        }

        // --- New Functions for Check-in List ---
        // Function to fetch today's check-ins from the backend
        async function fetchAndRenderCheckins() {
            console.log("Fetching today's attendance...");
            const checkinsList = document.getElementById("checkins-list");
            checkinsList.innerHTML = `<p class="no-checkins-message">Loading today's check-ins...</p>`;

            try {
                // This assumes your backend has a GET endpoint for today's attendance.
                const response = await fetch("http://localhost:8080/attendance/getTodaysCheckins", {
                    method: "GET",
                    headers: { "Content-Type": "application/json" }
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const checkins = await response.json();
                console.log("Received today's check-ins:", checkins);
                renderCheckins(checkins);

            } catch (error) {
                console.error("Failed to fetch today's attendance:", error);
                checkinsList.innerHTML = `<p class="no-checkins-message error-message">Failed to load check-ins. Please check the server connection.</p>`;
            }
        }
        
        // Function to render the list of check-ins
        function renderCheckins(checkins) {
            const checkinsList = document.getElementById("checkins-list");
            checkinsList.innerHTML = ""; // Clear the list before rendering

            if (checkins.length === 0) {
                checkinsList.innerHTML = `<p class="no-checkins-message">No check-ins recorded yet today.</p>`;
                return;
            }

            checkins.forEach(checkin => {
                const row = document.createElement("div");
                row.className = "checkin-row";
                
                const username = document.createElement("span");
                username.className = "checkin-info";
                username.textContent = checkin.username;
                
                const time = document.createElement("span");
                time.className = "checkin-time";
                time.textContent = checkin.checkInTime;

                row.appendChild(username);
                row.appendChild(time);
                checkinsList.appendChild(row);
            });
        }
        
        // --- QR Scanner Functions ---
        // QR Scanner Success Handler
        function onScanSuccess(decodedText) {
            console.log("📌 Raw QR scanned value:", decodedText);

            hideAllMessages();
            showLoadingMessage("Processing attendance...");

            let cleanUsername = decodedText.trim();
            if (cleanUsername.startsWith("Member Username:")) {
                cleanUsername = cleanUsername.replace("Member Username:", "").trim();
            }

            const now = new Date();
            const formattedDate = now.toISOString().split("T")[0]; 
            const formattedTime = now.toTimeString().split(" ")[0];

            const payload = {
                username: cleanUsername,
                checkInDate: formattedDate,
                checkInTime: formattedTime
            };

            console.log("📤 Payload sending to backend:", payload);

            fetch("http://localhost:8080/attendance/checkInStatus", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(payload)
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(message => {
                console.log("✅ Response from backend:", message);
                hideLoadingMessage();
                showSuccessMessage(message);
                
                // Automatically refresh the list of check-ins after a successful scan
                fetchAndRenderCheckins();
                
                setTimeout(() => {
                    hideAllMessages();
                }, 5000);
            })
            .catch(error => {
                console.error("❌ Error while sending:", error);
                hideLoadingMessage();
                showErrorMessage(`Failed to record attendance: ${error.message}`);
                
                setTimeout(() => {
                    hideAllMessages();
                }, 8000);
            });
        }

        // QR Scanner Failure Handler (silent to avoid UI spam)
        function onScanFailure(error) {
            console.debug("QR scan attempt failed:", error);
        }

        // Initialize QR Scanner with enhanced configuration
        function initializeScanner() {
            try {
                const config = {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0,
                    disableFlip: false,
                    experimentalFeatures: {
                        useBarCodeDetectorIfSupported: true
                    }
                };
                
                const scanner = new Html5QrcodeScanner("reader", config, false);
                scanner.render(onScanSuccess, onScanFailure);
                
                console.log("✅ QR Scanner initialized successfully");
                
                setTimeout(() => {
                    customizeScannerUI();
                }, 1000);
                
            } catch (error) {
                console.error("❌ Failed to initialize QR scanner:", error);
                showErrorMessage("Failed to initialize camera. Please check permissions and try again.");
            }
        }

        // Customize Scanner UI
        function customizeScannerUI() {
            const scannerElements = document.querySelectorAll('#reader *');
            scannerElements.forEach(element => {
                if (element.tagName === 'BUTTON') {
                    element.classList.add('scanner-button');
                }
            });
        }

        // Handle page visibility changes (pause/resume scanner)
        document.addEventListener('visibilitychange', function() {
            if (document.hidden) {
                console.log("📱 Page hidden - scanner paused");
            } else {
                console.log("📱 Page visible - scanner resumed");
            }
        });

        // Initialize scanner and load check-ins when page loads
        document.addEventListener('DOMContentLoaded', function() {
            console.log("🚀 Initializing QR Attendance Scanner...");
            
            const scannerCard = document.querySelector('.scanner-card');
            scannerCard.style.opacity = '0';
            scannerCard.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                scannerCard.style.transition = 'all 0.6s ease';
                scannerCard.style.opacity = '1';
                scannerCard.style.transform = 'translateY(0)';
            }, 300);
            
            setTimeout(() => {
                initializeScanner();
                // Fetch check-ins when the page loads
                fetchAndRenderCheckins(); 
            }, 800);

            // Add event listener for the refresh button
            document.getElementById("refresh-button").addEventListener("click", fetchAndRenderCheckins);
        });

        // Handle errors gracefully
        window.addEventListener('error', function(event) {
            console.error('Global error caught:', event.error);
            showErrorMessage('An unexpected error occurred. Please refresh the page and try again.');
        });

        // Add keyboard shortcuts
        document.addEventListener('keydown', function(event) {
            if (event.key === 'r' || event.key === 'R') {
                if (!event.ctrlKey && !event.altKey) {
                    event.preventDefault();
                    location.reload();
                }
            }
            
            if (event.key === 'Escape') {
                hideAllMessages();
            }
        });
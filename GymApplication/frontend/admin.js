// Global variables
let membersData = [];
let memberToDelete = null;

// Function to handle fetching and loading members
async function loadMembers() {
    try {
        // Show loading state and hide the list
        const membersList = document.getElementById("membersList");
        membersList.innerHTML = `<div class="loading-state" id="loading">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Loading members data...</p>
        </div>`;
        document.getElementById("memberCount").textContent = "Loading...";

        const res = await fetch("http://localhost:8080/PaymentStatus/getSubscribers");
        if (!res.ok) throw new Error("Failed to fetch members");

        membersData = await res.json();
        
        // Check if the response is an empty array
        if (!membersData || membersData.length === 0) {
            membersList.innerHTML = `<div class="no-results">
                <i class="fas fa-search-minus"></i>
                <p>No members found.</p>
            </div>`;
        } else {
            // Display members and update stats
            displayMembers(membersData);
            updateStats();
        }
        
    } catch (err) {
        console.error(err);
        showMessage("Error loading members. Please check the backend service.", "error");
        document.getElementById("memberCount").textContent = "Error";
    }
}

// Display members in table/grid
function displayMembers(members) {
    const container = document.getElementById("membersList");
    container.innerHTML = ""; // Clear previous content

    // Header Row is already in the HTML, so we just populate the data rows.
    members.forEach(member => {
        const row = document.createElement("div");
        row.className = "member-row";
        
        // This is where we align with the backend data keys
        const paymentStatus = member.paymentStatus ? member.paymentStatus.toLowerCase() : 'unpaid';
        const planType = member.planType ? member.planType.toLowerCase() : 'N/A';
        
        row.innerHTML = `
            <div class="member-cell" data-label="Username:">${member.username || 'N/A'}</div>
            <div class="member-cell" data-label="Mobile:">${member.mobileNumber || 'N/A'}</div>
            <div class="member-cell" data-label="Plan Type:">
                <span class="subscription-badge subscription-${planType}">${planType}</span>
            </div>
            <div class="member-cell" data-label="Amount:">₹${Number(member.selectedPlanAmount) || 0}</div>
            <div class="member-cell" data-label="Status:">
                <span class="${paymentStatus === 'paid' ? 'status-paid' : 'status-unpaid'}">
                    ${paymentStatus}
                </span>
            </div>
            <div class="member-cell" data-label="Actions:">
                <button class="delete-btn" data-username="${member.username}">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        container.appendChild(row);
    });

    attachDeleteEvents();
}

// Search filter - aligned with HTML ID and backend data
function searchMembers() {
    const term = document.getElementById("searchBar").value.toLowerCase();
    const filtered = membersData.filter(m =>
        (m.username && m.username.toLowerCase().includes(term)) ||
        (m.mobileNumber && String(m.mobileNumber).includes(term)) ||
        (m.planType && m.planType.toLowerCase().includes(term))
    );
    displayMembers(filtered);
}

// Filter by subscription status - aligned with HTML ID
function filterMembers() {
    const filter = document.getElementById("filterDropdown").value.toLowerCase();
    let filtered = membersData;

    if (filter === "active") {
        filtered = membersData.filter(m => m.paymentStatus === "paid");
    } else if (filter === "inactive") {
        filtered = membersData.filter(m => m.paymentStatus !== "paid");
    }

    displayMembers(filtered);
}

// Refresh data button handler
function refreshMembers() {
    loadMembers();
}

// Update statistics dashboard - aligned with HTML IDs and backend data
function updateStats() {
    const totalMembers = membersData.length;
    
    // Count members by plan type from the backend data
    const monthlyCount = membersData.filter(m => m.planType && m.planType.toLowerCase() === "monthly").length;
    const quarterlyCount = membersData.filter(m => m.planType && m.planType.toLowerCase() === "3 months").length;
    const yearlyCount = membersData.filter(m => m.planType && m.planType.toLowerCase() === "yearly").length;
    
    // Calculate total revenue from the backend data
    const totalRevenue = membersData.reduce((sum, m) => sum + (Number(m.selectedPlanAmount) || 0), 0);

    // Update the HTML elements
    document.getElementById("memberCount").textContent = totalMembers;
    document.getElementById("monthlySubs").textContent = monthlyCount;
    document.getElementById("quarterlySubs").textContent = quarterlyCount;
    document.getElementById("yearlySubs").textContent = yearlyCount;
    document.getElementById("totalRevenue").textContent = `₹${totalRevenue}`;
}

// Attach delete button events
function attachDeleteEvents() {
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            // Get the username from the data attribute
            memberToDelete = btn.getAttribute("data-username");
            
            // Populate modal details with member info
            const memberInfo = membersData.find(m => m.username === memberToDelete);
            if (memberInfo) {
                document.getElementById("deleteUsername").textContent = memberInfo.username;
                document.getElementById("deleteMobile").textContent = memberInfo.mobileNumber || 'N/A';
                document.getElementById("deleteSubscription").textContent = memberInfo.planType || 'N/A';
            }

            document.getElementById("deleteModal").style.display = "block";
        });
    });
}

// Confirm deletion
async function confirmDelete() {
    if (!memberToDelete) return;

    try {
        const res = await fetch(`http://localhost:8080/PaymentStatus/deleteSubscriber/${memberToDelete}`, {
            method: "DELETE"
        });

        if (!res.ok) throw new Error("Failed to delete member");

        closeDeleteModal();
        showMessage(`Member ${memberToDelete} deleted successfully.`, "success");
        await loadMembers();
    } catch (err) {
        console.error(err);
        showMessage("Error deleting member.", "error");
    }
}

// Close modal
function closeDeleteModal() {
    document.getElementById("deleteModal").style.display = "none";
    memberToDelete = null;
}

// Toast message
function showMessage(msg, type) {
    const box = document.getElementById("messageBox");
    box.textContent = msg;
    box.className = `message ${type}`;
    box.style.display = "block";

    setTimeout(() => {
        box.style.display = "none";
    }, 3000);
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Aligned IDs
    document.getElementById("searchBar").addEventListener("input", searchMembers);
    document.getElementById("filterDropdown").addEventListener("change", filterMembers);
    document.getElementById("confirmDelete").addEventListener("click", confirmDelete);
    document.getElementById("cancelDelete").addEventListener("click", closeDeleteModal);
    document.getElementById("closeModalBtn").addEventListener("click", closeDeleteModal); // New listener for modal close button
});

function clearSession() {
    sessionStorage.clear();
    alert("All session data cleared!");
}
// Initial load
window.onload = loadMembers;

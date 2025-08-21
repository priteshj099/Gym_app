// admin.js

// This is the placeholder URL for your actual backend API.
// YOU MUST REPLACE THIS URL WITH YOUR REAL API ENDPOINT.
const API_URL = 'http://localhost:8080/backend/getRegisteredUsers';

// We'll declare membersData here, but it will be populated by the fetch call.
let membersData = [];

// --- DOM ELEMENT REFERENCES ---
const membersList = document.getElementById('membersList');
const searchBar = document.getElementById('searchBar');
const filterDropdown = document.getElementById('filterDropdown');
const memberCount = document.getElementById('memberCount');
const monthlySubs = document.getElementById('monthlySubs');
const quarterlySubs = document.getElementById('quarterlySubs');
const yearlySubs = document.getElementById('yearlySubs');
const totalRevenue = document.getElementById('totalRevenue');
const loadingState = document.getElementById('loading');
const deleteModal = document.getElementById('deleteModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelDeleteBtn = document.getElementById('cancelDelete');
const confirmDeleteBtn = document.getElementById('confirmDelete');
const messageBox = document.getElementById('messageBox');
const deleteUsername = document.getElementById('deleteUsername');
const deleteMobile = document.getElementById('deleteMobile');
const deleteSubscription = document.getElementById('deleteSubscription');

// --- HELPER FUNCTIONS ---

/**
 * Shows a temporary message box with the given text.
 * @param {string} text The message to display.
 */
function showMessage(text) {
    messageBox.textContent = text;
    messageBox.style.display = 'block';
    setTimeout(() => {
        messageBox.style.display = 'none';
    }, 3000); // Hide after 3 seconds
}

/**
 * Renders the members table with the given data.
 * @param {Array<Object>} members The array of member objects to display.
 */
function renderMembers(members) {
    membersList.innerHTML = ''; // Clear existing list
    if (members.length === 0) {
        membersList.innerHTML = '<div class="loading-state"><p>No members found matching your criteria.</p></div>';
        return;
    }
    
    members.forEach(member => {
        const row = document.createElement('div');
        row.className = 'member-row';
        row.dataset.username = member.username;
        
        const statusClass = `status-${member.status}`;
        
        row.innerHTML = `
            <div class="cell-content">${member.username}</div>
            <div class="cell-content">${member.mobileNumber}</div>
            <div class="cell-content">${member.birthDate}</div>
            <div class="cell-content">₹${member.amount}</div>
            <div class="cell-content">
                <span class="status-badge ${statusClass}">${member.status}</span>
            </div>
            <div class="cell-content action-buttons">
                <button class="action-btn edit-btn" title="Edit Member">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" title="Delete Member">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        membersList.appendChild(row);
    });
}

/**
 * Updates the statistics cards based on the current members data.
 */
function updateStats() {
    const totalMembers = membersData.length;
    const monthly = membersData.filter(m => m.planType === 'Monthly').length;
    const quarterly = membersData.filter(m => m.planType === '3 Months').length;
    const yearly = membersData.filter(m => m.planType === 'Yearly').length;
    const revenue = membersData.reduce((sum, m) => sum + m.amount, 0);

    memberCount.textContent = totalMembers;
    monthlySubs.textContent = monthly;
    quarterlySubs.textContent = quarterly;
    yearlySubs.textContent = yearly;
    totalRevenue.textContent = `₹${revenue}`;
}

/**
 * Filters and searches the members data based on user input.
 */
function filterAndSearchMembers() {
    const searchTerm = searchBar.value.toLowerCase();
    const filterStatus = filterDropdown.value;
    
    const filteredMembers = membersData.filter(member => {
        const matchesSearch = member.username.toLowerCase().includes(searchTerm) || 
                              member.mobileNumber.includes(searchTerm);
        const matchesFilter = filterStatus === 'all' || member.status === filterStatus;
        
        return matchesSearch && matchesFilter;
    });
    
    renderMembers(filteredMembers);
}

/**
 * Asynchronously fetches member data from the backend API.
 */
async function fetchMembers() {
    loadingState.style.display = 'flex'; // Show loading state
    
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        // Assuming the data is an array of member objects
        membersData = data;
        
        renderMembers(membersData);
        updateStats();
        
    } catch (error) {
        console.error('Failed to fetch members:', error);
        showMessage('Failed to load data. Please try again later.');
    } finally {
        loadingState.style.display = 'none'; // Hide loading state
    }
}

/**
 * Deletes a member by their ID from the backend.
 * @param {string} username The ID of the member to delete.
 */
async function deleteMember(username) {
    try {
        const response = await fetch(`http://localhost:8080/backend/deleteRegisteredUser/${username}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Remove the member from the local array after successful deletion from backend
        membersData = membersData.filter(m => m.username !== username);
        
        return true; // Return true on success
    } catch (error) {
        console.error('Failed to delete member:', error);
        showMessage('Failed to delete member.');
        return false; // Return false on failure
    }
}

// --- EVENT LISTENERS ---

// Initial data load on page load
window.addEventListener('load', () => {
    fetchMembers();
});

// Search and filter input
searchBar.addEventListener('input', filterAndSearchMembers);
filterDropdown.addEventListener('change', filterAndSearchMembers);

// Refresh button functionality
window.refreshMembers = async () => {
    await fetchMembers();
    showMessage('Data has been refreshed!');
};

// Handle delete button clicks using event delegation on the members container
membersList.addEventListener('click', (event) => {
    const deleteBtn = event.target.closest('.delete-btn');
    if (deleteBtn) {
        const memberRow = deleteBtn.closest('.member-row');
        const username = memberRow.dataset.username;
        
        // Find the member data
        const member = membersData.find(m => m.username=== username);
        
        if (member) {
            // Populate the modal with member details
            deleteModal.dataset.username = username;
            deleteUsername.textContent = member.username;
            deleteMobile.textContent = member.mobileNumber; // Corrected field name
            deleteSubscription.textContent = member.planType; // Corrected field name
            
            // Show the modal
            deleteModal.style.display = 'flex';
        }
    }
});

// Modal close functionality
closeModalBtn.addEventListener('click', () => {
    deleteModal.style.display = 'none';
});

cancelDeleteBtn.addEventListener('click', () => {
    deleteModal.style.display = 'none';
});

// Confirm delete button click
confirmDeleteBtn.addEventListener('click', async () => {
    const usernameToDelete = deleteModal.dataset.username
    
    const success = await deleteMember(usernameToDelete);
    
    if (success) {
        // Re-render the members list and update stats
        filterAndSearchMembers();
        updateStats();
        
        // Hide the modal and show a success message
        deleteModal.style.display = 'none';
        showMessage('Member deleted successfully!');
    }
});

// Close modal if user clicks outside of it
window.addEventListener('click', (event) => {
    if (event.target === deleteModal) {
        deleteModal.style.display = 'none';
    }
});

function clearSession() {
    sessionStorage.clear();
    alert("All session data cleared!");
}
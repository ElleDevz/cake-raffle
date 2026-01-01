// Array to store participants
let participants = [];

// Get DOM elements
const nameInput = document.getElementById('nameInput');
const addBtn = document.getElementById('addBtn');
const participantsList = document.getElementById('participantsList');
const countSpan = document.getElementById('count');
const drawBtn = document.getElementById('drawBtn');
const winnerSection = document.getElementById('winnerSection');

// Add participant function
function addParticipant() {
    const name = nameInput.value.trim();
    
    if (name === '') {
        alert('Please enter a name!');
        return;
    }
    
    if (participants.includes(name)) {
        alert('This name is already in the raffle!');
        return;
    }
    
    participants.push(name);
    nameInput.value = '';
    updateUI();
    nameInput.focus();
}

// Remove participant function
function removeParticipant(name) {
    participants = participants.filter(p => p !== name);
    updateUI();
}

// Update UI function
function updateUI() {
    // Update count
    countSpan.textContent = participants.length;
    
    // Update participants list
    if (participants.length === 0) {
        participantsList.innerHTML = '<li class="empty-message">No participants yet. Add some names!</li>';
        drawBtn.disabled = true;
    } else {
        participantsList.innerHTML = participants.map(name => `
            <li>
                <span>${name}</span>
                <button class="remove-btn" onclick="removeParticipant('${name}')">Remove</button>
            </li>
        `).join('');
        drawBtn.disabled = false;
    }
    
    // Hide winner section when list changes
    winnerSection.classList.remove('show');
}

// Draw winner function
function drawWinner() {
    if (participants.length === 0) return;
    
    // Random selection
    const randomIndex = Math.floor(Math.random() * participants.length);
    const winner = participants[randomIndex];
    
    // Display winner with animation
    winnerSection.innerHTML = `
        <h2>🎊 Congratulations! 🎊</h2>
        <p>${winner} wins the cake!</p>
    `;
    winnerSection.classList.add('show');
}

// Event listeners
addBtn.addEventListener('click', addParticipant);

nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addParticipant();
    }
});

drawBtn.addEventListener('click', drawWinner);

// Initialize UI
updateUI();

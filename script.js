// Game State
let gameState = {
    score: 0,
    level: 1,
    treasures: 0,
    currentNumbers: [6, 8],
    correctAnswers: 0,
    questionsAnswered: 0
};

// DOM Elements
const elements = {
    score: document.getElementById('score'),
    level: document.getElementById('level'),
    treasures: document.getElementById('treasures'),
    num1: document.getElementById('num1'),
    num2: document.getElementById('num2'),
    multiplesNum1: document.getElementById('multiples-num1'),
    multiplesNum2: document.getElementById('multiples-num2'),
    multiples1: document.getElementById('multiples1'),
    multiples2: document.getElementById('multiples2'),
    answerInput: document.getElementById('answer-input'),
    checkBtn: document.getElementById('check-answer'),
    feedback: document.getElementById('feedback'),
    treasureChest: document.getElementById('treasure-chest'),
    newQuestionBtn: document.getElementById('new-question'),
    hintBtn: document.getElementById('hint-btn'),
    resetBtn: document.getElementById('reset-game'),
    celebration: document.getElementById('celebration')
};

// Initialize Game
function initGame() {
    updateDisplay();
    generateNewQuestion();
    setupEventListeners();
}

// Setup Event Listeners
function setupEventListeners() {
    elements.checkBtn.addEventListener('click', checkAnswer);
    elements.answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
    elements.newQuestionBtn.addEventListener('click', generateNewQuestion);
    elements.hintBtn.addEventListener('click', showHint);
    elements.resetBtn.addEventListener('click', resetGame);
    elements.treasureChest.addEventListener('click', () => {
        if (elements.treasureChest.classList.contains('unlocked')) {
            showCelebration();
        }
    });
}

// Generate New Question
function generateNewQuestion() {
    // Generate numbers based on level
    const maxNumber = Math.min(20 + gameState.level * 5, 50);
    const num1 = Math.floor(Math.random() * maxNumber) + 2;
    const num2 = Math.floor(Math.random() * maxNumber) + 2;
    
    gameState.currentNumbers = [num1, num2];
    
    // Update display
    elements.num1.textContent = num1;
    elements.num2.textContent = num2;
    elements.multiplesNum1.textContent = num1;
    elements.multiplesNum2.textContent = num2;
    
    // Clear previous content
    elements.multiples1.innerHTML = '';
    elements.multiples2.innerHTML = '';
    elements.answerInput.value = '';
    elements.feedback.innerHTML = '';
    elements.treasureChest.classList.remove('unlocked');
    
    // Generate and display multiples
    generateMultiples(num1, num2);
    
    // Focus on input
    elements.answerInput.focus();
}

// Generate Multiples for Display
function generateMultiples(num1, num2) {
    const multiples1 = [];
    const multiples2 = [];
    const maxMultiples = Math.min(10, 15); // Limit for display
    
    // Generate multiples for first number
    for (let i = 1; i <= maxMultiples; i++) {
        multiples1.push(num1 * i);
    }
    
    // Generate multiples for second number
    for (let i = 1; i <= maxMultiples; i++) {
        multiples2.push(num2 * i);
    }
    
    // Display multiples with animation
    displayMultiples(multiples1, elements.multiples1);
    setTimeout(() => {
        displayMultiples(multiples2, elements.multiples2);
    }, 500);
}

// Display Multiples with Animation
function displayMultiples(multiples, container) {
    multiples.forEach((multiple, index) => {
        setTimeout(() => {
            const span = document.createElement('span');
            span.className = 'multiple-item';
            span.textContent = multiple;
            container.appendChild(span);
        }, index * 100);
    });
}

// Calculate LCM
function calculateLCM(a, b) {
    const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
    return Math.abs(a * b) / gcd(a, b);
}

// Check Answer
function checkAnswer() {
    const userAnswer = parseInt(elements.answerInput.value);
    const correctAnswer = calculateLCM(gameState.currentNumbers[0], gameState.currentNumbers[1]);
    
    if (isNaN(userAnswer)) {
        showFeedback('Please enter a valid number!', 'incorrect');
        return;
    }
    
    gameState.questionsAnswered++;
    
    if (userAnswer === correctAnswer) {
        gameState.score += 10 * gameState.level;
        gameState.correctAnswers++;
        gameState.treasures++;
        
        showFeedback(`🎉 Correct! The LCM of ${gameState.currentNumbers[0]} and ${gameState.currentNumbers[1]} is ${correctAnswer}!`, 'correct');
        unlockTreasure();
        
        // Check for level up
        if (gameState.correctAnswers >= 5) {
            levelUp();
        }
    } else {
        showFeedback(`❌ Not quite! The correct LCM is ${correctAnswer}. Try again!`, 'incorrect');
    }
    
    updateDisplay();
}

// Show Feedback
function showFeedback(message, type) {
    elements.feedback.innerHTML = message;
    elements.feedback.className = `feedback ${type}`;
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        elements.feedback.innerHTML = '';
        elements.feedback.className = 'feedback';
    }, 3000);
}

// Unlock Treasure
function unlockTreasure() {
    elements.treasureChest.classList.add('unlocked');
    elements.treasureChest.style.animation = 'pulse 0.5s ease-in-out';
    
    setTimeout(() => {
        elements.treasureChest.style.animation = '';
    }, 500);
}

// Show Hint
function showHint() {
    const num1 = gameState.currentNumbers[0];
    const num2 = gameState.currentNumbers[1];
    const lcm = calculateLCM(num1, num2);
    
    // Show first few multiples of both numbers
    const multiples1 = [num1, num1 * 2, num1 * 3, num1 * 4];
    const multiples2 = [num2, num2 * 2, num2 * 3, num2 * 4];
    
    let hint = `💡 Hint: Look for the smallest number that appears in both lists of multiples!<br><br>`;
    hint += `Multiples of ${num1}: ${multiples1.join(', ')}...<br>`;
    hint += `Multiples of ${num2}: ${multiples2.join(', ')}...<br><br>`;
    hint += `The LCM is the smallest number that appears in both lists!`;
    
    showFeedback(hint, 'correct');
}

// Level Up
function levelUp() {
    gameState.level++;
    gameState.correctAnswers = 0;
    
    showFeedback(`🚀 Level Up! You're now on level ${gameState.level}!`, 'correct');
    
    // Show celebration
    setTimeout(() => {
        showCelebration();
    }, 1000);
}

// Show Celebration
function showCelebration() {
    elements.celebration.classList.add('show');
    createConfetti();
    
    setTimeout(() => {
        elements.celebration.classList.remove('show');
    }, 3000);
}

// Create Confetti Animation
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti');
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Add CSS for confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Update Display
function updateDisplay() {
    elements.score.textContent = gameState.score;
    elements.level.textContent = gameState.level;
    elements.treasures.textContent = gameState.treasures;
}

// Reset Game
function resetGame() {
    gameState = {
        score: 0,
        level: 1,
        treasures: 0,
        currentNumbers: [6, 8],
        correctAnswers: 0,
        questionsAnswered: 0
    };
    
    updateDisplay();
    generateNewQuestion();
    elements.feedback.innerHTML = '';
    elements.treasureChest.classList.remove('unlocked');
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', initGame);

// Add some fun sound effects (using Web Audio API)
function playSound(frequency, duration) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

// Add sound effects to game events
const originalCheckAnswer = checkAnswer;
checkAnswer = function() {
    const userAnswer = parseInt(elements.answerInput.value);
    const correctAnswer = calculateLCM(gameState.currentNumbers[0], gameState.currentNumbers[1]);
    
    if (userAnswer === correctAnswer) {
        playSound(523.25, 0.2); // C5 note for correct answer
    } else {
        playSound(220, 0.3); // A3 note for incorrect answer
    }
    
    originalCheckAnswer();
};

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'n' || e.key === 'N') {
        generateNewQuestion();
    } else if (e.key === 'h' || e.key === 'H') {
        showHint();
    } else if (e.key === 'r' || e.key === 'R') {
        resetGame();
    }
});

// Add tooltips for keyboard shortcuts
const tooltip = document.createElement('div');
tooltip.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 10px;
    border-radius: 5px;
    font-size: 0.9rem;
    z-index: 1000;
`;
tooltip.innerHTML = `
    <strong>Keyboard Shortcuts:</strong><br>
    N - New Question<br>
    H - Hint<br>
    R - Reset Game
`;
document.body.appendChild(tooltip);

// Hide tooltip after 5 seconds
setTimeout(() => {
    tooltip.style.opacity = '0';
    tooltip.style.transition = 'opacity 0.5s';
    setTimeout(() => tooltip.remove(), 500);
}, 5000);

// Game state variables
let gameStarted = false;
let timer = 0;
let timerInterval;
let moves = 0;
let flippedCards = [];
let matchedPairs = 0;
let isProcessing = false;

// Fruit emojis for the cards
const fruits = ['🍎', '🍌', '🍊', '🍇', '🍓', '🥝', '🍑', '🍒'];

// Initialize the game
function initGame() {
    const gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = '';

    // Create pairs of fruits
    const cardValues = [...fruits, ...fruits];

    // Shuffle the cards
    shuffleArray(cardValues);

    // Create card elements
    cardValues.forEach((fruit, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.value = fruit;
        card.dataset.index = index;

        card.innerHTML = `
                    <div class="card-face card-back"></div>
                    <div class="card-face card-front">${fruit}</div>
                `;

        card.addEventListener('click', () => flipCard(card));
        gameBoard.appendChild(card);
    });
}

// Shuffle array function
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Start/restart the game
function startGame() {
    gameStarted = true;
    timer = 0;
    moves = 0;
    matchedPairs = 0;
    flippedCards = [];
    isProcessing = false;

    // Reset display
    document.getElementById('moves').textContent = '0';
    document.getElementById('time').textContent = '0';
    document.getElementById('victoryMessage').classList.remove('show');

    // Clear existing timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    // Start timer
    timerInterval = setInterval(() => {
        timer++;
        document.getElementById('time').textContent = timer;
    }, 1000);

    // Initialize game board
    initGame();
}

// Flip a card
function flipCard(card) {
    if (!gameStarted || isProcessing || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        isProcessing = true;
        moves++;
        document.getElementById('moves').textContent = moves;

        setTimeout(() => {
            checkMatch();
        }, 600);
    }
}

// Check if two flipped cards match
function checkMatch() {
    const [card1, card2] = flippedCards;
    const value1 = card1.dataset.value;
    const value2 = card2.dataset.value;

    if (value1 === value2) {
        // Match found
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;

        if (matchedPairs === 8) {
            // Game won
            setTimeout(() => {
                endGame();
            }, 500);
        }
    } else {
        // No match - flip back
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
        }, 1000);
    }

    flippedCards = [];
    isProcessing = false;
}

// End the game
function endGame() {
    clearInterval(timerInterval);
    gameStarted = false;

    const finalStatsText = `You won in ${moves} moves and ${timer} seconds!`;
    document.getElementById('finalStats').textContent = finalStatsText;
    document.getElementById('victoryMessage').classList.add('show');

    // Hide victory message after 4 seconds
    setTimeout(() => {
        document.getElementById('victoryMessage').classList.remove('show');
    }, 4000);
}

// Initialize game on page load
window.addEventListener('load', () => {
    initGame();
});
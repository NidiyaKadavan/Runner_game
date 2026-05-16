const totalLevels = 50;
const questions = [
    { question: 'If 3 workers can complete a job in 12 days, how many days will 4 workers take to complete the same job working at the same rate?', options: ['9 days', '10 days', '12 days', '15 days'], answer: 0 },
    { question: 'What is the next number in the sequence: 2, 6, 12, 20, 30, ?', options: ['36', '40', '42', '56'], answer: 2 },
    { question: 'A train travels 180 km in 2 hours and 30 minutes. What is its average speed?', options: ['60 km/h', '72 km/h', '75 km/h', '80 km/h'], answer: 2 },
    { question: 'If 5x - 7 = 18, what is the value of x?', options: ['3', '4', '5', '6'], answer: 3 },
    { question: 'The ratio of boys to girls in a class is 3:4. If there are 21 boys, how many girls are there?', options: ['24', '25', '28', '30'], answer: 2 },
    { question: 'What is 15% of 240?', options: ['24', '30', '36', '40'], answer: 2 },
    { question: 'A rectangle has length 12 cm and width 7 cm. What is its area?', options: ['72 cm²', '84 cm²', '90 cm²', '96 cm²'], answer: 1 },
    { question: 'If a = 4 and b = -3, what is 2a² + 3b?', options: ['19', '7', '11', '9'], answer: 3 },
    { question: 'In a bag of 20 marbles, 8 are red. What fraction are red?', options: ['2/5', '3/5', '8/20', '4/5'], answer: 0 },
    { question: 'A product costs $240 after a 20% discount. What was the original price?', options: ['$280', '$300', '$320', '$340'], answer: 2 },
    { question: 'Which number is both a multiple of 4 and 6?', options: ['12', '14', '16', '18'], answer: 0 },
    { question: 'If 5 pencils cost $3.75, what is the cost of 12 pencils?', options: ['$8.50', '$9.00', '$9.25', '$9.75'], answer: 3 },
    { question: 'What is the value of 7! (7 factorial)?', options: ['5040', '720', '840', '1260'], answer: 0 },
    { question: 'A car travels 150 km at 50 km/h, then 150 km at 75 km/h. What is the average speed for the full trip?', options: ['60 km/h', '62.5 km/h', '62 km/h', '63 km/h'], answer: 0 },
    { question: 'If x + 5 = 12 and y - 3 = 6, what is x + y?', options: ['10', '11', '13', '14'], answer: 3 },
    { question: 'The product of two consecutive integers is 56. What are the integers?', options: ['7 and 8', '6 and 7', '8 and 9', '5 and 6'], answer: 0 },
    { question: 'A book is marked $480 and sold for $432. What is the discount percent?', options: ['8%', '10%', '12%', '15%'], answer: 2 },
    { question: 'If 48 is 80% of a number, what is the number?', options: ['54', '60', '64', '72'], answer: 1 },
    { question: 'What is the square root of 169?', options: ['11', '12', '13', '14'], answer: 2 },
    { question: 'If a circle has radius 7 cm, what is its area? (Use π = 22/7)', options: ['154 cm²', '88 cm²', '49 cm²', '96 cm²'], answer: 0 },
    { question: 'If 4X = 28, what is X?', options: ['5', '6', '7', '8'], answer: 2 },
    { question: 'A number becomes 45 when increased by 20%. What was the original number?', options: ['35', '36', '37.5', '38'], answer: 2 },
    { question: 'How many degrees are in the interior angles of a triangle?', options: ['90', '180', '270', '360'], answer: 1 },
    { question: 'If one angle of a rectangle is 90°, what is the sum of all angles?', options: ['180°', '270°', '360°', '450°'], answer: 2 },
    { question: 'The average of five numbers is 18. What is their total?', options: ['72', '80', '85', '90'], answer: 3 },
    { question: 'A cylinder has radius 3 cm and height 10 cm. What is its volume? (Use π=3.14)', options: ['282.6 cm³', '188.4 cm³', '94.2 cm³', '314 cm³'], answer: 0 },
    { question: 'If x² = 49, x can be?', options: ['7 only', '-7 only', '7 or -7', '0'], answer: 2 },
    { question: 'Which is the largest prime number under 20?', options: ['17', '18', '19', '20'], answer: 2 },
    { question: 'What is 2/5 of 50?', options: ['10', '15', '20', '25'], answer: 2 },
    { question: 'A 12% GST is applied to ₹500. What is the final price?', options: ['₹560', '₹560.00', '₹560.50', '₹5600'], answer: 1 },
    { question: 'If a = 3, b = 4, c = 5 in a right triangle, what is the hypotenuse?', options: ['3', '4', '5', '6'], answer: 2 },
    { question: 'The perimeter of a square is 36 cm. What is the area?', options: ['81 cm²', '64 cm²', '72 cm²', '36 cm²'], answer: 0 },
    { question: 'What is the sum of the first 10 natural numbers?', options: ['45', '50', '55', '60'], answer: 2 },
    { question: 'If 2x + 3 = 11, then x = ?', options: ['2', '3', '4', '5'], answer: 2 },
    { question: 'Which fraction is equivalent to 0.75?', options: ['3/4', '4/5', '2/3', '5/8'], answer: 0 },
    { question: 'If 9 apples cost $18, what is the price of 1 apple?', options: ['$1.50', '$2', '$2.50', '$3'], answer: 0 },
    { question: 'What is 14 × 6?', options: ['72', '76', '84', '90'], answer: 2 },
    { question: 'A train leaves at 3:20 PM and arrives at 6:05 PM. How long was the journey?', options: ['2h 35m', '2h 45m', '3h 15m', '3h 25m'], answer: 1 },
    { question: 'If a book is sold for $54 after 10% loss, what was the cost price?', options: ['$54', '$59.40', '$60', '$66'], answer: 1 },
    { question: 'What comes next in the pattern: 5, 10, 20, 40, ?', options: ['45', '50', '60', '80'], answer: 3 },
    { question: 'If x + y = 12 and x - y = 4, what is x?', options: ['4', '6', '8', '10'], answer: 2 },
    { question: 'How many centimeters are there in 3 meters?', options: ['30', '300', '3000', '0.3'], answer: 1 },
    { question: 'A number is increased by 25% to become 125. What was the original number?', options: ['80', '90', '100', '105'], answer: 0 },
    { question: 'If a coin is flipped once, what is the probability of heads?', options: ['1/3', '1/2', '2/3', '1'], answer: 1 },
    { question: 'If 3x = 27, x equals?', options: ['7', '8', '9', '10'], answer: 2 },
    { question: 'The difference between 100 and 67 is?', options: ['23', '33', '43', '53'], answer: 0 },
    { question: 'What is 25% of 240?', options: ['40', '50', '60', '70'], answer: 2 },
    { question: 'A rectangle has area 48 and width 6. What is its length?', options: ['6', '7', '8', '9'], answer: 2 },
    { question: 'If a train travels 120 km in 2 hours, how far will it travel in 5 hours at same speed?', options: ['200 km', '250 km', '300 km', '320 km'], answer: 2 },
    { question: 'Convert 0.2 to a fraction.', options: ['1/2', '1/4', '1/5', '2/5'], answer: 2 },
    { question: 'Which number is a prime?', options: ['21', '25', '29', '35'], answer: 2 },
    { question: 'What is the digit in the tens place of 582?', options: ['2', '5', '8', '80'], answer: 0 },
    { question: 'If one angle of an isosceles triangle is 50°, what are the other two angles?', options: ['50° and 80°', '65° and 65°', '50° and 50°', '70° and 60°'], answer: 1 },
    { question: 'A 200 m track is run 8 times. What is the total distance?', options: ['1.6 km', '1.8 km', '2 km', '2.2 km'], answer: 0 },
    { question: 'If 3/4 of a number is 18, what is the number?', options: ['20', '21', '24', '27'], answer: 2 },
    { question: 'How many sides does a pentagon have?', options: ['4', '5', '6', '7'], answer: 1 },
    { question: 'What is 11 × 11?', options: ['101', '111', '121', '131'], answer: 2 },
    { question: 'If the price of an item is decreased by 10%, the new price is 90. What was the original price?', options: ['100', '105', '110', '120'], answer: 0 },
    { question: 'What is 9 + 8 × 2?', options: ['34', '25', '26', '35'], answer: 1 },
    { question: 'If 7x = 56, x equals?', options: ['6', '7', '8', '9'], answer: 2 },
    { question: 'What is the value of 100 ÷ 4?', options: ['25', '20', '24', '30'], answer: 0 },
    { question: 'How many minutes are there in 3 hours?', options: ['180', '200', '220', '240'], answer: 0 }
];

const welcomePanel = document.getElementById('welcomePanel');
const gamePanel = document.getElementById('gamePanel');
const resultPanel = document.getElementById('resultPanel');
const playerLabel = document.getElementById('playerLabel');
const levelLabel = document.getElementById('levelLabel');
const scoreLabel = document.getElementById('scoreLabel');
const progressBar = document.getElementById('progressBar');
const questionText = document.getElementById('questionText');
const optionsGrid = document.getElementById('optionsGrid');
const submitBtn = document.getElementById('submitBtn');
const nextBtn = document.getElementById('nextBtn');
const questionLevel = document.getElementById('questionLevel');
const totalLevelsEl = document.getElementById('totalLevels');
const finalScore = document.getElementById('finalScore');
const correctCountEl = document.getElementById('correctCount');
const accuracyPercent = document.getElementById('accuracyPercent');
const finalTitle = document.getElementById('finalTitle');
const finalSummary = document.getElementById('finalSummary');

let currentPlayer = 'Guest';
let currentLevel = 1;
let score = 0;
let correctCount = 0;
let selectedOption = null;
let currentQuestion = null;
let availableQuestions = [];
let canSubmit = true;
let audioContext = null;

function ensureAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
}

function playTone(freq, duration = 0.12, type = 'sine', volume = 0.2, startDelay = 0) {
    const ctx = ensureAudioContext();
    const startTime = ctx.currentTime + startDelay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
}

function playClick() {
    playTone(520, 0.08, 'triangle', 0.12);
}

function playCorrect() {
    playTone(620, 0.16, 'triangle', 0.24);
    playTone(820, 0.12, 'sine', 0.16, 0.12);
}

function playWrong() {
    playTone(240, 0.16, 'sawtooth', 0.22);
    playTone(180, 0.18, 'sine', 0.16, 0.16);
}

function playStart() {
    playTone(380, 0.12, 'triangle', 0.14);
    playTone(560, 0.1, 'sine', 0.12, 0.12);
}

function playFinish() {
    playTone(840, 0.18, 'sine', 0.24);
    playTone(760, 0.12, 'sine', 0.18, 0.18);
}

function shuffle(array) {
    return array
        .map((item) => ({ item, sort: Math.random() }))
        .sort((a, b) => a.sort - b.sort)
        .map(({ item }) => item);
}

function initializeGame() {
    availableQuestions = shuffle([...questions]).slice(0, totalLevels);
    currentLevel = 1;
    score = 0;
    correctCount = 0;
    selectedOption = null;
    submitBtn.disabled = true;
    nextBtn.classList.add('hidden');
    updateSummary();
    showQuestion();
}

function updateSummary() {
    playerLabel.textContent = currentPlayer;
    levelLabel.textContent = `${currentLevel} / ${totalLevels}`;
    scoreLabel.textContent = score;
    questionLevel.textContent = currentLevel;
    totalLevelsEl.textContent = totalLevels;
    progressBar.style.width = `${((currentLevel - 1) / totalLevels) * 100}%`;
}

function showQuestion() {
    currentQuestion = availableQuestions[currentLevel - 1];
    if (!currentQuestion) {
        endGame();
        return;
    }

    questionText.textContent = currentQuestion.question;
    optionsGrid.innerHTML = '';
    selectedOption = null;
    submitBtn.disabled = true;
    nextBtn.classList.add('hidden');

    currentQuestion.options.forEach((option, index) => {
        const optionButton = document.createElement('div');
        optionButton.className = 'option-card';
        optionButton.textContent = option;
        optionButton.dataset.index = index;
        optionButton.addEventListener('click', () => selectOption(optionButton, index));
        optionsGrid.appendChild(optionButton);
    });
}

function selectOption(element, index) {
    if (!canSubmit) {
        return;
    }
    document.querySelectorAll('.option-card').forEach((card) => card.classList.remove('selected'));
    element.classList.add('selected');
    selectedOption = index;
    submitBtn.disabled = false;
    playClick();
}

function submitAnswer() {
    if (selectedOption === null || !currentQuestion) {
        return;
    }
    canSubmit = false;
    const actualAnswer = currentQuestion.answer;
    const optionCards = document.querySelectorAll('.option-card');
    optionCards.forEach((card) => {
        const index = Number(card.dataset.index);
        card.classList.remove('selected');
        if (index === actualAnswer) {
            card.classList.add('correct');
        } else if (index === selectedOption) {
            card.classList.add('wrong');
        }
        card.style.cursor = 'default';
    });

    if (selectedOption === actualAnswer) {
        score += 10;
        correctCount += 1;
        playCorrect();
    } else {
        playWrong();
    }

    submitBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    if (currentLevel === totalLevels) {
        nextBtn.textContent = 'Finish';
    } else {
        nextBtn.textContent = 'Next Level';
    }
    updateSummary();
}

function goNext() {
    currentLevel += 1;
    if (currentLevel > totalLevels) {
        endGame();
        return;
    }
    canSubmit = true;
    submitBtn.classList.remove('hidden');
    nextBtn.classList.add('hidden');
    updateSummary();
    showQuestion();
    playClick();
}

function endGame() {
    playFinish();
    gamePanel.classList.add('hidden');
    resultPanel.classList.remove('hidden');
    finalScore.textContent = score;
    correctCountEl.textContent = `${correctCount}/${totalLevels}`;
    const accuracy = totalLevels === 0 ? 0 : Math.round((correctCount / totalLevels) * 100);
    accuracyPercent.textContent = `${accuracy}%`;
    finalTitle.textContent = score >= totalLevels * 6 ? 'Excellent performance!' : 'Great effort!';
    finalSummary.textContent = `You completed ${totalLevels} levels with ${correctCount} correct answers.`;
}

function restartGame() {
    resultPanel.classList.add('hidden');
    gamePanel.classList.remove('hidden');
    initializeGame();
}

function returnHome() {
    window.location.href = 'index.html';
}

function startGuest() {
    const guestNameInput = document.getElementById('guestName');
    const name = guestNameInput.value.trim() || 'Guest';
    currentPlayer = name;
    welcomePanel.classList.add('hidden');
    gamePanel.classList.remove('hidden');
    playStart();
    initializeGame();
}

function startGoogle() {
    const email = window.prompt('Enter your Google email to sign in:', 'user@example.com');
    if (!email) {
        return;
    }
    const userName = email.split('@')[0];
    currentPlayer = `Google • ${userName}`;
    welcomePanel.classList.add('hidden');
    gamePanel.classList.remove('hidden');
    playStart();
    initializeGame();
}

window.addEventListener('DOMContentLoaded', () => {
    totalLevelsEl.textContent = totalLevels;
});

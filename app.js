// Chinese Placement Test Application
// LocalStorage key
const STORAGE_KEY = 'chineseTestProgress';

// State
let currentDay = null;
let dayStatuses = {};
let currentQuestions = [];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    updateAllStatuses();
    updateProgressSummary();
    attachEventListeners();
});

// Load progress from LocalStorage
function loadProgress() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        dayStatuses = JSON.parse(saved);
    } else {
        // Initialize all days as 'not-started'
        for (let i = 1; i <= 10; i++) {
            dayStatuses[`day${i}`] = 'not-started';
        }
        saveProgress();
    }
}

// Save progress to LocalStorage
function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dayStatuses));
}

// Update status icons for all days
function updateAllStatuses() {
    for (let i = 1; i <= 10; i++) {
        const status = dayStatuses[`day${i}`];
        const statusIcon = document.getElementById(`status-${i}`);

        if (status === 'not-started') {
            statusIcon.textContent = '⚪';
        } else if (status === 'in-progress') {
            statusIcon.textContent = '🟡';
        } else if (status === 'complete') {
            statusIcon.textContent = '✅';
        }
    }
}

// Update progress summary
function updateProgressSummary() {
    const completed = Object.values(dayStatuses).filter(s => s === 'complete').length;
    document.getElementById('progress-text').textContent = `${completed}/10`;
}

// Attach event listeners
function attachEventListeners() {
    // Day buttons
    const dayButtons = document.querySelectorAll('.day-btn');
    dayButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const day = btn.getAttribute('data-day');
            loadDay(day);
        });
    });

    // Mark complete button
    document.getElementById('mark-complete-btn').addEventListener('click', markDayComplete);

    // Reset day button
    document.getElementById('reset-day-btn').addEventListener('click', resetCurrentDay);

    // Reset all button
    document.getElementById('reset-all-btn').addEventListener('click', resetAllProgress);
}

// Load a specific day's test
async function loadDay(day) {
    currentDay = day;

    // Update UI to show test screen
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('test-screen').style.display = 'block';

    // Update active button
    document.querySelectorAll('.day-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-day="${day}"]`).classList.add('active');

    // Update status to in-progress if not already complete
    if (dayStatuses[`day${day}`] === 'not-started') {
        dayStatuses[`day${day}`] = 'in-progress';
        saveProgress();
        updateAllStatuses();
        updateProgressSummary();
    }

    // Load questions from JSON
    try {
        const response = await fetch(`data/day${day}.json`);
        const data = await response.json();
        currentQuestions = data.questions;

        // Update title
        document.getElementById('test-title').textContent = data.title;

        // Render questions
        renderQuestions(data.questions);
    } catch (error) {
        console.error('Error loading questions:', error);
        document.getElementById('questions-container').innerHTML = `
            <p style="color: red;">Error loading questions for Day ${day}. Please check the console.</p>
        `;
    }
}

// Render questions to the page
function renderQuestions(questions) {
    const container = document.getElementById('questions-container');
    container.innerHTML = '';

    questions.forEach((q, index) => {
        const questionBlock = document.createElement('div');
        questionBlock.className = 'question-block';

        let questionHTML = `
            <div class="question-number">Question ${index + 1}</div>
        `;

        // Add passage if it's a reading question
        if (q.type === 'reading' && q.passage) {
            questionHTML += `<div class="question-passage">${q.passage}</div>`;
        }

        questionHTML += `<div class="question-text">${q.question}</div>`;

        // Render based on question type
        if (q.type === 'multiple-choice' || q.type === 'reading') {
            questionHTML += '<div class="options">';
            q.options.forEach((option, optIndex) => {
                questionHTML += `
                    <button class="option-btn" data-question="${index}" data-option="${optIndex}">
                        ${String.fromCharCode(65 + optIndex)}. ${option}
                    </button>
                `;
            });
            questionHTML += '</div>';
        } else if (q.type === 'writing') {
            questionHTML += `
                <input type="text" class="writing-input" data-question="${index}" placeholder="Type your answer here...">
            `;
        }

        questionBlock.innerHTML = questionHTML;
        container.appendChild(questionBlock);
    });

    // Attach option button listeners
    const optionButtons = container.querySelectorAll('.option-btn');
    optionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const questionIndex = e.target.getAttribute('data-question');
            // Remove selected class from other options in the same question
            const sameQuestionButtons = container.querySelectorAll(`[data-question="${questionIndex}"]`);
            sameQuestionButtons.forEach(b => b.classList.remove('selected'));
            // Add selected to clicked button
            e.target.classList.add('selected');
        });
    });
}

// Mark day as complete
function markDayComplete() {
    if (currentDay) {
        dayStatuses[`day${currentDay}`] = 'complete';
        saveProgress();
        updateAllStatuses();
        updateProgressSummary();

        alert(`Day ${currentDay} marked as complete! ✅`);

        // Optionally auto-advance to next day
        const nextDay = parseInt(currentDay) + 1;
        if (nextDay <= 10) {
            setTimeout(() => {
                if (confirm(`Would you like to start Day ${nextDay}?`)) {
                    loadDay(nextDay);
                }
            }, 500);
        } else {
            alert('Congratulations! You have completed all 10 days! 🎉');
        }
    }
}

// Reset current day
function resetCurrentDay() {
    if (currentDay) {
        if (confirm(`Are you sure you want to reset Day ${currentDay}? This will mark it as "Not Started".`)) {
            dayStatuses[`day${currentDay}`] = 'not-started';
            saveProgress();
            updateAllStatuses();
            updateProgressSummary();

            alert(`Day ${currentDay} has been reset!`);

            // Reload the current day
            loadDay(currentDay);
        }
    }
}

// Reset all progress
function resetAllProgress() {
    if (confirm('Are you sure you want to reset ALL progress? This will reset all 10 days to "Not Started".')) {
        if (confirm('This action cannot be undone. Are you absolutely sure?')) {
            // Reset all days
            for (let i = 1; i <= 10; i++) {
                dayStatuses[`day${i}`] = 'not-started';
            }
            saveProgress();
            updateAllStatuses();
            updateProgressSummary();

            // Return to welcome screen
            document.getElementById('welcome-screen').style.display = 'block';
            document.getElementById('test-screen').style.display = 'none';
            document.querySelectorAll('.day-btn').forEach(btn => btn.classList.remove('active'));
            currentDay = null;

            alert('All progress has been reset!');
        }
    }
}

// Optional: Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Return to welcome screen
        document.getElementById('welcome-screen').style.display = 'block';
        document.getElementById('test-screen').style.display = 'none';
        document.querySelectorAll('.day-btn').forEach(btn => btn.classList.remove('active'));
        currentDay = null;
    }
});

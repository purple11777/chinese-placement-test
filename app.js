// Chinese Placement Test Application
// LocalStorage key
const STORAGE_KEY = 'chineseTestProgress';

// State
let currentDay = null;
let dayStatuses = {};
let dayData = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    console.log('App starting initialization...');

    // Enable copy/paste/cut globally
    document.body.addEventListener('copy', (e) => {
        console.log('Copy event fired - text can be copied');
    });
    document.body.addEventListener('paste', (e) => {
        console.log('Paste event fired - text can be pasted');
    });
    document.body.addEventListener('cut', (e) => {
        console.log('Cut event fired - text can be cut');
    });

    loadProgress();
    console.log('Loaded progress:', dayStatuses);

    // Initialize all status icons to grey explicitly
    for (let i = 1; i <= 10; i++) {
        const statusIcon = document.getElementById(`status-${i}`);
        if (statusIcon) {
            statusIcon.className = 'status-icon status-grey';
            console.log(`Initialized Day ${i} icon to grey`);
        }
    }

    updateAllStatuses();
    updateProgressSummary();
    attachEventListeners();

    // Ensure all day buttons are visible on load with strong enforcement
    for (let i = 1; i <= 10; i++) {
        const dayBtn = document.getElementById(`day-${i}`);
        if (dayBtn) {
            dayBtn.style.cssText = 'display: flex !important; visibility: visible !important; opacity: 1 !important;';
            dayBtn.removeAttribute('hidden');
        }
    }

    console.log('App initialized, all days should be visible with grey circles');
    console.log('Copy/paste is enabled - try selecting and copying text');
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
    console.log('updateAllStatuses called, current statuses:', dayStatuses);
    for (let i = 1; i <= 10; i++) {
        const status = dayStatuses[`day${i}`];
        const statusIcon = document.getElementById(`status-${i}`);
        const dayBtn = document.getElementById(`day-${i}`);

        // Ensure button is always visible - use setAttribute for stronger enforcement
        if (dayBtn) {
            dayBtn.style.cssText = 'display: flex !important; visibility: visible !important; opacity: 1 !important;';
            dayBtn.removeAttribute('hidden');
        }

        if (statusIcon) {
            // Remove all status classes
            statusIcon.className = 'status-icon';

            if (status === 'not-started') {
                statusIcon.className = 'status-icon status-grey';
            } else if (status === 'in-progress') {
                statusIcon.className = 'status-icon status-yellow';
            } else if (status === 'complete') {
                statusIcon.className = 'status-icon status-green';
            }
            console.log(`Day ${i}: status=${status}, class=${statusIcon.className}`);
        }
    }
}

// Enforce visibility periodically to prevent any CSS or JS from hiding elements
function enforceVisibility() {
    for (let i = 1; i <= 10; i++) {
        const dayBtn = document.getElementById(`day-${i}`);
        if (dayBtn) {
            // Use cssText for stronger enforcement
            dayBtn.style.cssText = 'display: flex !important; visibility: visible !important; opacity: 1 !important;';
            dayBtn.removeAttribute('hidden');
        }
    }
}

// Run visibility check every 500ms (0.5 seconds) for more responsive enforcement
setInterval(enforceVisibility, 500);

// Update progress summary
function updateProgressSummary() {
    const completed = Object.values(dayStatuses).filter(s => s === 'complete').length;
    document.getElementById('progress-text').textContent = `${completed}/10`;
}

// Attach event listeners
function attachEventListeners() {
    // Day buttons
    for (let i = 1; i <= 10; i++) {
        document.getElementById(`day-${i}`).addEventListener('click', () => loadDay(i));
    }

    // Reset buttons
    document.getElementById('reset-day-btn').addEventListener('click', resetCurrentDay);
    document.getElementById('reset-all-btn').addEventListener('click', resetAllProgress);
    document.getElementById('mark-complete-btn').addEventListener('click', markDayComplete);
}

// Load a day's test
async function loadDay(dayNum) {
    currentDay = dayNum;

    // Update UI
    document.querySelectorAll('.day-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`day-${dayNum}`).classList.add('active');

    // Set status to in-progress if not already complete
    if (dayStatuses[`day${dayNum}`] === 'not-started') {
        dayStatuses[`day${dayNum}`] = 'in-progress';
        saveProgress();
        updateAllStatuses();
        updateProgressSummary();
    }

    // Fetch day data
    try {
        const response = await fetch(`data/day${dayNum}.json`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        dayData = await response.json();

        // Render the test
        renderTest(dayData);

        // Show test screen
        document.getElementById('welcome-screen').style.display = 'none';
        document.getElementById('test-screen').style.display = 'block';
    } catch (error) {
        console.error('Error loading day:', error);
        alert(`Error loading questions for Day ${dayNum}. Please check the console.`);
    }
}

// Render the test sections
function renderTest(data) {
    const container = document.getElementById('test-content');
    container.innerHTML = '';

    // Add title
    const titleEl = document.createElement('h2');
    titleEl.textContent = data.title;
    titleEl.style.marginBottom = '2rem';
    titleEl.style.textAlign = 'center';
    container.appendChild(titleEl);

    // Render each section
    data.sections.forEach(section => {
        const sectionEl = document.createElement('div');
        sectionEl.className = 'test-section';
        sectionEl.style.marginBottom = '3rem';

        // Section title
        const sectionTitle = document.createElement('h3');
        sectionTitle.textContent = section.title;
        sectionTitle.style.marginBottom = '1.5rem';
        sectionTitle.style.borderBottom = '2px solid #007bff';
        sectionTitle.style.paddingBottom = '0.5rem';
        sectionEl.appendChild(sectionTitle);

        // Render based on section type
        if (section.type === 'reading') {
            sectionEl.appendChild(renderReadingSection(section));
        } else if (section.type === 'grammar') {
            sectionEl.appendChild(renderGrammarSection(section));
        } else if (section.type === 'writing') {
            sectionEl.appendChild(renderWritingSection(section));
        } else if (section.type === 'speaking') {
            sectionEl.appendChild(renderSpeakingSection(section));
        }

        container.appendChild(sectionEl);
    });
}

// Render reading comprehension section
function renderReadingSection(section) {
    const div = document.createElement('div');

    // Passage
    const passageDiv = document.createElement('div');
    passageDiv.className = 'passage';
    passageDiv.style.backgroundColor = '#f8f9fa';
    passageDiv.style.padding = '1.5rem';
    passageDiv.style.borderRadius = '8px';
    passageDiv.style.marginBottom = '1.5rem';
    passageDiv.style.lineHeight = '1.8';
    passageDiv.style.whiteSpace = 'pre-line';

    const passageTitle = document.createElement('strong');
    passageTitle.textContent = '【文章】';
    passageTitle.style.display = 'block';
    passageTitle.style.marginBottom = '1rem';
    passageDiv.appendChild(passageTitle);

    const passageText = document.createElement('p');
    passageText.textContent = section.passage;
    passageText.style.margin = '0';
    passageDiv.appendChild(passageText);

    div.appendChild(passageDiv);

    // Divider
    const divider = document.createElement('div');
    divider.textContent = '⸻';
    divider.style.textAlign = 'center';
    divider.style.margin = '1.5rem 0';
    divider.style.fontSize = '1.5rem';
    divider.style.color = '#6c757d';
    div.appendChild(divider);

    // Questions
    const questionsTitle = document.createElement('strong');
    questionsTitle.textContent = '问题：';
    questionsTitle.style.display = 'block';
    questionsTitle.style.marginBottom = '1rem';
    div.appendChild(questionsTitle);

    section.questions.forEach((q, idx) => {
        const qDiv = document.createElement('div');
        qDiv.style.marginBottom = '1.5rem';

        const qLabel = document.createElement('label');
        qLabel.textContent = `${idx + 1}. ${q.question}`;
        qLabel.style.display = 'block';
        qLabel.style.marginBottom = '0.5rem';
        qLabel.style.fontWeight = '500';
        qDiv.appendChild(qLabel);

        const textarea = document.createElement('textarea');
        textarea.id = `q${q.id}`;
        textarea.rows = 3;
        textarea.placeholder = '请用完整的句子回答...';
        textarea.style.width = '100%';
        textarea.style.padding = '0.75rem';
        textarea.style.border = '1px solid #ced4da';
        textarea.style.borderRadius = '4px';
        textarea.style.fontSize = '1rem';
        textarea.style.fontFamily = 'inherit';
        qDiv.appendChild(textarea);

        div.appendChild(qDiv);
    });

    // Note
    if (section.note) {
        const note = document.createElement('div');
        note.textContent = section.note;
        note.style.marginTop = '1rem';
        note.style.padding = '0.75rem';
        note.style.backgroundColor = '#fff3cd';
        note.style.borderRadius = '4px';
        note.style.borderLeft = '4px solid #ffc107';
        div.appendChild(note);
    }

    return div;
}

// Render grammar section
function renderGrammarSection(section) {
    const div = document.createElement('div');

    section.subsections.forEach((subsection, subIdx) => {
        const subDiv = document.createElement('div');
        subDiv.style.marginBottom = '2rem';

        // Subtitle
        const subtitle = document.createElement('h4');
        subtitle.textContent = subsection.subtitle;
        subtitle.style.marginBottom = '0.75rem';
        subDiv.appendChild(subtitle);

        // Note
        if (subsection.note) {
            const note = document.createElement('div');
            note.textContent = subsection.note;
            note.style.marginBottom = '1rem';
            note.style.color = '#6c757d';
            note.style.fontSize = '0.95rem';
            subDiv.appendChild(note);
        }

        // Options list (for fill-in-blanks)
        if (subsection.options_list) {
            const optionsDiv = document.createElement('div');
            optionsDiv.style.marginBottom = '1rem';
            optionsDiv.style.padding = '1rem';
            optionsDiv.style.backgroundColor = '#e7f3ff';
            optionsDiv.style.borderRadius = '4px';

            subsection.options_list.forEach(opt => {
                const optP = document.createElement('p');
                optP.textContent = opt;
                optP.style.margin = '0.25rem 0';
                optionsDiv.appendChild(optP);
            });

            subDiv.appendChild(optionsDiv);
        }

        // Questions
        subsection.questions.forEach((q, idx) => {
            const qDiv = document.createElement('div');
            qDiv.style.marginBottom = '1.5rem';

            if (subsection.subtitle.includes('选词填空')) {
                // Fill-in-blank question
                const qLabel = document.createElement('label');
                qLabel.textContent = `${idx + 1}. ${q.question}`;
                qLabel.style.display = 'block';
                qLabel.style.marginBottom = '0.5rem';
                qDiv.appendChild(qLabel);

                const input = document.createElement('input');
                input.type = 'text';
                input.id = `q${q.id}`;
                input.placeholder = '请输入 A、B 或 C';
                input.maxLength = 1;
                input.style.width = '100px';
                input.style.padding = '0.5rem';
                input.style.border = '1px solid #ced4da';
                input.style.borderRadius = '4px';
                input.style.fontSize = '1rem';
                qDiv.appendChild(input);

            } else if (subsection.subtitle.includes('改错')) {
                // Error correction question
                const qLabel = document.createElement('label');
                qLabel.textContent = `${idx + 1}. ${q.question}`;
                qLabel.style.display = 'block';
                qLabel.style.marginBottom = '0.5rem';
                qLabel.style.color = '#dc3545';
                qDiv.appendChild(qLabel);

                const correctionLabel = document.createElement('div');
                correctionLabel.textContent = '改正后：';
                correctionLabel.style.marginBottom = '0.25rem';
                correctionLabel.style.fontSize = '0.9rem';
                correctionLabel.style.fontWeight = '500';
                qDiv.appendChild(correctionLabel);

                const input = document.createElement('input');
                input.type = 'text';
                input.id = `q${q.id}`;
                input.placeholder = '请写出改正后的句子';
                input.style.width = '100%';
                input.style.padding = '0.5rem';
                input.style.border = '1px solid #ced4da';
                input.style.borderRadius = '4px';
                input.style.fontSize = '1rem';
                qDiv.appendChild(input);

            } else if (subsection.subtitle.includes('近义词')) {
                // Synonym multiple choice
                const qLabel = document.createElement('label');
                qLabel.textContent = `${idx + 1}. ${q.question}`;
                qLabel.style.display = 'block';
                qLabel.style.marginBottom = '0.75rem';
                qLabel.style.fontWeight = '500';
                qDiv.appendChild(qLabel);

                q.options.forEach(opt => {
                    const optDiv = document.createElement('div');
                    optDiv.style.marginBottom = '0.5rem';

                    const radio = document.createElement('input');
                    radio.type = 'radio';
                    radio.name = `q${q.id}`;
                    radio.value = opt.charAt(0); // A, B, or C
                    radio.id = `q${q.id}_${opt.charAt(0)}`;
                    radio.style.marginRight = '0.5rem';
                    optDiv.appendChild(radio);

                    const label = document.createElement('label');
                    label.htmlFor = `q${q.id}_${opt.charAt(0)}`;
                    label.textContent = opt;
                    label.style.cursor = 'pointer';
                    optDiv.appendChild(label);

                    qDiv.appendChild(optDiv);
                });
            }

            subDiv.appendChild(qDiv);
        });

        div.appendChild(subDiv);
    });

    return div;
}

// Render writing section
function renderWritingSection(section) {
    const div = document.createElement('div');

    // Word count
    const wordCount = document.createElement('div');
    wordCount.textContent = `✍️ ${section.word_count}`;
    wordCount.style.marginBottom = '1rem';
    wordCount.style.fontSize = '1.1rem';
    wordCount.style.fontWeight = '600';
    div.appendChild(wordCount);

    // Instructions
    const instructions = document.createElement('div');
    instructions.textContent = section.instructions;
    instructions.style.marginBottom = '1rem';
    instructions.style.fontWeight = '500';
    div.appendChild(instructions);

    // Topics
    section.topics.forEach((topic, idx) => {
        const topicDiv = document.createElement('div');
        topicDiv.style.marginBottom = '1rem';
        topicDiv.style.padding = '1rem';
        topicDiv.style.backgroundColor = idx === 0 ? '#e7f3ff' : '#f0f8f0';
        topicDiv.style.borderRadius = '8px';
        topicDiv.style.borderLeft = `4px solid ${idx === 0 ? '#007bff' : '#28a745'}`;

        const topicTitle = document.createElement('strong');
        topicTitle.textContent = topic.title;
        topicTitle.style.display = 'block';
        topicTitle.style.marginBottom = '0.5rem';
        topicDiv.appendChild(topicTitle);

        const topicPrompt = document.createElement('p');
        topicPrompt.textContent = topic.prompt;
        topicPrompt.style.margin = '0';
        topicDiv.appendChild(topicPrompt);

        div.appendChild(topicDiv);
    });

    // Requirements
    const reqTitle = document.createElement('div');
    reqTitle.textContent = '📌 要求：';
    reqTitle.style.marginTop = '1.5rem';
    reqTitle.style.marginBottom = '0.75rem';
    reqTitle.style.fontWeight = '600';
    div.appendChild(reqTitle);

    const reqList = document.createElement('ul');
    reqList.style.marginLeft = '1.5rem';
    reqList.style.marginBottom = '1.5rem';
    section.requirements.forEach(req => {
        const li = document.createElement('li');
        li.textContent = req;
        li.style.marginBottom = '0.5rem';
        reqList.appendChild(li);
    });
    div.appendChild(reqList);

    // Writing area
    const writingLabel = document.createElement('label');
    writingLabel.textContent = '你的作文：';
    writingLabel.style.display = 'block';
    writingLabel.style.marginBottom = '0.5rem';
    writingLabel.style.fontWeight = '500';
    div.appendChild(writingLabel);

    const textarea = document.createElement('textarea');
    textarea.id = 'writing-answer';
    textarea.rows = 12;
    textarea.placeholder = '请在这里写作文...';
    textarea.style.width = '100%';
    textarea.style.padding = '1rem';
    textarea.style.border = '1px solid #ced4da';
    textarea.style.borderRadius = '4px';
    textarea.style.fontSize = '1rem';
    textarea.style.fontFamily = 'inherit';
    textarea.style.lineHeight = '1.8';
    div.appendChild(textarea);

    return div;
}

// Render speaking section
function renderSpeakingSection(section) {
    const div = document.createElement('div');

    // Note
    if (section.note) {
        const note = document.createElement('div');
        note.textContent = section.note;
        note.style.marginBottom = '1rem';
        note.style.color = '#6c757d';
        note.style.fontSize = '0.95rem';
        div.appendChild(note);
    }

    // Instructions
    const instructions = document.createElement('div');
    instructions.textContent = section.instructions;
    instructions.style.marginBottom = '1.5rem';
    instructions.style.fontWeight = '500';
    div.appendChild(instructions);

    // Prompts
    section.prompts.forEach((prompt, idx) => {
        const promptDiv = document.createElement('div');
        promptDiv.style.marginBottom = '1rem';
        promptDiv.style.padding = '1rem';
        promptDiv.style.backgroundColor = '#f8f9fa';
        promptDiv.style.borderRadius = '8px';
        promptDiv.style.borderLeft = '4px solid #6c757d';

        const promptText = document.createElement('p');
        promptText.textContent = `${idx + 1}. ${prompt.prompt}`;
        promptText.style.margin = '0';
        promptText.style.fontWeight = '500';
        promptDiv.appendChild(promptText);

        div.appendChild(promptDiv);
    });

    // Info box
    const infoBox = document.createElement('div');
    infoBox.style.marginTop = '1.5rem';
    infoBox.style.padding = '1rem';
    infoBox.style.backgroundColor = '#fff3cd';
    infoBox.style.borderRadius = '8px';
    infoBox.style.borderLeft = '4px solid #ffc107';

    const infoText = document.createElement('p');
    infoText.innerHTML = '<strong>💡 提示：</strong>这部分主要是口语练习。如果是正式考试，需要对着考官或录音设备口头回答。在家练习时，可以请家长扮演考官，或者自己对着镜子练习。';
    infoText.style.margin = '0';
    infoBox.appendChild(infoText);

    div.appendChild(infoBox);

    return div;
}

// Mark day as complete
function markDayComplete() {
    if (currentDay) {
        if (confirm(`确定要将 Day ${currentDay} 标记为完成吗？`)) {
            console.log(`Marking day ${currentDay} as complete`);
            dayStatuses[`day${currentDay}`] = 'complete';
            saveProgress();
            updateAllStatuses();
            updateProgressSummary();

            // Force all buttons to remain visible with strong enforcement
            for (let i = 1; i <= 10; i++) {
                const dayBtn = document.getElementById(`day-${i}`);
                if (dayBtn) {
                    dayBtn.style.cssText = 'display: flex !important; visibility: visible !important; opacity: 1 !important;';
                    dayBtn.removeAttribute('hidden');
                }
            }

            alert(`Day ${currentDay} 已标记为完成！✅`);
        }
    }
}

// Reset current day
function resetCurrentDay() {
    if (currentDay) {
        if (confirm(`确定要重置 Day ${currentDay} 吗？这将把它标记为"未开始"状态。`)) {
            console.log(`Resetting day ${currentDay} to not-started`);
            const resetDayNum = currentDay;
            dayStatuses[`day${resetDayNum}`] = 'not-started';
            saveProgress();
            updateAllStatuses();
            updateProgressSummary();

            // Force all buttons to remain visible with strong enforcement
            for (let i = 1; i <= 10; i++) {
                const dayBtn = document.getElementById(`day-${i}`);
                if (dayBtn) {
                    dayBtn.style.cssText = 'display: flex !important; visibility: visible !important; opacity: 1 !important;';
                    dayBtn.removeAttribute('hidden');
                }
            }

            alert(`Day ${resetDayNum} 已重置为"未开始"状态（灰色）！`);
            // Don't reload the day - let it stay as grey (not-started)
            // User can click it again if they want to work on it
        }
    }
}

// Reset all progress
function resetAllProgress() {
    if (confirm('确定要重置所有进度吗？这将把所有 10 天都标记为"未开始"状态。')) {
        if (confirm('此操作无法撤销。确定要继续吗？')) {
            for (let i = 1; i <= 10; i++) {
                dayStatuses[`day${i}`] = 'not-started';
            }
            saveProgress();
            updateAllStatuses();
            updateProgressSummary();
            document.getElementById('welcome-screen').style.display = 'block';
            document.getElementById('test-screen').style.display = 'none';
            document.querySelectorAll('.day-btn').forEach(btn => btn.classList.remove('active'));
            currentDay = null;
            alert('所有进度已重置！');
        }
    }
}

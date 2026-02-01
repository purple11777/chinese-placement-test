# 🇨🇳 Chinese Placement Test - 10 Day Challenge

A web-based Chinese language placement test application for Lynbrook High School students, featuring 10 progressive test sets with automatic progress tracking.

## 🌐 Live Demo

**GitHub Repository:** https://github.com/purple11777/chinese-placement-test
**Live Website:** https://purple11777.github.io/chinese-placement-test

## 📋 Overview

This application provides a structured 10-day Chinese language assessment program. Each day contains a unique set of practice questions covering different proficiency levels and topics, helping students assess their Chinese language proficiency for proper class placement.

## ✨ Features

- **10 Progressive Days** - Each day covers different topics from basics to advanced
- **Multiple Question Types** - Multiple choice, reading comprehension, and writing exercises
- **Progress Tracking** - Status saved locally (Not Started, In Progress, Complete)
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **No Account Required** - All progress saved in browser's LocalStorage
- **Clean Interface** - Simple, intuitive navigation

## 🎓 Curriculum

### Day 1: Fundamentals
Basic greetings (你好, 再见, 谢谢), Numbers 1-10, Common characters (人, 大, 小, 中)

### Day 2: Personal Introduction
Self-introduction phrases, Family members (爸爸, 妈妈, 哥哥, 姐姐), Personal pronouns (我, 你, 他/她)

### Day 3: Common Verbs & Actions
Essential verbs (是, 有, 去, 来, 做), Present tense sentences, Basic sentence patterns

### Day 4: Numbers & Time
Numbers 11-100, Telling time (几点?), Days of the week / months

### Day 5: Food & Daily Life
Food vocabulary (米饭, 面条, 水果), Daily activities (吃饭, 睡觉, 学习), Common objects (书, 笔, 电脑)

### Day 6: Grammar Fundamentals
Basic sentence structure (Subject-Verb-Object), Question words (什么, 谁, 哪里, 怎么), Negation (不, 没有)

### Day 7: Reading Comprehension
Short passages (3-5 sentences), Context-based vocabulary, Character recognition in context

### Day 8: Intermediate Grammar
Past tense marker (了), Measure words (个, 本, 杯), Adjective usage

### Day 9: Complex Structures
Compound sentences, Conjunctions (和, 但是, 因为), Time expressions (before/after)

### Day 10: Comprehensive Assessment
Mixed topics from Days 1-9, Varying difficulty levels, Final placement evaluation

## 🚀 Getting Started

### View Online
Simply visit: https://purple11777.github.io/chinese-placement-test

### Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/purple11777/chinese-placement-test.git
   cd chinese-placement-test
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - No build process or server required!

3. **Or use a local server (optional)**
   ```bash
   # Python 3
   python -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000

   # Node.js (if you have npx)
   npx http-server
   ```
   Then visit `http://localhost:8000`

## 📁 Project Structure

```
chinese-placement-test/
│
├── index.html              # Main page with sidebar + content area
├── styles.css              # All styling
├── app.js                  # Main application logic
│
├── data/                   # Question banks
│   ├── day1.json          # Day 1 questions (Basics)
│   ├── day2.json          # Day 2 questions (Introduction)
│   ├── day3.json          # Day 3 questions (Verbs)
│   ├── day4.json          # Day 4 questions (Numbers & Time)
│   ├── day5.json          # Day 5 questions (Food & Daily Life)
│   ├── day6.json          # Day 6 questions (Grammar)
│   ├── day7.json          # Day 7 questions (Reading)
│   ├── day8.json          # Day 8 questions (Intermediate)
│   ├── day9.json          # Day 9 questions (Complex)
│   └── day10.json         # Day 10 questions (Comprehensive)
│
└── README.md
```

## 💾 How It Works

### Progress Tracking
- All progress is saved in your browser's LocalStorage
- No account or login required
- Data persists between sessions
- Clear your browser data to reset progress

### Status System
- **⚪ Not Started** - Day hasn't been opened yet
- **🟡 In Progress** - Day opened but not marked complete
- **✅ Complete** - Day finished and marked complete

### Using the Test
1. Click any day from the sidebar
2. Answer the questions
3. Click "Mark Complete" when finished
4. Your progress is automatically saved
5. Continue to the next day

## 🛠 Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with Flexbox/Grid
- **Vanilla JavaScript** - All functionality
- **LocalStorage API** - Progress persistence
- **GitHub Pages** - Free hosting

## 📱 Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## 🤝 Contributing

This is an educational project. If you'd like to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -m 'Add some improvement'`)
4. Push to the branch (`git push origin feature/improvement`)
5. Open a Pull Request

### Ideas for Contributions
- Add more questions to existing days
- Create additional test days
- Add audio pronunciation
- Implement scoring system
- Add answer explanations
- Improve mobile responsiveness

## 📝 License

This project is open source and available for educational purposes.

## 👤 Author

**purple11777**
- GitHub: [@purple11777](https://github.com/purple11777)

## 🙏 Acknowledgments

- Designed for Lynbrook High School Chinese students
- Question content based on standard Chinese placement test formats
- Built with educational accessibility in mind

## 📧 Feedback

Have suggestions or found a bug? Please open an issue on GitHub!

---

**Good luck with your Chinese language journey! 加油! 🎉**

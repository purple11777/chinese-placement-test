# 🇨🇳 Chinese Placement Test - 10 Day Challenge

A web-based **Level 4** Chinese language placement test application for Lynbrook High School students, featuring 10 progressive test sets with automatic progress tracking.

## 🌐 Live Demo

**Important URLs:**
- **Code Repository (GitHub.com)**: https://github.com/purple11777/chinese-placement-test
- **Live Website (GitHub Pages)**: https://purple11777.github.io/chinese-placement-test

Note: The repository is hosted on **github.com** (where you view/edit the code), while the live application runs on **github.io** (GitHub's free website hosting service).

## 📋 Overview

This application provides a structured 10-day Chinese language assessment program at **Level 4 (Advanced Intermediate)** difficulty. Each day contains a unique set of practice questions covering different topics with complex reading passages, advanced grammar patterns, and writing exercises, helping students assess their Chinese language proficiency for proper class placement.

**Target Level:** Level 4 (Advanced Intermediate)
**Question Types:**
- 阅读理解 (Reading Comprehension) - Complex passages requiring inference
- 词汇辨析 (Vocabulary) - Synonyms, idioms, contextual usage
- 语法填空 (Grammar) - Advanced sentence patterns
- 改错 (Error Correction) - Identify and fix mistakes
- 造句 (Writing) - Construct sentences with specific patterns

## ✨ Features

- **10 Progressive Days** - Each day covers different topics from basics to advanced
- **Multiple Question Types** - Multiple choice, reading comprehension, and writing exercises
- **Progress Tracking** - Status saved locally (Not Started, In Progress, Complete)
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **No Account Required** - All progress saved in browser's LocalStorage
- **Clean Interface** - Simple, intuitive navigation

## 🎓 Curriculum

### Day 1: 阅读理解与语法 (Reading Comprehension & Grammar)
网络使用、传统节日、环境保护 | 关联词：因为...所以, 虽然...但是 | 近义词辨析

### Day 2: 词汇运用与句式 (Vocabulary & Sentence Patterns)
课外活动讨论 | 词汇：在...前提下, 反而, 兼顾 | 改错练习 | 造句：不但...反而

### Day 3: 科技与生活 (Technology and Life)
人工智能、社交媒体 | 词汇：深刻, 拥抱, 适度, 取代 | 句式：一方面...另一方面

### Day 4: 教育与学习方法 (Education and Learning Methods)
学习方法、批判性思维 | 词汇：死记硬背, 灵活, 盲目 | 句式：只有...才, 远比

### Day 5: 传统文化 (Traditional Culture)
传统节日、书法艺术 | 词汇：蕴含, 象征, 陶冶情操 | 句式：不仅...更, 即使...也

### Day 6: 健康与运动 (Health and Sports)
运动健康、饮食习惯 | 词汇：缓解, 体魄, 至关重要 | 句式：从...角度来看, 无论...都

### Day 7: 人际关系 (Interpersonal Relationships)
人际交往、团队合作 | 词汇：倾听, 指责, 达成共识 | 句式：只有...才, 不是...而是

### Day 8: 环保与社会责任 (Environmental Protection and Social Responsibility)
环境保护、志愿服务 | 词汇：子孙后代, 看似, 担当, 弱势群体 | 句式：不仅...更

### Day 9: 理想与未来 (Ideals and Future)
理想目标、追求梦想 | 词汇：空想, 追梦, 脚踏实地 | 句式：不是...而是, 即使...也

### Day 10: 综合测试 (Comprehensive Test)
阅读方法、创新思维、时间管理 | 混合题型 | 综合运用各种句式和词汇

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

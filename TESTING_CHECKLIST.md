# Testing Checklist for Chinese Placement Test

## ✅ Automated Tests Passed

All automated tests have passed:
- ✅ All 10 JSON files are valid
- ✅ All files (index.html, app.js, styles.css) exist
- ✅ Day 1 has new content: "学习方法 (Learning Methods)"
- ✅ All HTML button IDs are present (day-1 through day-10)
- ✅ test-content container is correctly named
- ✅ All days have 4 sections (阅读理解, 词语与语法, 短文写作, 口语)

## 🎨 Status Indicator Colors (UPDATED)

Status circles now use clear colors:
- **Grey Circle** (⚫) = Not Started
- **Orange Circle** (🟠) = In Progress (actively working on it)
- **Green Circle** (🟢) = Complete (marked as done)

## 🌐 Browser Testing Instructions

### 1. Start the server:
```bash
cd /Users/mingruibao/src/ai_mbao/chinese-placement-test
python3 -m http.server 3000 --bind 127.0.0.1
```

### 2. Open browser:
Navigate to: **http://localhost:3000**

### 3. Test Sidebar Visibility:
- [ ] All 10 day buttons visible on load
- [ ] Click Day 1 - verify sidebar remains visible
- [ ] Click Day 2 - verify sidebar remains visible
- [ ] Click any day - sidebar should always be visible on the left (or top on mobile)
- [ ] Active day shows blue background, but other days still visible

### 4. Test Status Colors:
- [ ] On page load: All days show GREY circles (not started)
- [ ] Click Day 1: Circle turns ORANGE (in progress)
- [ ] Click "Mark Complete ✅": Circle turns GREEN (complete)
- [ ] Click "Reset Day 🔄": Circle turns GREY (not started)
- [ ] Repeat for Days 2, 5, 9: Colors change correctly (grey → orange → green → grey)

### 5. Test Content Loading:
- [ ] Day 1: Shows "学习方法 (Learning Methods)" ✅ NEW CONTENT
- [ ] Day 1: Has 4 sections (阅读理解, 词语与语法, 短文写作, 口语)
- [ ] Day 2: Shows "科技与生活" with 4 sections
- [ ] Day 3-10: Each loads unique content with 4 sections

### 5. Test Functionality & Visibility:

#### Mark Complete Tests:
- [ ] Click Day 1, then "Mark Complete ✅"
  - [ ] **CRITICAL: All 10 days remain visible on left panel** ✅
  - [ ] Day 1 status icon updates to ✅ immediately
- [ ] Click Day 4, then "Mark Complete ✅"
  - [ ] **CRITICAL: All 10 days remain visible on left panel** ✅
  - [ ] Day 4 status icon updates to ✅ immediately
- [ ] Click Day 9, then "Mark Complete ✅"
  - [ ] **CRITICAL: Days 1-8 and 10 remain visible** ✅
  - [ ] Day 9 status icon updates to ✅ immediately

#### Reset Day Tests:
- [ ] Mark Day 5 complete, then click "Reset Day 🔄"
  - [ ] **CRITICAL: All 10 days remain visible** ✅
  - [ ] **CRITICAL: Day 5 status icon updates to ⚪ immediately** ✅
- [ ] Mark Day 1 complete, then reset it
  - [ ] All days visible, Day 1 icon changes to ⚪
- [ ] Mark Day 10 complete, then reset it
  - [ ] All days visible, Day 10 icon changes to ⚪

#### Reset All Tests:
- [ ] Mark multiple days complete (e.g., 1, 3, 5, 7, 9)
- [ ] Click "Reset All Progress"
  - [ ] **CRITICAL: All 10 days still visible** ✅
  - [ ] All status icons reset to ⚪

#### Progress Counter Tests:
- [ ] Mark Days 1-3 complete → Progress shows "3/10"
- [ ] Reset Day 2 → Progress shows "2/10"
- [ ] Mark Days 4-10 complete → Progress shows "9/10"

### 5B. Test Scrolling Behavior:

#### Sidebar Fixed Position:
- [ ] Click Day 1 (loads long content)
- [ ] Scroll down in the content area
  - [ ] **CRITICAL: Left sidebar (days panel) stays fixed and doesn't scroll** ✅
  - [ ] **CRITICAL: All 10 days remain visible while scrolling** ✅
  - [ ] Only the content area (test questions) scrolls
- [ ] Scroll back to top
  - [ ] Sidebar hasn't moved
- [ ] Try with Days 2, 5, 9 → Same behavior

#### Content Scrolling:
- [ ] Click Day 1, scroll through all 4 sections
  - [ ] Can scroll through: 阅读理解 → 词语与语法 → 写作 → 口语
  - [ ] Sidebar remains visible at all scroll positions

### 5C. Test Persistent Visibility - 1 Minute Test (CRITICAL):

#### This is a CRITICAL test - Must Pass:
- [ ] Click Day 2
- [ ] **VERIFY: All 10 days visible on sidebar right now**
- [ ] **Wait exactly 1 full minute (60 seconds) - DO NOT click anything**
- [ ] **VERIFY: All 10 days STILL visible (not just Day 2)**
  - [ ] Day 1 visible
  - [ ] Day 2 visible (active/blue)
  - [ ] Day 3 visible
  - [ ] Day 4 visible
  - [ ] Day 5 visible
  - [ ] Day 6 visible
  - [ ] Day 7 visible
  - [ ] Day 8 visible
  - [ ] Day 9 visible
  - [ ] Day 10 visible
- [ ] **Wait another 30 seconds**
- [ ] **VERIFY: All 10 days STILL visible**
- [ ] Click Day 7
- [ ] **Wait 1 minute again**
- [ ] **VERIFY: All 10 days STILL visible (not just Day 7)**
- [ ] Mark Day 7 complete
- [ ] **Wait 1 minute**
- [ ] **VERIFY: All 10 days STILL visible**

**If any day disappears after waiting, the test FAILS**

### 6. Test All Input Types (COMPREHENSIVE):

#### 6A. Reading Comprehension Text Areas:
- [ ] Click Day 1
- [ ] Scroll to "一、阅读理解" section
- [ ] Click in first text area question
- [ ] Type test text: "我觉得这篇文章很有意思"
- [ ] VERIFY: Text appears correctly
- [ ] VERIFY: Can type, edit, and delete text
- [ ] Test all 3-4 text areas in reading section
- [ ] VERIFY: All text areas are functional

#### 6B. Grammar - Fill-in-Blank Inputs:
- [ ] Scroll to "二、词语与语法" section
- [ ] Find "选词填空" subsection
- [ ] Click in first fill-in-blank input
- [ ] Type "A"
- [ ] VERIFY: Letter appears in input box
- [ ] Try typing "B" and "C"
- [ ] VERIFY: Can change answers
- [ ] Test all fill-in-blank questions (should be 5-6 questions)
- [ ] VERIFY: All inputs accept text

#### 6C. Grammar - Radio Button Selection:
- [ ] Find "近义词辨析" subsection in grammar section
- [ ] Click Option A radio button for first question
- [ ] VERIFY: Option A is selected (filled circle)
- [ ] Click Option B radio button
- [ ] VERIFY: Option B is now selected, Option A is deselected
- [ ] Click Option C radio button
- [ ] VERIFY: Option C is now selected
- [ ] Test all synonym questions (should be 3-4 questions)
- [ ] VERIFY: All radio buttons are clickable
- [ ] VERIFY: Only one option can be selected per question

#### 6D. Grammar - Error Correction Inputs:
- [ ] Find "句子改错" subsection
- [ ] Click in first correction input box
- [ ] Type corrected sentence: "他每天都去图书馆学习"
- [ ] VERIFY: Full sentence fits in input box
- [ ] VERIFY: Text is readable
- [ ] Test all error correction questions (should be 3-4 questions)
- [ ] VERIFY: All inputs work correctly

#### 6E. Writing - Essay Text Area:
- [ ] Scroll to "三、短文写作" section
- [ ] Click in large essay text area
- [ ] Type multiple lines of text (at least 150 characters)
- [ ] VERIFY: Text wraps to next line automatically
- [ ] VERIFY: Can use Enter key for new paragraphs
- [ ] VERIFY: Text area is large enough (12 rows minimum)
- [ ] VERIFY: Can scroll within text area if needed
- [ ] Type 200+ characters
- [ ] VERIFY: All text is visible and editable

#### 6F. Input Focus and Styling:
- [ ] Click in any text input
- [ ] VERIFY: Input gets blue border when focused
- [ ] VERIFY: Cursor is visible
- [ ] Click in any radio button
- [ ] VERIFY: Radio button is responsive to click
- [ ] Tab through multiple inputs
- [ ] VERIFY: Tab navigation works correctly

### 7. Test Interactivity (Legacy - Keep for Compatibility):
- [ ] Reading section: Can type in text areas
- [ ] Grammar section: Can select fill-in-blank answers
- [ ] Grammar section: Can type error corrections
- [ ] Grammar section: Can select radio buttons for synonyms
- [ ] Writing section: Can type essay in large text area
- [ ] Speaking section: Prompts display correctly

## 📱 Mobile/Responsive Test:
- [ ] Resize browser to < 968px width
- [ ] Sidebar moves to top (not left)
- [ ] All days still visible
- [ ] Day buttons show in 2-column grid (< 968px) or 1-column (< 480px)

## 🎯 Expected Behavior

### Sidebar Visibility:
- Sidebar is **ALWAYS visible**
- On desktop (> 968px): Sidebar on left, content on right
- On mobile (< 968px): Sidebar on top, content below
- Active day highlighted in blue, others remain visible in gray

### Day Topics:
1. Day 1: 学习方法 (Learning Methods) ⭐ NEW
2. Day 2: 科技与生活
3. Day 3: 环境保护
4. Day 4: 传统与现代
5. Day 5: 教育方式
6. Day 6: 社交媒体
7. Day 7: 健康生活
8. Day 8: 阅读习惯
9. Day 9: 时间管理
10. Day 10: 志愿服务 (综合测试)

## 🐛 If Sidebar Becomes Invisible:

This would be unexpected. If it happens:
1. Check browser width - if < 968px, sidebar is on TOP, not left (scroll up)
2. Check browser console (F12) for JavaScript errors
3. Try hard refresh (Cmd+Shift+R or Ctrl+Shift+R)
4. Clear localStorage and refresh

## ✅ All Tests Complete

Once all checkboxes above are checked, the application is fully functional\!

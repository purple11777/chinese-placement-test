#!/bin/bash

# Comprehensive Test Script for Chinese Placement Test

echo "🧪 Testing Chinese Placement Test Application..."
echo ""

# Test 1: Validate all JSON files
echo "📋 Test 1: Validating all JSON files..."
for i in {1..10}; do
    if python3 -c "import json; json.load(open('data/day$i.json'))" 2>/dev/null; then
        echo "  ✅ day$i.json is valid"
    else
        echo "  ❌ day$i.json has errors"
        exit 1
    fi
done
echo ""

# Test 2: Check file structure
echo "📋 Test 2: Checking file structure..."
files=("index.html" "app.js" "styles.css")
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file exists"
    else
        echo "  ❌ $file missing"
        exit 1
    fi
done
echo ""

# Test 3: Verify Day 1 new content
echo "📋 Test 3: Verifying Day 1 new content..."
DAY1_TITLE=$(python3 -c "import json; d=json.load(open('data/day1.json')); print(d['title'])")
if [[ "$DAY1_TITLE" == *"学习方法"* ]]; then
    echo "  ✅ Day 1 has new content: $DAY1_TITLE"
else
    echo "  ❌ Day 1 content incorrect: $DAY1_TITLE"
    exit 1
fi
echo ""

# Test 4: Check HTML button IDs
echo "📋 Test 4: Checking HTML button IDs..."
for i in {1..10}; do
    if grep -q "id=\"day-$i\"" index.html; then
        echo "  ✅ Day $i button ID exists"
    else
        echo "  ❌ Day $i button ID missing"
        exit 1
    fi
done
echo ""

# Test 5: Check container ID
echo "📋 Test 5: Checking test-content container..."
if grep -q "id=\"test-content\"" index.html; then
    echo "  ✅ test-content container exists"
else
    echo "  ❌ test-content container missing"
    exit 1
fi
echo ""

# Test 6: Check all days have 4 sections
echo "📋 Test 6: Verifying all days have 4 sections..."
for i in {1..10}; do
    SECTIONS=$(python3 -c "import json; d=json.load(open('data/day$i.json')); print(len(d['sections']))")
    if [ "$SECTIONS" -eq 4 ]; then
        echo "  ✅ Day $i has 4 sections"
    else
        echo "  ❌ Day $i has $SECTIONS sections (expected 4)"
        exit 1
    fi
done
echo ""

echo "✅ All tests passed!"
echo ""
echo "🚀 To test in browser:"
echo "   1. python3 -m http.server 3000 --bind 127.0.0.1"
echo "   2. Open http://localhost:3000"
echo "   3. Click each day and verify:"
echo "      - Sidebar remains visible"
echo "      - Content loads with 4 sections"
echo "      - All buttons work (Reset Day, Mark Complete)"
echo "      - Progress tracking works"

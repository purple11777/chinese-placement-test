#!/bin/bash

echo "🧪 Testing Sidebar Visibility & Status Updates..."
echo ""

# Start server if not running
if ! lsof -i:3000 > /dev/null 2>&1; then
    echo "Starting test server..."
    python3 -m http.server 3000 --bind 127.0.0.1 > /tmp/test-server.log 2>&1 &
    sleep 2
fi

echo "📋 Test 1: Checking CSS for sidebar visibility..."
if grep -q "display: block !important" styles.css && grep -q "visibility: visible !important" styles.css; then
    echo "  ✅ Sidebar has explicit visibility rules (!important)"
else
    echo "  ❌ Sidebar missing visibility rules"
    exit 1
fi

echo ""
echo "📋 Test 2: Checking CSS for day-btn visibility..."
if grep -A 3 "\.day-btn {" styles.css | grep -q "display: flex !important"; then
    echo "  ✅ Day buttons have explicit visibility rules"
else
    echo "  ❌ Day buttons missing visibility rules"
    exit 1
fi

echo ""
echo "📋 Test 3: Verifying all 10 day buttons exist in HTML..."
BUTTON_COUNT=$(curl -s http://localhost:3000/index.html | grep -c 'class="day-btn"')
if [ "$BUTTON_COUNT" -eq 10 ]; then
    echo "  ✅ All 10 day buttons found in HTML"
else
    echo "  ❌ Expected 10 buttons, found $BUTTON_COUNT"
    exit 1
fi

echo ""
echo "📋 Test 4: Verifying all button IDs exist..."
for i in {1..10}; do
    if curl -s http://localhost:3000/index.html | grep -q "id=\"day-$i\""; then
        echo "  ✅ Button ID day-$i exists"
    else
        echo "  ❌ Button ID day-$i missing"
        exit 1
    fi
done

echo ""
echo "📋 Test 5: Checking updateAllStatuses function..."
if grep -q "function updateAllStatuses()" app.js; then
    echo "  ✅ updateAllStatuses function exists"
    if grep -A 10 "function updateAllStatuses()" app.js | grep -q "for (let i = 1; i <= 10; i++)"; then
        echo "  ✅ Updates all 10 days"
    else
        echo "  ❌ Doesn't update all days"
        exit 1
    fi
else
    echo "  ❌ updateAllStatuses function missing"
    exit 1
fi

echo ""
echo "📋 Test 6: Checking markDayComplete calls updateAllStatuses..."
if grep -A 15 "function markDayComplete()" app.js | grep -q "updateAllStatuses()"; then
    echo "  ✅ markDayComplete updates status icons"
else
    echo "  ❌ markDayComplete doesn't update icons"
    exit 1
fi

echo ""
echo "📋 Test 7: Checking resetCurrentDay calls updateAllStatuses..."
if grep -A 15 "function resetCurrentDay()" app.js | grep -q "updateAllStatuses()"; then
    echo "  ✅ resetCurrentDay updates status icons"
else
    echo "  ❌ resetCurrentDay doesn't update icons"
    exit 1
fi

echo ""
echo "✅ All automated tests passed!"
echo ""
echo "🌐 Manual Browser Tests Required:"
echo ""
echo "1. Open http://localhost:3000"
echo "2. Click Day 9"
echo "3. Click 'Mark Complete ✅'"
echo "   → Verify: ALL days (1-8, 10) still visible on left"
echo "   → Verify: Day 9 status icon changes to ✅"
echo ""
echo "4. Click 'Reset Day 🔄'"
echo "   → Verify: ALL days still visible"
echo "   → Verify: Day 9 status icon changes to ⚪"
echo ""
echo "5. Try marking Days 1, 5, 10 complete"
echo "   → Verify: All days remain visible after each action"
echo ""
echo "6. Click 'Reset All Progress'"
echo "   → Verify: All days visible and reset to ⚪"
echo ""

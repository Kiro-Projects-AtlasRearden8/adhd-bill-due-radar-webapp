const assert = require('assert');

// Test data
const bills = [
    {
        id: 'test-1',
        name: 'Test Bill',
        amount: 50.00,
        date: new Date().toISOString().split('T')[0],
        category: 'Utilities',
        frequency: 'Monthly'
    },
    {
        id: 'test-2',
        name: 'Past Due Bill',
        amount: 25.00,
        date: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString().split('T')[0],
        category: 'Internet',
        frequency: 'Monthly'
    }
];

// Test functions (simulating the actual functions in index.html)
function daysUntil(dateString) {
    const dueDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);
    
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

function getUrgency(days) {
    if (days < 0) return 'past';
    if (days <= 3) return 'emergency';
    if (days <= 7) return 'urgent';
    if (days <= 14) return 'warning';
    return 'normal';
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function calculateNextDue(date, frequency) {
    const dueDate = new Date(date);
    
    switch (frequency) {
        case 'Monthly':
            dueDate.setMonth(dueDate.getMonth() + 1);
            break;
        case 'Quarterly':
            dueDate.setMonth(dueDate.getMonth() + 3);
            break;
        case 'Yearly':
            dueDate.setFullYear(dueDate.getFullYear() + 1);
            break;
        case 'One-time':
            return 'N/A';
    }
    
    return dueDate.toISOString().split('T')[0];
}

// Run tests
console.log('Running tests...\n');

let testsPassed = 0;
let testsFailed = 0;

function test(name, fn) {
    try {
        fn();
        console.log(`✓ ${name}`);
        testsPassed++;
    } catch (error) {
        console.log(`✗ ${name}`);
        console.log(`  Error: ${error.message}`);
        testsFailed++;
    }
}

// Test daysUntil function
test('daysUntil returns 0 for today', () => {
    const today = new Date().toISOString().split('T')[0];
    assert.strictEqual(daysUntil(today), 0);
});

test('daysUntil returns positive number for future date', () => {
    const futureDate = new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split('T')[0];
    assert.strictEqual(daysUntil(futureDate), 5);
});

test('daysUntil returns negative number for past date', () => {
    const pastDate = new Date(new Date().setDate(new Date().getDate() - 5)).toISOString().split('T')[0];
    assert.strictEqual(daysUntil(pastDate), -5);
});

test('daysUntil returns 7 for next week', () => {
    const nextWeek = new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0];
    assert.strictEqual(daysUntil(nextWeek), 7);
});

// Test getUrgency function
test('getUrgency returns "past" for negative days', () => {
    assert.strictEqual(getUrgency(-1), 'past');
    assert.strictEqual(getUrgency(-5), 'past');
});

test('getUrgency returns "emergency" for 0-3 days', () => {
    assert.strictEqual(getUrgency(0), 'emergency');
    assert.strictEqual(getUrgency(1), 'emergency');
    assert.strictEqual(getUrgency(2), 'emergency');
    assert.strictEqual(getUrgency(3), 'emergency');
});

test('getUrgency returns "urgent" for 4-7 days', () => {
    assert.strictEqual(getUrgency(4), 'urgent');
    assert.strictEqual(getUrgency(5), 'urgent');
    assert.strictEqual(getUrgency(7), 'urgent');
});

test('getUrgency returns "warning" for 8-14 days', () => {
    assert.strictEqual(getUrgency(8), 'warning');
    assert.strictEqual(getUrgency(10), 'warning');
    assert.strictEqual(getUrgency(14), 'warning');
});

test('getUrgency returns "normal" for 15+ days', () => {
    assert.strictEqual(getUrgency(15), 'normal');
    assert.strictEqual(getUrgency(30), 'normal');
});

// Test formatCurrency function
test('formatCurrency formats USD correctly', () => {
    assert.strictEqual(formatCurrency(50.00), '$50.00');
    assert.strictEqual(formatCurrency(25.99), '$25.99');
    assert.strictEqual(formatCurrency(1000), '$1,000.00');
});

// Test calculateNextDue function
test('calculateNextDue adds one month for Monthly frequency', () => {
    const today = new Date().toISOString().split('T')[0];
    const nextMonth = new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0];
    assert.strictEqual(calculateNextDue(today, 'Monthly'), nextMonth);
});

test('calculateNextDue adds three months for Quarterly frequency', () => {
    const today = new Date().toISOString().split('T')[0];
    const nextQuarter = new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString().split('T')[0];
    assert.strictEqual(calculateNextDue(today, 'Quarterly'), nextQuarter);
});

test('calculateNextDue adds one year for Yearly frequency', () => {
    const today = new Date().toISOString().split('T')[0];
    const nextYear = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0];
    assert.strictEqual(calculateNextDue(today, 'Yearly'), nextYear);
});

test('calculateNextDue returns N/A for One-time frequency', () => {
    assert.strictEqual(calculateNextDue('2024-01-01', 'One-time'), 'N/A');
});

// Summary
console.log(`\n${'='.repeat(50)}`);
console.log(`Tests passed: ${testsPassed}`);
console.log(`Tests failed: ${testsFailed}`);
console.log(`${'='.repeat(50)}`);

// Exit with error code if any tests failed
if (testsFailed > 0) {
    process.exit(1);
}
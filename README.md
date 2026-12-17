# ADHD Bill Due Radar

**Never miss a bill or renewal again - color-blind-safe visual alerts**

![ADHD Bill Due Radar](screenshot.png)

A local-first, offline-capable web application designed specifically for people with ADHD to track bills, subscriptions, and important renewals with visual urgency indicators that work for color-blind users.

## Why This Matters

People with ADHD often struggle with time blindness and executive function tasks like remembering to pay bills. This tool provides:

- **Visual urgency progression** - See at a glance which bills need attention
- **Color-blind-safe indicators** - Uses patterns, borders, and position in addition to color
- **Offline-first design** - Works without internet, no privacy concerns
- **Simple import/export** - Migrate from spreadsheets with ease
- **Cognitive offloading** - Free your mental space from tracking bills

## Features

- 📅 **Calendar View** - Visual overview of all bills by due date
- 📋 **List View** - Detailed view with sorting and filtering
- 🎨 **Color-Blind-Safe Urgency Bands**:
  - Past due (grey with diagonal pattern)
  - Emergency (≤3 days - red with 45° pattern)
  - Urgent (4-7 days - orange with horizontal pattern)
  - Warning (8-14 days - yellow with diagonal pattern)
  - Normal (15+ days - green with vertical pattern)
- 💾 **Local Storage** - Your data stays on your device
- 📥📤 **JSON Import/Export** - Migrate from spreadsheets or back up your data
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- ⚡ **Lightweight** - Single HTML file, fast loading
- 🔒 **Privacy First** - No data leaves your device

## Usage

### Quick Start

1. **Save the HTML file**
   ```bash
   curl -o bill-radar.html https://raw.githubusercontent.com/adhsales/adhd-bill-radar/main/index.html
   ```

2. **Open in your browser**
   ```bash
   open bill-radar.html  # macOS
   xdg-open bill-radar.html  # Linux
   start bill-radar.html  # Windows
   ```

3. **Add your first bill**
   - Click the "+ Add Bill" button
   - Enter bill details and save

### Adding a Bill

1. Click "+ Add Bill" button
2. Fill in:
   - **Bill Name**: What this bill is for
   - **Amount**: How much it costs
   - **Due Date**: When it's due
   - **Category**: Type of bill (Utilities, Subscription, etc.)
   - **Frequency**: How often it renews (Monthly, Quarterly, Yearly, One-time)
3. Click "Save Bill"

### Visual Urgency Guide

| Status | Days | Color | Pattern | Action |
|--------|------|-------|---------|--------|
| Past Due | <0 | Grey | Diagonal stripes | Pay immediately |
| Emergency | 0-3 | Red | 45° stripes | Pay today |
| Urgent | 4-7 | Orange | Horizontal stripes | Pay this week |
| Warning | 8-14 | Yellow | Diagonal stripes | Plan to pay |
| Normal | 15+ | Green | Vertical stripes | No action needed |

### Importing from Spreadsheets

1. Export your spreadsheet as CSV
2. Convert to JSON format (see example below)
3. Click the "Import JSON" button
4. Select your file and confirm import

**JSON Format Example:**
```json
[
  {
    "id": "bill-1",
    "name": "Netflix Subscription",
    "amount": 15.99,
    "date": "2024-01-15",
    "category": "Subscription",
    "frequency": "Monthly"
  },
  {
    "id": "bill-2",
    "name": "Electric Bill",
    "amount": 85.50,
    "date": "2024-01-20",
    "category": "Utilities",
    "frequency": "Monthly"
  }
]
```

### Exporting Your Data

1. Click "Export JSON" button
2. A file will download with all your bill data
3. Save this file for backup or migration

## File Structure

```
adhd-bill-due-radar/
├── index.html      # Main application (single file)
├── test/
│   └── index.test.js  # Automated tests
├── LICENSE         # MIT License
└── README.md       # This file
```

## Testing

Run the test suite:

```bash
node test/index.test.js
```

Expected output:
```
Running tests...

✓ daysUntil returns 0 for today
✓ daysUntil returns positive number for future date
✓ daysUntil returns negative number for past date
✓ daysUntil returns 7 for next week
✓ getUrgency returns "past" for negative days
✓ getUrgency returns "emergency" for 0-3 days
✓ getUrgency returns "urgent" for 4-7 days
✓ getUrgency returns "warning" for 8-14 days
✓ getUrgency returns "normal" for 15+ days
✓ formatCurrency formats USD correctly
✓ calculateNextDue adds one month for Monthly frequency
✓ calculateNextDue adds three months for Quarterly frequency
✓ calculateNextDue adds one year for Yearly frequency
✓ calculateNextDue returns N/A for One-time frequency

==================================================
Tests passed: 14
Tests failed: 0
==================================================
```

## Development

This is a single-page application contained entirely in `index.html`. No build process is required.

### Adding Features

1. Open `index.html` in your text editor
2. Modify the JavaScript section (between `<script>` tags)
3. Test your changes in a browser
4. Update tests in `test/index.test.js` if needed

## Privacy & Security

- **No tracking** - No analytics, no cookies, no data collection
- **Local storage only** - All data stays in your browser
- **No server** - No backend, no API keys, no secrets
- **Offline first** - Works without internet connection

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

MIT License - see [LICENSE](LICENSE) for details.

## Author

**Asdale Dynamics, LLC**
- Website: [dylanasdale.github.io](https://dylanasdale.github.io)
- Book: [The Massive AI Manual](https://github.com/dylanasdale/themassiveaimanual)

Copyright (c) 2026 Asdale Dynamics, LLC

## Acknowledgments

Created for the ADHD community to help with executive function challenges and time blindness. If this tool helps you, please consider sharing it with others who might benefit.
# Medication Tracking App - Complete Specification

Build a comprehensive medication tracking application for managing injectable medications (specifically designed for tracking shots/injections). This is a mobile-first React + TypeScript + Tailwind CSS application with a specific design system and complete feature set.

## Design System & Aesthetic

**Visual Style:** Clean, minimalistic premium fitness/medical aesthetic with:
- White background (#FFFFFF) as the primary surface
- Pastel blue accent color: #A8D5E2 (for primary actions, highlights)
- Mint accent color: #B8E6D5 (for secondary accents, success states)
- Rounded shapes throughout (rounded-xl, rounded-lg for cards and containers)
- Subtle shadows for depth (shadow-sm, shadow-md for elevation)
- Soft, approachable UI with generous padding and spacing
- Clean typography with good hierarchy

**Responsive Strategy:**
- This is a MOBILE APP that maintains desktop layout across all screen sizes
- Maximum width container of 448px (max-w-[448px]) centered on screen
- Use `mx-auto` to center the container
- DO NOT make the layout responsive - it should look identical on all screen sizes
- The 448px width ensures optimal display across all phone sizes while looking elegant on desktop

## Core Data Structure

The app manages several interconnected data types:

**Shots (Injections):**
- Date (stored as ISO string)
- Time (24-hour format string, e.g., "14:30")
- Dosage amount (number in mg)
- Injection site (string: thigh, stomach, arm, buttock, etc.)
- Notes (optional string)

**Daily Health Inputs (stored per date):**
- Weight (lbs)
- Calories consumed
- Protein (grams)
- Water intake (oz)

**Side Effects (stored per date, can have multiple per day):**
- Type (string: Headache, Nausea, Fatigue, Injection Site Reaction, etc.)
- Severity (1-5 scale)
- Notes (optional)
- Timestamp

**Settings Data:**
- Starting weight (lbs)
- Starting date (ISO string)
- Target weight (lbs)
- Current medication level (mg) - calculated
- Medication name (string)
- Dosage amount (mg) - default for new shots
- Frequency (days between doses)
- Vial size (mg per vial)

## Screen Structure & Navigation

The app has 5 main screens with bottom tab navigation:

### 1. Summary Screen (Home)
The main dashboard showing:

**Header Section:**
- App title "Med Tracker" or similar
- Current date display

**Medication Overview Card:**
- Current medication level (mg remaining)
- Visual progress indicator (circular or linear)
- Days until next dose (countdown)
- Next dose date

**Quick Stats Grid (2x2):**
- Today's weight
- Today's calories
- Today's protein
- Today's water
- Each stat shows the value and label

**Recent Shot History:**
- List of last 3-5 shots
- Each shot shows: date, time, dosage, injection site
- "View All" link to History screen

**Action Buttons:**
- Primary button: "Add Shot" (pastel blue background)
- Secondary button: "Today" for daily health inputs (mint background)

### 2. Add Shot Screen
Accessed via "Add Shot" button from Summary:

**Form Fields:**
- Date picker (defaults to today)
- Time picker (defaults to current time)
- Dosage input (pre-filled from Settings, editable)
- Injection site selector (dropdown or button group: Thigh, Stomach, Arm, Buttock, Other)
- Notes textarea (optional)

**Functionality:**
- Save button adds shot to history
- Updates medication level calculation (subtracts dosage from current level)
- Closes modal/returns to Summary
- Cancel button discards changes

**Associated Modals:**
- Date picker modal (calendar view)
- Time picker modal (scrollable hour/minute)
- Injection site selector modal (list of options)

### 3. History Screen
Complete shot history with editing capabilities:

**Shot List:**
- All shots displayed in reverse chronological order (newest first)
- Each shot card shows: date, time, dosage, site, notes preview
- Entire card is clickable to edit

**Edit Shot Modal:**
- Opens when clicking any shot card
- Same fields as Add Shot screen
- Delete button (with confirmation)
- Save changes button
- Cancel button

**Additional Features:**
- Search/filter functionality (optional)
- Grouped by month with headers

### 4. Calendar Screen
Interactive calendar for viewing and editing all data:

**Month Navigation:**
- Current month/year display
- Previous/Next month arrows
- Today button to jump back to current month

**Calendar Grid:**
- 7-column grid (Sun-Sat)
- Each date cell shows:
  - Day number
  - Small dot indicators for: shot taken, health data entered, side effects logged
  - Visual highlight for today
  - Visual highlight for selected date

**Date Detail Panel (below calendar):**
Shows data for selected date:

**Shot Information Card(s):**
- If shot(s) on this date: displays time, dosage, site
- Entire card is clickable → opens Edit Shot modal
- Multiple shots shown as separate cards

**Health Data Card:**
- If health data exists: shows weight, calories, protein, water
- Entire card is clickable → opens "Today" modal pre-filled with this date's data
- Allow editing existing data

**Side Effects Card(s):**
- If side effects logged: shows type, severity (star rating), notes
- Entire card is clickable → opens Edit Side Effect modal
- Multiple side effects shown as separate cards

**Add Data Buttons (when no data exists):**
- "Add Shot" button if no shot on this date
- "Add Health Data" button if no health data
- "Log Side Effect" button

**CRITICAL TIMEZONE HANDLING:**
- All dates must be handled in local timezone, NOT UTC
- When creating Date objects from date strings, use date-only format (YYYY-MM-DD) or explicitly handle timezone
- When comparing dates, normalize to date-only (ignore time component)
- Shots should appear on the calendar date they were entered, regardless of UTC conversion
- Use functions like: `new Date(year, month, day)` instead of `new Date(isoString)` when working with calendar dates

### 5. Results Screen
Data visualization and analytics:

**Weight Graph:**
- Interactive line chart showing weight over time
- X-axis: dates
- Y-axis: weight (lbs)
- Data points from both Settings starting weight AND Calendar daily inputs
- Hoverable data points showing exact weight and date
- Grid lines for readability
- Responsive to container width

**CRITICAL: Weight Data Deduplication:**
- Settings provides ONE data point: starting weight on starting date
- Calendar provides data points: weight entries on specific dates
- If Settings starting date matches a Calendar entry date, use ONLY the Calendar value (don't duplicate)
- Merge and sort all weight data chronologically
- Display all unique date-weight pairs on graph

**Metrics Cards Grid:**
- Total shots taken (count)
- Average dosage (mg)
- Most common injection site
- Current streak (days with shots)
- Total weight change (current - starting)
- Average weight change per week
- Current medication level (mg remaining)
- Projected refill date (when medication runs out)

**Calculations:**
- Weight change: latest weight - starting weight
- Medication level: (starting level or vial size) - sum of all dosages
- Projected refill: current date + (current level / dosage per day)

### 6. Settings Screen
Organized with collapsible accordion sections:

**Profile Section:**
- Starting weight input (lbs)
- Starting date picker
- Target weight input (lbs)

**Medication Section:**
- Medication name input
- Default dosage input (mg) - used to pre-fill Add Shot form
- Frequency input (days between doses)
- Vial size input (mg per vial)
- Current medication level (calculated, display-only)

**Display Preferences:**
- Units toggle (metric/imperial) - optional
- Theme options - optional

**Data Management:**
- Export data button (JSON download)
- Import data button (JSON upload)
- Clear all data button (with confirmation)

**Integration:**
- Settings data directly impacts Results screen calculations
- Starting weight + starting date creates first data point on weight graph
- Changes to settings recalculate all metrics in real-time

### Side Effects Tracking (Cross-Screen Feature)

**Log Side Effect Modal:**
- Accessible from Calendar screen
- Date selector (defaults to selected calendar date)
- Side effect type (dropdown: Headache, Nausea, Fatigue, Injection Site Reaction, Dizziness, Appetite Changes, Sleep Issues, Mood Changes, Other)
- Severity slider (1-5 scale, visual representation with stars or colors)
- Notes textarea (optional)
- Timestamp (auto-captured)
- Save button
- Cancel button

**Edit Side Effect Modal:**
- Same fields as Log modal
- Pre-filled with existing data
- Delete button (with confirmation)
- Save changes button

**Display Integration:**
- Calendar: dots on dates with side effects, cards in date detail panel
- Summary: optional "Recent Side Effects" section
- Results: optional side effects analytics (frequency, most common type, severity trends)

## State Management

Use React hooks (useState, useEffect) with localStorage persistence:

**State Structure:**
```typescript
{
  shots: Array<{
    id: string;
    date: string; // ISO format
    time: string; // "HH:MM"
    dosage: number;
    site: string;
    notes?: string;
  }>;
  
  healthData: Record<string, { // key is date string "YYYY-MM-DD"
    weight?: number;
    calories?: number;
    protein?: number;
    water?: number;
  }>;
  
  sideEffects: Array<{
    id: string;
    date: string; // ISO format
    type: string;
    severity: number; // 1-5
    notes?: string;
    timestamp: string; // ISO format
  }>;
  
  settings: {
    startingWeight?: number;
    startingDate?: string;
    targetWeight?: number;
    medicationName?: string;
    defaultDosage?: number;
    frequency?: number;
    vialSize?: number;
  };
}
```

**localStorage Keys:**
- `medTracker_shots`
- `medTracker_healthData`
- `medTracker_sideEffects`
- `medTracker_settings`

## Navigation Implementation

Bottom tab navigation with 5 tabs:
1. Summary (Home icon)
2. History (List icon)
3. Calendar (Calendar icon)
4. Results (Chart/Graph icon)
5. Settings (Gear icon)

**Active state:**
- Active tab has pastel blue background or underline
- Active icon and label in pastel blue color
- Inactive tabs in gray

**Navigation behavior:**
- Clicking tab switches screen content
- Maintain scroll position per screen (optional)
- Smooth transitions between screens

## Modals & Interactions

**Modal System:**
- Overlay background (semi-transparent black)
- Modal centered on screen, max-width 400px
- Smooth fade-in animation
- Close via: X button, Cancel button, clicking outside (optional), or ESC key
- All form modals have Save/Submit and Cancel buttons

**Today Modal (Daily Health Inputs):**
- Date selector (defaults to today, but can edit past dates from Calendar)
- Weight input (lbs)
- Calories input
- Protein input (g)
- Water input (oz)
- All fields optional
- Save button updates healthData state
- Accessible from Summary screen "Today" button AND Calendar screen health data cards

**Form Validation:**
- Required fields: date, time, dosage for shots
- Number inputs: positive values only
- Date inputs: cannot be in future (optional constraint)
- Show error messages inline with fields

**Clickable Cards (Calendar Screen):**
- ALL cards in the date detail panel are fully clickable
- Shot cards: click anywhere opens Edit Shot modal
- Health data card: click anywhere opens Today modal (pre-filled with date and existing data)
- Side effect cards: click anywhere opens Edit Side Effect modal
- Clear visual feedback on hover (slight scale or shadow change)
- Cursor pointer on all clickable cards

## Technical Requirements

- React with TypeScript
- Tailwind CSS (v4 compatible)
- Use Lucide React for icons
- Use Recharts for the weight graph
- Date handling: use native Date objects with careful timezone handling (avoid UTC conversion issues)
- All data persisted to localStorage
- Component structure: separate components in /components directory
- Main component: /App.tsx with routing/screen management

## Key Calculations & Logic

**Medication Level:**
```
currentLevel = vialSize - sum(all shot dosages)
```

**Days Until Next Dose:**
```
lastShotDate = most recent shot date
nextDoseDate = lastShotDate + frequency days
daysUntil = nextDoseDate - today
```

**Weight Graph Data Points:**
```
1. From Settings: { date: startingDate, weight: startingWeight }
2. From healthData: all dates with weight values
3. Deduplicate: if startingDate matches a healthData date, use ONLY healthData value
4. Sort chronologically
5. Plot on graph
```

**Total Weight Change:**
```
latestWeight = most recent weight from healthData OR startingWeight
weightChange = latestWeight - startingWeight
```

## Important Implementation Notes

1. **Mobile-first Container:** Wrap all content in a centered 448px max-width container
2. **Date Consistency:** Always store dates as YYYY-MM-DD strings for daily data, full ISO for timestamps
3. **Timezone Safety:** When working with calendar dates, use local timezone exclusively
4. **Data Deduplication:** Ensure Settings weight and Calendar weight don't create duplicate graph points
5. **Card Click Targets:** Make entire cards clickable, not just buttons within cards
6. **Modal Pre-filling:** When opening edit modals from Calendar, pre-fill with date and existing data
7. **Real-time Updates:** Changes in Settings should immediately reflect in Results calculations
8. **State Persistence:** Save to localStorage on every state change
9. **ID Generation:** Use unique IDs for shots and side effects (timestamp + random string)
10. **Visual Feedback:** Hover states, loading states, success confirmations for all interactions

## Sample Data (for testing)

Include mock data generator or seed data:
- 10-15 shots over past month
- Daily health inputs for last 2 weeks
- 5-6 side effect entries
- Complete settings configuration
- This ensures all features are immediately visible

---

Build this as a complete, production-ready application with clean code, proper TypeScript types, and a polished UI that matches the premium medical/fitness aesthetic described.

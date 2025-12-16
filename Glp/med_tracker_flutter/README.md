# Med Tracker Flutter

A Flutter rebuild of the Med Tracker experience originally produced with Figma
Make (React + TypeScript). The app mirrors the mobile-first 448px layout,
feature set, and premium aesthetic described in `src/APP_SPECIFICATION.md`.

## Highlights
- Five primary screens with bottom navigation: Summary, History, Calendar,
  Results, and Settings.
- Local persistence via `SharedPreferences` with seeded sample data on first
  launch for immediate visual feedback.
- Rich interactions including shot logging/editing, health inputs, side effect
  tracking, analytics, and settings management.
- Consistent design language using custom theme helpers and reusable modal
  sheets for data entry.

## Project Structure
```
med_tracker_flutter/
├── lib/
│   ├── main.dart                 # Entry point + navigation scaffold
│   ├── theme.dart                # Shared colors + theme helpers
│   ├── models/                   # Data classes (shots, health, settings...)
│   ├── state/                    # ChangeNotifier controller + derived logic
│   ├── services/                 # Persistence layer (SharedPreferences)
│   ├── screens/                  # UI for Summary/History/Calendar/Results/Settings
│   └── widgets/modal_forms/      # Bottom sheet forms for CRUD workflows
├── pubspec.yaml
├── analysis_options.yaml
└── README.md (this file)
```

## Getting Started
1. Ensure Flutter 3.24+ is installed and available on your PATH.
2. From the repo root, fetch dependencies:
   ```bash
   cd med_tracker_flutter
   flutter pub get
   ```
3. Run the app on any emulator or device:
   ```bash
   flutter run
   ```

On first launch the controller seeds mock data so every screen displays
meaningful content. Use the Settings screen to export/import state or reset to
sample data.

## Testing
Use Flutter's built-in test runner (placeholder until widget tests are added):
```bash
flutter test
```

## Notes
- SharedPreferences persistence is scoped to a single JSON blob (`med_tracker_state_v1`).
- Timezone-sensitive data uses local `DateTime` construction to avoid UTC drift.
- Charts rely on `fl_chart`, and the calendar uses `table_calendar`.
- When editing code, keep all content within the 448px centered column to honor
the mobile-first fixed-width design language.

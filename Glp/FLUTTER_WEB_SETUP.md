# Flutter Web Development - Real-time Build Guide

## Quick Start for Real-time Development

Once Flutter is installed, you can run your Flutter app in web mode with hot reload using:

### Option 1: Web Server (Recommended for Cursor Web)
```bash
flutter run -d web-server --web-port=8080
```
This starts a local web server on port 8080. You can access it at `http://localhost:8080` and see changes in real-time.

### Option 2: Chrome Browser
```bash
flutter run -d chrome
```
This opens Chrome automatically with hot reload enabled.

### Option 3: Custom Port
```bash
flutter run -d web-server --web-port=3000
```
Use any port you prefer (e.g., 3000, 5000, etc.)

## Hot Reload Commands

While the app is running, you can:
- Press `r` in the terminal - **Hot Reload** (fast, preserves state)
- Press `R` in the terminal - **Hot Restart** (full restart, resets state)
- Press `q` - Quit the app

## Setting Up Flutter

### 1. Install Flutter
```bash
# Download Flutter SDK
git clone https://github.com/flutter/flutter.git -b stable
export PATH="$PATH:`pwd`/flutter/bin"

# Or use snap (Linux)
sudo snap install flutter --classic
```

### 2. Enable Web Support
```bash
flutter config --enable-web
flutter doctor
```

### 3. Create Flutter Project (if starting fresh)
```bash
flutter create my_app
cd my_app
flutter run -d web-server
```

## For Your Current Project

Since you're rebuilding an existing React app:

1. **Initialize Flutter in your workspace:**
   ```bash
   flutter create --platforms=web .
   ```

2. **Run with hot reload:**
   ```bash
   flutter run -d web-server --web-port=8080
   ```

3. **Development workflow:**
   - Edit your Dart files in `lib/`
   - Save changes
   - Press `r` in terminal for hot reload
   - See changes instantly in browser

## Advanced: Watch Mode

For automatic hot reload on file changes, you can use:
```bash
flutter run -d web-server --web-port=8080 --hot
```

## Troubleshooting

- **Port already in use:** Change the port with `--web-port=XXXX`
- **Hot reload not working:** Try hot restart with `R` instead
- **Build errors:** Run `flutter clean` then `flutter pub get`

## Integration with Cursor Web

Since you're using Cursor Web, the `web-server` option is ideal because:
- It runs a local server you can access via browser
- Hot reload works seamlessly
- No need for browser automation
- Works well in remote development environments

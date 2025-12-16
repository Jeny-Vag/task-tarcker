import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';

import '../models/app_state.dart';

class StorageService {
  static const _stateKey = 'med_tracker_state_v1';

  Future<void> saveState(AppState state) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_stateKey, jsonEncode(state.toJson()));
  }

  Future<AppState?> loadState() async {
    final prefs = await SharedPreferences.getInstance();
    final payload = prefs.getString(_stateKey);
    if (payload == null) return null;
    final json = jsonDecode(payload) as Map<String, dynamic>;
    return AppState.fromJson(json);
  }

  Future<void> clear() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_stateKey);
  }
}

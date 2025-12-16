import 'dart:math';

import 'package:collection/collection.dart';
import 'package:flutter/foundation.dart';
import 'package:intl/intl.dart';

import '../models/app_state.dart';
import '../models/health_entry.dart';
import '../models/settings.dart';
import '../models/shot.dart';
import '../models/side_effect.dart';
import '../models/weight_point.dart';
import '../services/storage_service.dart';

class AppStateController extends ChangeNotifier {
  AppStateController(this._storageService);

  final StorageService _storageService;
  AppState _state = AppState.empty();
  bool _initialized = false;

  bool get isInitialized => _initialized;
  AppState get state => _state;

  Future<void> initialize() async {
    final stored = await _storageService.loadState();
    if (stored != null) {
      _state = stored;
    } else {
      _state = AppState.empty();
    }
    _initialized = true;
    notifyListeners();
  }

  Future<void> resetWithSeed() async {
    _state = AppState.seed();
    await _persist();
    notifyListeners();
  }

  List<Shot> get shots => List.unmodifiable(_state.shots);
  List<DailyHealthEntry> get healthEntries =>
      List.unmodifiable(_state.healthEntries);
  List<SideEffectEntry> get sideEffects =>
      List.unmodifiable(_state.sideEffects);
  AppSettings get settings => _state.settings;

  double get totalDosageTaken =>
      _state.shots.fold(0, (sum, shot) => sum + shot.dosage);

  double get currentMedicationLevel {
    final vialSize = _state.settings.vialSize ?? 0;
    return (vialSize - totalDosageTaken).clamp(0, double.infinity).toDouble();
  }

  DateTime? get nextDoseDate {
    if (_state.shots.isEmpty || (_state.settings.frequency ?? 0) == 0) {
      return null;
    }
    final lastShot = _state.shots
        .reduce((curr, next) => curr.dateTime.isAfter(next.dateTime) ? curr : next);
    return lastShot.dateTime
        .add(Duration(days: _state.settings.frequency ?? 0));
  }

  int? get daysUntilNextDose {
    final nextDate = nextDoseDate;
    if (nextDate == null) return null;
    return nextDate.difference(DateTime.now()).inDays;
  }

  Future<void> addShot({
    required DateTime date,
    required double dosage,
    required String site,
    String? notes,
  }) async {
    final shot = Shot(
      id: _generateId('shot'),
      dateTime: date,
      dosage: dosage,
      site: site,
      notes: notes,
    );
    final shots = [..._state.shots, shot]
      ..sort((a, b) => b.dateTime.compareTo(a.dateTime));
    _state = _state.copyWith(shots: shots);
    await _persist();
    notifyListeners();
  }

  Future<void> updateShot(Shot updated) async {
    final shots = _state.shots
        .map((shot) => shot.id == updated.id ? updated : shot)
        .toList()
      ..sort((a, b) => b.dateTime.compareTo(a.dateTime));
    _state = _state.copyWith(shots: shots);
    await _persist();
    notifyListeners();
  }

  Future<void> deleteShot(String id) async {
    final shots = _state.shots.where((shot) => shot.id != id).toList();
    _state = _state.copyWith(shots: shots);
    await _persist();
    notifyListeners();
  }

  Future<void> logHealthEntry(DailyHealthEntry entry) async {
    final others = _state.healthEntries
        .where((existing) => existing.dateKey != entry.dateKey)
        .toList();
    final entries = [...others, entry]
      ..sort((a, b) => b.date.compareTo(a.date));
    _state = _state.copyWith(healthEntries: entries);
    await _persist();
    notifyListeners();
  }

  Future<void> deleteHealthEntryByDate(String dateKey) async {
    final entries =
        _state.healthEntries.where((entry) => entry.dateKey != dateKey).toList();
    _state = _state.copyWith(healthEntries: entries);
    await _persist();
    notifyListeners();
  }

  Future<void> logSideEffect(SideEffectEntry entry) async {
    final entries = [..._state.sideEffects, entry]
      ..sort((a, b) => b.timestamp.compareTo(a.timestamp));
    _state = _state.copyWith(sideEffects: entries);
    await _persist();
    notifyListeners();
  }

  Future<void> updateSideEffect(SideEffectEntry entry) async {
    final entries = _state.sideEffects
        .map((item) => item.id == entry.id ? entry : item)
        .toList()
      ..sort((a, b) => b.timestamp.compareTo(a.timestamp));
    _state = _state.copyWith(sideEffects: entries);
    await _persist();
    notifyListeners();
  }

  Future<void> deleteSideEffect(String id) async {
    final entries = _state.sideEffects.where((item) => item.id != id).toList();
    _state = _state.copyWith(sideEffects: entries);
    await _persist();
    notifyListeners();
  }

  Future<void> updateSettings(AppSettings settings) async {
    _state = _state.copyWith(settings: settings);
    await _persist();
    notifyListeners();
  }

  List<DailyHealthEntry> get healthEntriesSorted {
    final items = [..._state.healthEntries]
      ..sort((a, b) => a.date.compareTo(b.date));
    return items;
  }

  double? get latestWeight {
    if (_state.healthEntries.isNotEmpty) {
      return _state.healthEntries
          .reduce((a, b) => a.date.isAfter(b.date) ? a : b)
          .weight;
    }
    return _state.settings.startingWeight;
  }

  List<WeightPoint> get weightSeries {
    final points = <WeightPoint>[];
    final startingWeight = settings.startingWeight;
    final startingDate = settings.startingDate;
    if (startingWeight != null && startingDate != null) {
      points.add(WeightPoint(date: startingDate, weight: startingWeight));
    }

    for (final entry in _state.healthEntries) {
      if (entry.weight == null) continue;
      if (startingDate != null &&
          DateFormat('yyyy-MM-dd').format(startingDate) == entry.dateKey &&
          points.isNotEmpty) {
        points.removeWhere(
          (point) => DateFormat('yyyy-MM-dd').format(point.date) == entry.dateKey,
        );
      }
      points.add(WeightPoint(date: entry.date, weight: entry.weight!));
    }

    points.sort((a, b) => a.date.compareTo(b.date));
    return points;
  }

  Map<String, dynamic> computeMetrics() {
    final totalShots = _state.shots.length;
    final averageDosage =
        totalShots == 0 ? 0 : totalDosageTaken / totalShots.toDouble();
    final siteCounts = <String, int>{};
    for (final shot in _state.shots) {
      siteCounts.update(shot.site, (value) => value + 1, ifAbsent: () => 1);
    }
    final mostCommonSite = siteCounts.entries.isEmpty
        ? null
        : siteCounts.entries
            .reduce((a, b) => a.value > b.value ? a : b)
            .key;

    double? latestWeightValue = latestWeight;
    double? startingWeight = settings.startingWeight;
    final weightChange = (latestWeightValue != null && startingWeight != null)
        ? latestWeightValue - startingWeight
        : null;

    final streak = _calculateCurrentStreak();
    final projectedRefill = _calculateProjectedRefillDate();

    return {
      'totalShots': totalShots,
      'averageDosage': averageDosage,
      'mostCommonSite': mostCommonSite,
      'streak': streak,
      'currentMedicationLevel': currentMedicationLevel,
      'weightChange': weightChange,
      'projectedRefill': projectedRefill,
    };
  }

  int _calculateCurrentStreak() {
    if (_state.shots.isEmpty) return 0;
    final frequency = settings.frequency ?? 0;
    if (frequency == 0) return 0;
    final sorted = [..._state.shots]
      ..sort((a, b) => b.dateTime.compareTo(a.dateTime));
    int streak = 1;
    for (var i = 0; i < sorted.length - 1; i++) {
      final gap = sorted[i].dateTime.difference(sorted[i + 1].dateTime).inDays;
      if (gap <= frequency + 1) {
        streak += 1;
      } else {
        break;
      }
    }
    return streak;
  }

  DateTime? _calculateProjectedRefillDate() {
    final frequency = settings.frequency;
    final defaultDosage = settings.defaultDosage;
    if (frequency == null || frequency == 0 || defaultDosage == null) {
      return null;
    }
    final remaining = currentMedicationLevel;
    if (remaining <= 0) return DateTime.now();
    final dosesLeft = remaining / defaultDosage;
    final daysLeft = (dosesLeft * frequency).round();
    return DateTime.now().add(Duration(days: daysLeft));
  }

  List<Shot> shotsForDate(DateTime date) {
    final dateKey = DateFormat('yyyy-MM-dd').format(date);
    return _state.shots
        .where((shot) => shot.dateKey == dateKey)
        .toList()
      ..sort((a, b) => a.dateTime.compareTo(b.dateTime));
  }

  DailyHealthEntry? healthForDate(DateTime date) {
    final dateKey = DateFormat('yyyy-MM-dd').format(date);
    return _state.healthEntries
        .firstWhereOrNull((entry) => entry.dateKey == dateKey);
  }

  List<SideEffectEntry> sideEffectsForDate(DateTime date) {
    final dateKey = DateFormat('yyyy-MM-dd').format(date);
    return _state.sideEffects
        .where((entry) => entry.dateKey == dateKey)
        .toList()
      ..sort((a, b) => a.timestamp.compareTo(b.timestamp));
  }

  String _generateId(String prefix) {
    final random = Random();
    final value = random.nextInt(1 << 32).toRadixString(16);
    return '$prefix-${DateTime.now().millisecondsSinceEpoch}-$value';
  }

  Future<void> _persist() => _storageService.saveState(_state);
}

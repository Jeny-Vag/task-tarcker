import 'dart:math';

import 'health_entry.dart';
import 'settings.dart';
import 'shot.dart';
import 'side_effect.dart';

class AppState {
  const AppState({
    required this.shots,
    required this.healthEntries,
    required this.sideEffects,
    required this.settings,
  });

  final List<Shot> shots;
  final List<DailyHealthEntry> healthEntries;
  final List<SideEffectEntry> sideEffects;
  final AppSettings settings;

  AppState copyWith({
    List<Shot>? shots,
    List<DailyHealthEntry>? healthEntries,
    List<SideEffectEntry>? sideEffects,
    AppSettings? settings,
  }) {
    return AppState(
      shots: shots ?? this.shots,
      healthEntries: healthEntries ?? this.healthEntries,
      sideEffects: sideEffects ?? this.sideEffects,
      settings: settings ?? this.settings,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'shots': shots.map((s) => s.toJson()).toList(),
      'healthEntries': healthEntries.map((e) => e.toJson()).toList(),
      'sideEffects': sideEffects.map((e) => e.toJson()).toList(),
      'settings': settings.toJson(),
    };
  }

  factory AppState.fromJson(Map<String, dynamic> json) {
    return AppState(
      shots: ((json['shots'] as List?) ?? [])
          .map((item) => Shot.fromJson(item as Map<String, dynamic>))
          .toList(),
      healthEntries: ((json['healthEntries'] as List?) ?? [])
          .map(
            (item) => DailyHealthEntry.fromJson(item as Map<String, dynamic>),
          )
          .toList(),
      sideEffects: ((json['sideEffects'] as List?) ?? [])
          .map(
            (item) => SideEffectEntry.fromJson(item as Map<String, dynamic>),
          )
          .toList(),
      settings: json['settings'] != null
          ? AppSettings.fromJson(json['settings'] as Map<String, dynamic>)
          : AppSettings.empty,
    );
  }

  static AppState empty() {
    return AppState(
      shots: [],
      healthEntries: [],
      sideEffects: [],
      settings: AppSettings.empty,
    );
  }

  static AppState seed() {
    final now = DateTime.now();
    final random = Random(42);
    final settings = AppSettings(
      startingWeight: 210,
      startingDate: now.subtract(const Duration(days: 60)),
      targetWeight: 185,
      medicationName: 'Semaglutide',
      defaultDosage: 1.5,
      frequency: 7,
      vialSize: 25,
    );

    final shots = List<Shot>.generate(12, (index) {
      final date = now.subtract(Duration(days: index * 3 + 1));
      return Shot(
        id: 'shot-${index + 1}',
        dateTime: date,
        dosage: 1.5,
        site: index % 2 == 0 ? 'Thigh' : 'Stomach',
        notes: index.isEven ? 'Felt fine' : 'Minor soreness',
      );
    }).toList();

    final healthEntries = List<DailyHealthEntry>.generate(16, (index) {
      final date = now.subtract(Duration(days: index));
      return DailyHealthEntry(
        date: date,
        weight: 210 - index * 0.4,
        calories: 2000 - index * 15,
        protein: 150 - index,
        water: 90 + index,
      );
    });

    final sideEffects = List<SideEffectEntry>.generate(5, (index) {
      final date = now.subtract(Duration(days: index * 4));
      return SideEffectEntry(
        id: 'side-${index + 1}',
        date: date,
        type: ['Headache', 'Nausea', 'Fatigue'][index % 3],
        severity: 1 + random.nextInt(3),
        notes: 'Resolved after hydration',
        timestamp: date.add(const Duration(hours: 10)),
      );
    });

    return AppState(
      shots: shots,
      healthEntries: healthEntries,
      sideEffects: sideEffects,
      settings: settings,
    );
  }
}

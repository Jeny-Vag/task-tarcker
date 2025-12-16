import 'package:intl/intl.dart';

class DailyHealthEntry {
  DailyHealthEntry({
    required this.date,
    this.weight,
    this.calories,
    this.protein,
    this.water,
  });

  final DateTime date;
  final double? weight;
  final int? calories;
  final int? protein;
  final int? water;

  String get dateKey => DateFormat('yyyy-MM-dd').format(date);
  bool get hasData =>
      weight != null || calories != null || protein != null || water != null;

  DailyHealthEntry copyWith({
    DateTime? date,
    double? weight,
    int? calories,
    int? protein,
    int? water,
  }) {
    return DailyHealthEntry(
      date: date ?? this.date,
      weight: weight ?? this.weight,
      calories: calories ?? this.calories,
      protein: protein ?? this.protein,
      water: water ?? this.water,
    );
  }

  factory DailyHealthEntry.fromJson(Map<String, dynamic> json) {
    return DailyHealthEntry(
      date: DateTime.parse(json['date'] as String).toLocal(),
      weight: (json['weight'] as num?)?.toDouble(),
      calories: json['calories'] as int?,
      protein: json['protein'] as int?,
      water: json['water'] as int?,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'date': date.toIso8601String(),
      'weight': weight,
      'calories': calories,
      'protein': protein,
      'water': water,
    };
  }
}

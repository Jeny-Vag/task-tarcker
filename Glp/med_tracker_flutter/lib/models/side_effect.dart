import 'package:intl/intl.dart';

class SideEffectEntry {
  SideEffectEntry({
    required this.id,
    required this.date,
    required this.type,
    required this.severity,
    this.notes,
    required this.timestamp,
  });

  final String id;
  final DateTime date;
  final String type;
  final int severity;
  final String? notes;
  final DateTime timestamp;

  String get dateKey => DateFormat('yyyy-MM-dd').format(date);

  SideEffectEntry copyWith({
    String? id,
    DateTime? date,
    String? type,
    int? severity,
    String? notes,
    DateTime? timestamp,
  }) {
    return SideEffectEntry(
      id: id ?? this.id,
      date: date ?? this.date,
      type: type ?? this.type,
      severity: severity ?? this.severity,
      notes: notes ?? this.notes,
      timestamp: timestamp ?? this.timestamp,
    );
  }

  factory SideEffectEntry.fromJson(Map<String, dynamic> json) {
    return SideEffectEntry(
      id: json['id'] as String,
      date: DateTime.parse(json['date'] as String).toLocal(),
      type: json['type'] as String,
      severity: json['severity'] as int,
      notes: json['notes'] as String?,
      timestamp: DateTime.parse(json['timestamp'] as String).toLocal(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'date': date.toIso8601String(),
      'type': type,
      'severity': severity,
      'notes': notes,
      'timestamp': timestamp.toIso8601String(),
    };
  }
}

import 'package:intl/intl.dart';

class Shot {
  Shot({
    required this.id,
    required this.dateTime,
    required this.dosage,
    required this.site,
    this.notes,
  });

  final String id;
  final DateTime dateTime;
  final double dosage;
  final String site;
  final String? notes;

  String get dateKey => DateFormat('yyyy-MM-dd').format(dateTime);
  String get timeLabel => DateFormat('HH:mm').format(dateTime);

  Shot copyWith({
    String? id,
    DateTime? dateTime,
    double? dosage,
    String? site,
    String? notes,
  }) {
    return Shot(
      id: id ?? this.id,
      dateTime: dateTime ?? this.dateTime,
      dosage: dosage ?? this.dosage,
      site: site ?? this.site,
      notes: notes ?? this.notes,
    );
  }

  factory Shot.fromJson(Map<String, dynamic> json) {
    return Shot(
      id: json['id'] as String,
      dateTime: DateTime.parse(json['dateTime'] as String).toLocal(),
      dosage: (json['dosage'] as num).toDouble(),
      site: json['site'] as String,
      notes: json['notes'] as String?,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'dateTime': dateTime.toIso8601String(),
      'dosage': dosage,
      'site': site,
      'notes': notes,
    };
  }
}

class AppSettings {
  const AppSettings({
    this.startingWeight,
    this.startingDate,
    this.targetWeight,
    this.medicationName,
    this.defaultDosage,
    this.frequency,
    this.vialSize,
  });

  final double? startingWeight;
  final DateTime? startingDate;
  final double? targetWeight;
  final String? medicationName;
  final double? defaultDosage;
  final int? frequency;
  final double? vialSize;

  AppSettings copyWith({
    double? startingWeight,
    DateTime? startingDate,
    double? targetWeight,
    String? medicationName,
    double? defaultDosage,
    int? frequency,
    double? vialSize,
  }) {
    return AppSettings(
      startingWeight: startingWeight ?? this.startingWeight,
      startingDate: startingDate ?? this.startingDate,
      targetWeight: targetWeight ?? this.targetWeight,
      medicationName: medicationName ?? this.medicationName,
      defaultDosage: defaultDosage ?? this.defaultDosage,
      frequency: frequency ?? this.frequency,
      vialSize: vialSize ?? this.vialSize,
    );
  }

  factory AppSettings.fromJson(Map<String, dynamic> json) {
    return AppSettings(
      startingWeight: (json['startingWeight'] as num?)?.toDouble(),
      startingDate: json['startingDate'] != null
          ? DateTime.parse(json['startingDate'] as String).toLocal()
          : null,
      targetWeight: (json['targetWeight'] as num?)?.toDouble(),
      medicationName: json['medicationName'] as String?,
      defaultDosage: (json['defaultDosage'] as num?)?.toDouble(),
      frequency: json['frequency'] as int?,
      vialSize: (json['vialSize'] as num?)?.toDouble(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'startingWeight': startingWeight,
      'startingDate': startingDate?.toIso8601String(),
      'targetWeight': targetWeight,
      'medicationName': medicationName,
      'defaultDosage': defaultDosage,
      'frequency': frequency,
      'vialSize': vialSize,
    };
  }

  static const empty = AppSettings();
}

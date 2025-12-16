import 'package:flutter/material.dart';
import '../theme.dart';
import 'package:intl/intl.dart';

class TodaysInputs extends StatelessWidget {
  const TodaysInputs({
    super.key,
    required this.onClick,
    this.weight,
    this.calories,
    this.protein,
    this.water,
  });

  final VoidCallback onClick;
  final double? weight;
  final double? calories;
  final double? protein;
  final double? water;

  @override
  Widget build(BuildContext context) {
    final today = DateTime.now();
    final formattedDate = DateFormat('EEE, MMM d').format(today);

    final inputs = [
      _InputItem(
        icon: Icons.monitor_weight,
        label: 'Weight',
        value: weight != null ? weight!.toStringAsFixed(1) : '—',
        unit: 'kg',
        color: AppColors.cyan,
      ),
      _InputItem(
        icon: Icons.local_fire_department,
        label: 'Calories',
        value: calories != null ? calories!.toStringAsFixed(0) : '—',
        unit: 'kcal',
        color: AppColors.orange,
      ),
      _InputItem(
        icon: Icons.restaurant,
        label: 'Protein',
        value: protein != null ? protein!.toStringAsFixed(0) : '—',
        unit: 'g',
        color: AppColors.green,
      ),
      _InputItem(
        icon: Icons.water_drop,
        label: 'Water',
        value: water != null ? water!.toStringAsFixed(0) : '—',
        unit: 'ml',
        color: AppColors.blue,
      ),
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          crossAxisAlignment: CrossAxisAlignment.baseline,
          textBaseline: TextBaseline.alphabetic,
          children: [
            Text(
              'Today',
              style: TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w600,
                color: AppColors.charcoal,
                letterSpacing: -0.01,
              ),
            ),
            Text(
              formattedDate,
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w500,
                color: AppColors.slate,
                letterSpacing: -0.01,
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        InkWell(
          onTap: onClick,
          borderRadius: BorderRadius.circular(20),
          child: Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(20),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withOpacity(0.08),
                  blurRadius: 3,
                  offset: const Offset(0, 1),
                ),
              ],
              border: Border.all(
                color: Colors.black.withOpacity(0.06),
                width: 1,
              ),
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: inputs
                  .map((input) => Padding(
                        padding: const EdgeInsets.only(bottom: 6),
                        child: _InputRow(item: input),
                      ))
                  .toList(),
            ),
          ),
        ),
      ],
    );
  }
}

class _InputItem {
  final IconData icon;
  final String label;
  final String value;
  final String unit;
  final Color color;

  _InputItem({
    required this.icon,
    required this.label,
    required this.value,
    required this.unit,
    required this.color,
  });
}

class _InputRow extends StatelessWidget {
  const _InputRow({required this.item});

  final _InputItem item;

  @override
  Widget build(BuildContext context) {
    final isEmpty = item.value == '—';
    return Container(
      padding: const EdgeInsets.all(8),
      decoration: BoxDecoration(
        color: AppColors.cardBackground,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: Colors.black.withOpacity(0.04),
          width: 1,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(item.icon, size: 12, color: item.color),
              const SizedBox(width: 4),
              Text(
                item.label,
                style: TextStyle(
                  fontSize: 10,
                  fontWeight: FontWeight.w500,
                  color: AppColors.slate,
                  letterSpacing: -0.01,
                ),
              ),
            ],
          ),
          const SizedBox(height: 4),
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text(
                item.value,
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: isEmpty ? AppColors.slateLight : AppColors.charcoal,
                  letterSpacing: -0.01,
                ),
              ),
              if (!isEmpty) ...[
                const SizedBox(width: 4),
                Text(
                  item.unit,
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.w400,
                    color: AppColors.slateLight,
                    letterSpacing: -0.01,
                  ),
                ),
              ],
            ],
          ),
        ],
      ),
    );
  }
}

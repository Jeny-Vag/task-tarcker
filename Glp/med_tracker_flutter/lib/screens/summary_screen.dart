import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../models/health_entry.dart';
import '../models/shot.dart';
import '../state/app_state_controller.dart';
import '../theme.dart';
import '../widgets/modal_forms/add_shot_form.dart';
import '../widgets/modal_forms/health_data_form.dart';
import '../widgets/header_widget.dart';
import '../widgets/stat_card.dart';
import '../widgets/next_shot_ring.dart';
import '../widgets/todays_inputs.dart';
import '../widgets/date_header.dart';

class SummaryScreen extends StatelessWidget {
  const SummaryScreen({super.key});

  void _openAddShot(BuildContext context, [Shot? shot]) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => Padding(
        padding: EdgeInsets.only(
          bottom: MediaQuery.of(context).viewInsets.bottom,
        ),
        child: AddShotSheet(initial: shot),
      ),
    );
  }

  void _openHealthSheet(BuildContext context, DailyHealthEntry? entry) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => Padding(
        padding: EdgeInsets.only(
          bottom: MediaQuery.of(context).viewInsets.bottom,
        ),
        child: HealthDataSheet(initial: entry),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<AppStateController>(
      builder: (context, controller, _) {
        final today = DateTime.now();
        final health = controller.healthForDate(today);
        final shots = controller.shots;
        final totalShots = shots.length;
        final lastShot = shots.isNotEmpty ? shots.first : null;
        final lastShotDate = lastShot?.dateTime;
        final daysBetweenShots = controller.settings.frequency ?? 7;
        final lastDose = lastShot != null
            ? '${lastShot.dosage.toStringAsFixed(1)} mg'
            : '--';

        // Calculate days ago
        String daysAgoText = 'No shots yet';
        if (lastShotDate != null) {
          final diff = today.difference(lastShotDate).inDays;
          if (diff == 0) {
            daysAgoText = 'Today';
          } else if (diff == 1) {
            daysAgoText = '1 day ago';
          } else {
            daysAgoText = '$diff days ago';
          }
        }

        // Calculate weekly shots
        final weekAgo = today.subtract(const Duration(days: 7));
        final weeklyShots = shots
            .where((s) => s.dateTime.isAfter(weekAgo))
            .length;
        final weeklyText = weeklyShots > 0 ? '+${weeklyShots > 2 ? 2 : weeklyShots} this week' : '';

        return Scaffold(
          backgroundColor: AppColors.background,
          body: SafeArea(
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 448),
                child: SingleChildScrollView(
                  padding: EdgeInsets.zero,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      HeaderWidget(
                        onAddShotClick: () => _openAddShot(context),
                      ),
                      const DateHeader(),
                      // Stat Cards
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        child: Row(
                          children: [
                            Expanded(
                              child: StatCard(
                                icon: Icons.trending_up,
                                label: 'Shots Taken',
                                value: totalShots.toString(),
                                subtext: weeklyText,
                                color: AppColors.cyan,
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: StatCard(
                                icon: Icons.calendar_today,
                                label: 'Last Dose',
                                value: lastDose,
                                subtext: daysAgoText,
                                color: AppColors.green,
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: StatCard(
                                icon: Icons.fitness_center,
                                label: 'Est. Level',
                                value: '265mg',
                                subtext: '',
                                color: AppColors.blue,
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(height: 16),
                      // Medication Chart Placeholder
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        child: _MedicationChartPlaceholder(),
                      ),
                      const SizedBox(height: 16),
                      // Next Shot Ring and Today's Inputs
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Expanded(
                              flex: 3,
                              child: NextShotRing(
                                lastShotDate: lastShotDate,
                                daysBetweenShots: daysBetweenShots,
                                onAddShotClick: () => _openAddShot(context),
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              flex: 2,
                              child: TodaysInputs(
                                onClick: () => _openHealthSheet(context, health),
                                weight: health?.weight,
                                calories: health?.calories?.toDouble(),
                                protein: health?.protein?.toDouble(),
                                water: health?.water?.toDouble(),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(height: 16),
                      // Results Grid
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        child: _ResultsGridPlaceholder(
                          todaysWeight: health?.weight,
                          settings: controller.settings,
                        ),
                      ),
                      const SizedBox(height: 100), // Bottom padding for nav bar
                    ],
                  ),
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}

class _MedicationChartPlaceholder extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'Medication Levels',
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w600,
                color: AppColors.charcoal,
                letterSpacing: -0.01,
              ),
            ),
            Container(
              padding: const EdgeInsets.all(4),
              decoration: BoxDecoration(
                color: AppColors.cardBackground,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(
                  color: Colors.black.withOpacity(0.06),
                  width: 1,
                ),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: ['1W', '1M', '3M', '6M', '1Y']
                    .map((period) => Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 10,
                            vertical: 4,
                          ),
                          decoration: BoxDecoration(
                            color: period == '1M'
                                ? AppColors.cyan.withOpacity(0.1)
                                : Colors.transparent,
                            borderRadius: BorderRadius.circular(12),
                            border: period == '1M'
                                ? Border.all(
                                    color: AppColors.cyan.withOpacity(0.2),
                                    width: 1,
                                  )
                                : null,
                          ),
                          child: Text(
                            period,
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: period == '1M' ? FontWeight.w500 : FontWeight.w400,
                              color: period == '1M' ? AppColors.cyanLight : AppColors.slateLight,
                              letterSpacing: -0.01,
                            ),
                          ),
                        ))
                    .toList(),
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        Container(
          padding: const EdgeInsets.all(12),
          height: 200,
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
          child: Center(
            child: Text(
              'Chart Placeholder',
              style: TextStyle(
                color: AppColors.slateLight,
                fontSize: 14,
              ),
            ),
          ),
        ),
      ],
    );
  }
}

class _ResultsGridPlaceholder extends StatelessWidget {
  const _ResultsGridPlaceholder({
    this.todaysWeight,
    required this.settings,
  });

  final double? todaysWeight;
  final dynamic settings;

  @override
  Widget build(BuildContext context) {
    final results = [
      _ResultItem(
        icon: Icons.trending_up,
        label: 'Total change',
        value: '0,0',
        unit: 'kg',
        color: AppColors.cyan,
      ),
      _ResultItem(
        icon: Icons.fitness_center,
        label: 'Current BMI',
        value: '0,0',
        unit: '',
        color: AppColors.blue,
      ),
      _ResultItem(
        icon: Icons.monitor_weight,
        label: 'Weight',
        value: todaysWeight != null ? todaysWeight!.toStringAsFixed(1) : '0,0',
        unit: 'kg',
        color: AppColors.green,
      ),
      _ResultItem(
        icon: Icons.percent,
        label: 'Percent',
        value: '0,0',
        unit: '%',
        color: AppColors.orange,
      ),
      _ResultItem(
        icon: Icons.calendar_today,
        label: 'Weekly avg',
        value: '0,0',
        unit: 'kg/wk',
        color: const Color(0xFFF97316),
      ),
      _ResultItem(
        icon: Icons.track_changes,
        label: 'To goal',
        value: '0,0',
        unit: 'kg',
        color: const Color(0xFF8B5CF6),
      ),
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Results',
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w600,
            color: AppColors.charcoal,
            letterSpacing: -0.01,
          ),
        ),
        const SizedBox(height: 12),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 3,
            childAspectRatio: 0.85,
            crossAxisSpacing: 8,
            mainAxisSpacing: 8,
          ),
          itemCount: results.length,
          itemBuilder: (context, index) {
            final result = results[index];
            return Container(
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
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    width: 32,
                    height: 32,
                    decoration: BoxDecoration(
                      color: result.color.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(
                        color: result.color.withOpacity(0.2),
                        width: 1,
                      ),
                    ),
                    child: Icon(result.icon, size: 16, color: result.color),
                  ),
                  const SizedBox(height: 8),
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.baseline,
                    textBaseline: TextBaseline.alphabetic,
                    children: [
                      Text(
                        result.value,
                        style: TextStyle(
                          fontSize: 18,
                          fontWeight: FontWeight.w600,
                          color: AppColors.charcoal,
                          letterSpacing: -0.02,
                        ),
                      ),
                      if (result.unit.isNotEmpty) ...[
                        const SizedBox(width: 4),
                        Text(
                          result.unit,
                          style: TextStyle(
                            fontSize: 11,
                            fontWeight: FontWeight.w400,
                            color: AppColors.slateLight,
                          ),
                        ),
                      ],
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(
                    result.label,
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w500,
                      color: AppColors.slate,
                      letterSpacing: -0.01,
                    ),
                  ),
                ],
              ),
            );
          },
        ),
      ],
    );
  }
}

class _ResultItem {
  final IconData icon;
  final String label;
  final String value;
  final String unit;
  final Color color;

  _ResultItem({
    required this.icon,
    required this.label,
    required this.value,
    required this.unit,
    required this.color,
  });
}

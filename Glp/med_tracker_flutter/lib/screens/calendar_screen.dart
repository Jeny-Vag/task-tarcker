import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:table_calendar/table_calendar.dart';

import '../models/health_entry.dart';
import '../models/shot.dart';
import '../models/side_effect.dart';
import '../state/app_state_controller.dart';
import '../theme.dart';
import '../widgets/modal_forms/add_shot_form.dart';
import '../widgets/modal_forms/health_data_form.dart';
import '../widgets/modal_forms/side_effect_form.dart';

class CalendarScreen extends StatefulWidget {
  const CalendarScreen({super.key});

  @override
  State<CalendarScreen> createState() => _CalendarScreenState();
}

class _CalendarScreenState extends State<CalendarScreen> {
  DateTime _focused = DateTime.now();
  DateTime _selected = DateTime.now();

  void _openAddShot(BuildContext context, [Shot? shot]) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      builder: (_) => Padding(
        padding: EdgeInsets.only(bottom: MediaQuery.of(context).viewInsets.bottom),
        child: AddShotSheet(initial: shot),
      ),
    );
  }

  void _openHealth(BuildContext context, DailyHealthEntry? entry) {
    final initial = entry ?? DailyHealthEntry(date: _selected);
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      builder: (_) => Padding(
        padding: EdgeInsets.only(bottom: MediaQuery.of(context).viewInsets.bottom),
        child: HealthDataSheet(initial: initial),
      ),
    );
  }

  void _openSideEffect(BuildContext context, {SideEffectEntry? entry}) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      builder: (_) => Padding(
        padding: EdgeInsets.only(bottom: MediaQuery.of(context).viewInsets.bottom),
        child: SideEffectSheet(
          date: _selected,
          initial: entry,
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<AppStateController>(
      builder: (context, controller, _) {
        final shots = controller.shotsForDate(_selected);
        final health = controller.healthForDate(_selected);
        final sideEffects = controller.sideEffectsForDate(_selected);

        return Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 448),
            child: SingleChildScrollView(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
              child: Column(
                children: [
                  TableCalendar(
                    firstDay: DateTime(2020),
                    lastDay: DateTime(2100),
                    focusedDay: _focused,
                    currentDay: DateTime.now(),
                    startingDayOfWeek: StartingDayOfWeek.sunday,
                    selectedDayPredicate: (day) => isSameDay(day, _selected),
                    onDaySelected: (selectedDay, focusedDay) {
                      setState(() {
                        _selected = selectedDay;
                        _focused = focusedDay;
                      });
                    },
                    onPageChanged: (focusedDay) => _focused = focusedDay,
                    calendarStyle: CalendarStyle(
                      todayDecoration: BoxDecoration(
                        color: AppColors.cyan.withOpacity(0.4),
                        shape: BoxShape.circle,
                      ),
                      selectedDecoration: const BoxDecoration(
                        color: AppColors.cyan,
                        shape: BoxShape.circle,
                      ),
                      markersAutoAligned: true,
                    ),
                    calendarBuilders: CalendarBuilders(
                      markerBuilder: (context, day, events) {
                        final dots = <Widget>[];
                        if (controller.shotsForDate(day).isNotEmpty) {
                          dots.add(_CalendarDot(color: AppColors.cyan));
                        }
                        final healthEntry = controller.healthForDate(day);
                        if (healthEntry != null && healthEntry.hasData) {
                          dots.add(_CalendarDot(color: AppColors.green));
                        }
                        if (controller.sideEffectsForDate(day).isNotEmpty) {
                          dots.add(_CalendarDot(color: Colors.orange.shade300));
                        }
                        if (dots.isEmpty) return null;
                        return Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: dots,
                        );
                      },
                    ),
                  ),
                  const SizedBox(height: 16),
                  _CalendarSectionHeader(
                    title: 'Shots',
                    actionLabel: 'Add',
                    onAction: () => _openAddShot(context),
                    showAction: shots.isEmpty,
                  ),
                  if (shots.isEmpty)
                    _EmptyCard(message: 'No shots logged for this date.')
                  else
                    ...shots.map(
                      (shot) => _CalendarCard(
                        onTap: () => _openAddShot(context, shot),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text('${shot.timeLabel} • ${shot.site}'),
                                if (shot.notes != null)
                                  Text(shot.notes!,
                                      style: Theme.of(context).textTheme.labelMedium),
                              ],
                            ),
                            Text('${shot.dosage.toStringAsFixed(1)} mg',
                                style: Theme.of(context)
                                    .textTheme
                                    .titleMedium
                                    ?.copyWith(fontWeight: FontWeight.bold)),
                          ],
                        ),
                      ),
                    ),
                  const SizedBox(height: 12),
                  _CalendarSectionHeader(
                    title: 'Daily Health',
                    actionLabel: health != null && health.hasData ? 'Edit' : 'Add',
                    onAction: () => _openHealth(context, health),
                  ),
                  if (health == null || !health.hasData)
                    _EmptyCard(message: 'No health data logged.')
                  else
                    _CalendarCard(
                      onTap: () => _openHealth(context, health),
                      child: Builder(
                        builder: (context) {
                          final entry = health!;
                          return Wrap(
                            spacing: 16,
                            runSpacing: 8,
                            children: [
                              if (entry.weight != null)
                                _pill('Weight', '${entry.weight!.toStringAsFixed(1)} lbs'),
                              if (entry.calories != null)
                                _pill('Calories', '${entry.calories} kcal'),
                              if (entry.protein != null)
                                _pill('Protein', '${entry.protein} g'),
                              if (entry.water != null)
                                _pill('Water', '${entry.water} oz'),
                            ],
                          );
                        },
                      ),
                    ),
                  const SizedBox(height: 12),
                  _CalendarSectionHeader(
                    title: 'Side Effects',
                    actionLabel: 'Log',
                    onAction: () => _openSideEffect(context),
                    showAction: sideEffects.isEmpty,
                  ),
                  if (sideEffects.isEmpty)
                    _EmptyCard(message: 'No side effects logged.')
                  else
                    ...sideEffects.map(
                      (entry) => _CalendarCard(
                        onTap: () => _openSideEffect(context, entry: entry),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(entry.type,
                                    style: Theme.of(context)
                                        .textTheme
                                        .titleMedium
                                        ?.copyWith(fontWeight: FontWeight.w600)),
                                const SizedBox(height: 4),
                                if (entry.notes != null)
                                  Text(entry.notes!,
                                      style: Theme.of(context)
                                          .textTheme
                                          .labelMedium,
                                      maxLines: 2,
                                      overflow: TextOverflow.ellipsis),
                              ],
                            ),
                            _SeverityStars(count: entry.severity),
                          ],
                        ),
                      ),
                    ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  Widget _pill(String label, String value) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: const Color(0xFFF8FAFC),
        borderRadius: BorderRadius.circular(30),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(label, style: const TextStyle(fontWeight: FontWeight.w600)),
          const SizedBox(width: 8),
          Text(value),
        ],
      ),
    );
  }
}

class _CalendarDot extends StatelessWidget {
  const _CalendarDot({required this.color});

  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 6,
      height: 6,
      margin: const EdgeInsets.symmetric(horizontal: 2),
      decoration: BoxDecoration(color: color, shape: BoxShape.circle),
    );
  }
}

class _CalendarCard extends StatelessWidget {
  const _CalendarCard({required this.child, this.onTap});

  final Widget child;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        margin: const EdgeInsets.symmetric(vertical: 6),
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(18),
          color: Colors.white,
          border: Border.all(color: AppColors.border),
        ),
        child: child,
      ),
    );
  }
}

class _CalendarSectionHeader extends StatelessWidget {
  const _CalendarSectionHeader({
    required this.title,
    required this.actionLabel,
    required this.onAction,
    this.showAction = true,
  });

  final String title;
  final String actionLabel;
  final VoidCallback onAction;
  final bool showAction;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(title,
            style: Theme.of(context)
                .textTheme
                .titleMedium
                ?.copyWith(fontWeight: FontWeight.w600)),
        if (showAction)
          TextButton(
            onPressed: onAction,
            child: Text(actionLabel),
          )
      ],
    );
  }
}

class _SeverityStars extends StatelessWidget {
  const _SeverityStars({required this.count});

  final int count;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: List.generate(
        5,
        (index) => Icon(
          index < count ? Icons.star : Icons.star_border,
          color: index < count ? Colors.orangeAccent : Colors.grey.shade400,
          size: 18,
        ),
      ),
    );
  }
}

class _EmptyCard extends StatelessWidget {
  const _EmptyCard({required this.message});

  final String message;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: AppColors.border),
        color: Colors.white,
      ),
      child: Text(message, style: Theme.of(context).textTheme.bodyMedium),
    );
  }
}

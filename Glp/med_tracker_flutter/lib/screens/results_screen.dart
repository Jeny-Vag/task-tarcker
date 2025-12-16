import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../models/weight_point.dart';
import '../state/app_state_controller.dart';
import '../theme.dart';

class ResultsScreen extends StatelessWidget {
  const ResultsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Consumer<AppStateController>(
      builder: (context, controller, _) {
        final points = controller.weightSeries;
        final metrics = controller.computeMetrics();

        return Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 448),
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  _WeightChartCard(points: points),
                  const SizedBox(height: 16),
                  _MetricsGrid(metrics: metrics),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

class _WeightChartCard extends StatelessWidget {
  const _WeightChartCard({required this.points});

  final List<WeightPoint> points;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Weight Trend',
                style: Theme.of(context)
                    .textTheme
                    .titleMedium
                    ?.copyWith(fontWeight: FontWeight.w600)),
            const SizedBox(height: 12),
            SizedBox(
              height: 240,
              child: points.length < 2
                  ? const Center(child: Text('Need more data to plot chart'))
                  : LineChart(_buildChartData()),
            )
          ],
        ),
      ),
    );
  }

  LineChartData _buildChartData() {
    final startDate = points.first.date;
    final spots = points
        .map(
          (point) => FlSpot(
            point.date.difference(startDate).inDays.toDouble(),
            point.weight,
          ),
        )
        .toList();
    final minX = spots.first.x;
    final maxX = spots.last.x;
    final minY = points.map((p) => p.weight).reduce((a, b) => a < b ? a : b) - 2;
    final maxY = points.map((p) => p.weight).reduce((a, b) => a > b ? a : b) + 2;

    return LineChartData(
      minX: minX,
      maxX: maxX,
      minY: minY,
      maxY: maxY,
      titlesData: FlTitlesData(
        bottomTitles: AxisTitles(
          sideTitles: SideTitles(
            showTitles: true,
            interval: (maxX - minX).clamp(1, 7),
            getTitlesWidget: (value, meta) {
              final date = startDate.add(Duration(days: value.toInt()));
              return Padding(
                padding: const EdgeInsets.only(top: 8),
                child: Text(DateFormat('MMM d').format(date),
                    style: const TextStyle(fontSize: 11)),
              );
            },
          ),
        ),
        leftTitles: AxisTitles(
          sideTitles: SideTitles(showTitles: true, interval: 5),
        ),
        rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
        topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
      ),
      gridData: FlGridData(show: true, horizontalInterval: 5),
      lineBarsData: [
        LineChartBarData(
          spots: spots,
          color: AppColors.cyan,
          barWidth: 4,
          isCurved: true,
          dotData: FlDotData(show: true),
        )
      ],
    );
  }
}

class _MetricsGrid extends StatelessWidget {
  const _MetricsGrid({required this.metrics});

  final Map<String, dynamic> metrics;

  @override
  Widget build(BuildContext context) {
    final projected = metrics['projectedRefill'] as DateTime?;
    final cards = [
      ('Total Shots', metrics['totalShots'].toString()),
      ('Avg Dosage', '${(metrics['averageDosage'] as double).toStringAsFixed(1)} mg'),
      (
        'Common Site',
        metrics['mostCommonSite'] == null ? '—' : metrics['mostCommonSite'] as String,
      ),
      (
        'Weight Change',
        metrics['weightChange'] == null
            ? '—'
            : '${(metrics['weightChange'] as double).toStringAsFixed(1)} lbs',
      ),
      ('Streak', '${metrics['streak']} doses'),
      ('Medication Left', '${(metrics['currentMedicationLevel'] as double).toStringAsFixed(1)} mg'),
      (
        'Refill ETA',
        projected == null ? '—' : DateFormat('MMM d').format(projected),
      ),
    ];

    return GridView.builder(
      shrinkWrap: true,
      itemCount: cards.length,
      physics: const NeverScrollableScrollPhysics(),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        mainAxisExtent: 120,
        crossAxisSpacing: 12,
        mainAxisSpacing: 12,
      ),
      itemBuilder: (context, index) {
        final (label, value) = cards[index];
        return Container(
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(18),
            border: Border.all(color: AppColors.border),
            color: Colors.white,
          ),
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(label, style: Theme.of(context).textTheme.labelMedium),
              const Spacer(),
              Text(
                value,
                style: Theme.of(context)
                    .textTheme
                    .headlineSmall
                    ?.copyWith(fontWeight: FontWeight.w700),
              )
            ],
          ),
        );
      },
    );
  }
}

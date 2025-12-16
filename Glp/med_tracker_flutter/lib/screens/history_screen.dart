import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../models/shot.dart';
import '../state/app_state_controller.dart';
import '../theme.dart';
import '../widgets/modal_forms/add_shot_form.dart';

class HistoryScreen extends StatefulWidget {
  const HistoryScreen({super.key});

  @override
  State<HistoryScreen> createState() => _HistoryScreenState();
}

class _HistoryScreenState extends State<HistoryScreen> {
  String _query = '';

  void _openEditor(BuildContext context, Shot shot) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      builder: (_) => Padding(
        padding: EdgeInsets.only(
          bottom: MediaQuery.of(context).viewInsets.bottom,
        ),
        child: AddShotSheet(initial: shot),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<AppStateController>(
      builder: (context, controller, _) {
        final shots = controller.shots.where((shot) {
          if (_query.isEmpty) return true;
          final target = '${shot.site} ${shot.notes ?? ''}';
          return target.toLowerCase().contains(_query.toLowerCase());
        }).toList();

        return Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 448),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
              child: Column(
                children: [
                  TextField(
                    decoration: const InputDecoration(
                      prefixIcon: Icon(Icons.search),
                      hintText: 'Search shots or notes',
                    ),
                    onChanged: (value) => setState(() => _query = value),
                  ),
                  const SizedBox(height: 16),
                  Expanded(
                    child: shots.isEmpty
                        ? const Center(child: Text('No shots logged'))
                        : ListView.builder(
                            itemCount: shots.length,
                            itemBuilder: (context, index) {
                              final shot = shots[index];
                              final dateLabel =
                                  DateFormat('MMM d, yyyy – HH:mm').format(shot.dateTime);
                              final monthLabel = DateFormat('MMMM yyyy').format(shot.dateTime);
                              final previousMonth = index == 0
                                  ? null
                                  : DateFormat('MMMM yyyy').format(shots[index - 1].dateTime);
                              final showMonthHeader = monthLabel != previousMonth;
                              return Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  if (showMonthHeader) ...[
                                    Text(monthLabel,
                                        style: Theme.of(context)
                                            .textTheme
                                            .titleSmall
                                            ?.copyWith(color: AppColors.slate)),
                                    const SizedBox(height: 8),
                                  ],
                                  GestureDetector(
                                    onTap: () => _openEditor(context, shot),
                                    child: Container(
                                      margin: const EdgeInsets.only(bottom: 12),
                                      padding: const EdgeInsets.all(16),
                                      decoration: BoxDecoration(
                                        borderRadius: BorderRadius.circular(18),
                                        border: Border.all(color: AppColors.border),
                                        color: Colors.white,
                                      ),
                                      child: Row(
                                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                        children: [
                                          Column(
                                            crossAxisAlignment: CrossAxisAlignment.start,
                                            children: [
                                              Text(dateLabel,
                                                  style: Theme.of(context).textTheme.bodyMedium),
                                              const SizedBox(height: 4),
                                              Text(shot.site,
                                                  style: Theme.of(context)
                                                      .textTheme
                                                      .labelMedium
                                                      ?.copyWith(color: AppColors.slate)),
                                            ],
                                          ),
                                          Column(
                                            crossAxisAlignment: CrossAxisAlignment.end,
                                            children: [
                                              Text('${shot.dosage.toStringAsFixed(1)} mg',
                                                  style: Theme.of(context)
                                                      .textTheme
                                                      .titleMedium
                                                      ?.copyWith(fontWeight: FontWeight.w600)),
                                              if (shot.notes != null)
                                                Text(shot.notes!,
                                                    style: Theme.of(context)
                                                        .textTheme
                                                        .labelSmall,
                                                    maxLines: 1,
                                                    overflow: TextOverflow.ellipsis),
                                            ],
                                          )
                                        ],
                                      ),
                                    ),
                                  )
                                ],
                              );
                            },
                          ),
                  )
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

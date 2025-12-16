import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../models/health_entry.dart';
import '../../state/app_state_controller.dart';

class HealthDataSheet extends StatefulWidget {
  const HealthDataSheet({super.key, this.initial});

  final DailyHealthEntry? initial;

  @override
  State<HealthDataSheet> createState() => _HealthDataSheetState();
}

class _HealthDataSheetState extends State<HealthDataSheet> {
  late DateTime _selectedDate;
  final _weightController = TextEditingController();
  final _caloriesController = TextEditingController();
  final _proteinController = TextEditingController();
  final _waterController = TextEditingController();

  @override
  void initState() {
    super.initState();
    _selectedDate = widget.initial?.date ?? DateTime.now();
    _weightController.text = widget.initial?.weight?.toString() ?? '';
    _caloriesController.text = widget.initial?.calories?.toString() ?? '';
    _proteinController.text = widget.initial?.protein?.toString() ?? '';
    _waterController.text = widget.initial?.water?.toString() ?? '';
  }

  @override
  void dispose() {
    _weightController.dispose();
    _caloriesController.dispose();
    _proteinController.dispose();
    _waterController.dispose();
    super.dispose();
  }

  Future<void> _pickDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _selectedDate,
      firstDate: DateTime(2020),
      lastDate: DateTime.now(),
    );
    if (picked != null) {
      setState(() => _selectedDate = picked);
    }
  }

  Future<void> _save() async {
    final controller = context.read<AppStateController>();
    final entry = DailyHealthEntry(
      date: DateTime(_selectedDate.year, _selectedDate.month, _selectedDate.day),
      weight: double.tryParse(_weightController.text.trim()),
      calories: int.tryParse(_caloriesController.text.trim()),
      protein: int.tryParse(_proteinController.text.trim()),
      water: int.tryParse(_waterController.text.trim()),
    );
    if (!entry.hasData) {
      await controller.deleteHealthEntryByDate(entry.dateKey);
    } else {
      await controller.logHealthEntry(entry);
    }
    if (context.mounted) Navigator.of(context).pop();
  }

  Future<void> _delete() async {
    if (widget.initial == null) return;
    final controller = context.read<AppStateController>();
    await controller.deleteHealthEntryByDate(widget.initial!.dateKey);
    if (context.mounted) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    final dateLabel = DateFormat('MMM d, yyyy').format(_selectedDate);
    final hasExisting = widget.initial != null && widget.initial!.hasData;

    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text('Daily Health Inputs',
                    style: Theme.of(context).textTheme.titleLarge),
                IconButton(
                  onPressed: () => Navigator.of(context).pop(),
                  icon: const Icon(Icons.close),
                )
              ],
            ),
            const SizedBox(height: 12),
            Align(
              alignment: Alignment.centerLeft,
              child: Text('Date', style: Theme.of(context).textTheme.labelLarge),
            ),
            const SizedBox(height: 4),
            OutlinedButton(onPressed: _pickDate, child: Text(dateLabel)),
            const SizedBox(height: 12),
            TextField(
              controller: _weightController,
              decoration: const InputDecoration(labelText: 'Weight (lbs)'),
              keyboardType: TextInputType.number,
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _caloriesController,
              decoration: const InputDecoration(labelText: 'Calories'),
              keyboardType: TextInputType.number,
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _proteinController,
              decoration: const InputDecoration(labelText: 'Protein (g)'),
              keyboardType: TextInputType.number,
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _waterController,
              decoration: const InputDecoration(labelText: 'Water (oz)'),
              keyboardType: TextInputType.number,
            ),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: _save,
              style: ElevatedButton.styleFrom(
                minimumSize: const Size.fromHeight(48),
              ),
              child: const Text('Save Inputs'),
            ),
            if (hasExisting) ...[
              const SizedBox(height: 8),
              TextButton(
                onPressed: _delete,
                style: TextButton.styleFrom(foregroundColor: Colors.redAccent),
                child: const Text('Delete Entry'),
              )
            ],
            const SizedBox(height: 8),
          ],
        ),
      ),
    );
  }
}

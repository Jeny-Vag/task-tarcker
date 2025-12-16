import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../models/side_effect.dart';
import '../../state/app_state_controller.dart';

class SideEffectSheet extends StatefulWidget {
  const SideEffectSheet({super.key, this.initial, required this.date});

  final SideEffectEntry? initial;
  final DateTime date;

  @override
  State<SideEffectSheet> createState() => _SideEffectSheetState();
}

class _SideEffectSheetState extends State<SideEffectSheet> {
  final _notesController = TextEditingController();
  String _type = 'Headache';
  double _severity = 3;

  @override
  void initState() {
    super.initState();
    _type = widget.initial?.type ?? 'Headache';
    _severity = (widget.initial?.severity ?? 3).toDouble();
    _notesController.text = widget.initial?.notes ?? '';
  }

  @override
  void dispose() {
    _notesController.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    final controller = context.read<AppStateController>();
    final entry = (widget.initial ??
            SideEffectEntry(
              id: 'side-${DateTime.now().millisecondsSinceEpoch}',
              date: widget.date,
              type: _type,
              severity: _severity.round(),
              notes: null,
              timestamp: DateTime.now(),
            ))
        .copyWith(
      date: DateTime(widget.date.year, widget.date.month, widget.date.day),
      type: _type,
      severity: _severity.round(),
      notes: _notesController.text.trim().isEmpty
          ? null
          : _notesController.text.trim(),
      timestamp: DateTime.now(),
    );

    if (widget.initial == null) {
      await controller.logSideEffect(entry);
    } else {
      await controller.updateSideEffect(entry);
    }
    if (context.mounted) Navigator.of(context).pop();
  }

  Future<void> _delete() async {
    if (widget.initial == null) return;
    final controller = context.read<AppStateController>();
    await controller.deleteSideEffect(widget.initial!.id);
    if (context.mounted) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    final dateLabel = DateFormat('MMM d, yyyy').format(widget.date);
    final effectTypes = [
      'Headache',
      'Nausea',
      'Fatigue',
      'Injection Site Reaction',
      'Dizziness',
      'Appetite Changes',
      'Sleep Issues',
      'Mood Changes',
      'Other',
    ];

    final isEditing = widget.initial != null;

    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  isEditing ? 'Edit Side Effect' : 'Log Side Effect',
                  style: Theme.of(context).textTheme.titleLarge,
                ),
                IconButton(
                  onPressed: () => Navigator.of(context).pop(),
                  icon: const Icon(Icons.close),
                )
              ],
            ),
            const SizedBox(height: 8),
            Text('Date: $dateLabel'),
            const SizedBox(height: 12),
            DropdownButtonFormField<String>(
              value: _type,
              decoration: const InputDecoration(labelText: 'Type'),
              items: effectTypes
                  .map((type) => DropdownMenuItem(value: type, child: Text(type)))
                  .toList(),
              onChanged: (value) {
                if (value != null) setState(() => _type = value);
              },
            ),
            const SizedBox(height: 12),
            Text('Severity (${_severity.round()})'),
            Slider(
              min: 1,
              max: 5,
              divisions: 4,
              label: _severity.round().toString(),
              value: _severity,
              onChanged: (value) => setState(() => _severity = value),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _notesController,
              decoration: const InputDecoration(labelText: 'Notes'),
              maxLines: 3,
            ),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: _save,
              style: ElevatedButton.styleFrom(minimumSize: const Size.fromHeight(48)),
              child: Text(isEditing ? 'Save Changes' : 'Save Entry'),
            ),
            if (isEditing) ...[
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

import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../models/shot.dart';
import '../../state/app_state_controller.dart';

class AddShotSheet extends StatefulWidget {
  const AddShotSheet({super.key, this.initial});

  final Shot? initial;

  @override
  State<AddShotSheet> createState() => _AddShotSheetState();
}

class _AddShotSheetState extends State<AddShotSheet> {
  final _formKey = GlobalKey<FormState>();
  late DateTime _selectedDateTime;
  late TextEditingController _dosageController;
  late TextEditingController _notesController;
  String _site = 'Thigh';

  @override
  void initState() {
    super.initState();
    final controller = context.read<AppStateController>();
    final settings = controller.settings;
    _selectedDateTime = widget.initial?.dateTime ?? DateTime.now();
    _dosageController = TextEditingController(
      text: (widget.initial?.dosage ?? settings.defaultDosage ?? 1.0).toString(),
    );
    _notesController = TextEditingController(text: widget.initial?.notes ?? '');
    _site = widget.initial?.site ?? 'Thigh';
  }

  @override
  void dispose() {
    _dosageController.dispose();
    _notesController.dispose();
    super.dispose();
  }

  Future<void> _pickDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _selectedDateTime,
      firstDate: DateTime(2020),
      lastDate: DateTime.now(),
    );
    if (picked != null) {
      setState(() {
        _selectedDateTime = DateTime(
          picked.year,
          picked.month,
          picked.day,
          _selectedDateTime.hour,
          _selectedDateTime.minute,
        );
      });
    }
  }

  Future<void> _pickTime() async {
    final picked = await showTimePicker(
      context: context,
      initialTime: TimeOfDay.fromDateTime(_selectedDateTime),
    );
    if (picked != null) {
      setState(() {
        _selectedDateTime = DateTime(
          _selectedDateTime.year,
          _selectedDateTime.month,
          _selectedDateTime.day,
          picked.hour,
          picked.minute,
        );
      });
    }
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;
    final controller = context.read<AppStateController>();
    final dosage = double.tryParse(_dosageController.text.trim()) ?? 0;
    if (dosage <= 0) return;

    if (widget.initial == null) {
      await controller.addShot(
        date: _selectedDateTime,
        dosage: dosage,
        site: _site,
        notes: _notesController.text.trim().isEmpty
            ? null
            : _notesController.text.trim(),
      );
    } else {
      await controller.updateShot(
        widget.initial!.copyWith(
          dateTime: _selectedDateTime,
          dosage: dosage,
          site: _site,
          notes: _notesController.text.trim().isEmpty
              ? null
              : _notesController.text.trim(),
        ),
      );
    }

    if (context.mounted) {
      Navigator.of(context).pop();
    }
  }

  @override
  Widget build(BuildContext context) {
    final dateLabel = DateFormat('MMM d, yyyy').format(_selectedDateTime);
    final timeLabel = DateFormat('HH:mm').format(_selectedDateTime);
    final sites = ['Thigh', 'Stomach', 'Arm', 'Buttock', 'Other'];

    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
        child: Form(
          key: _formKey,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    widget.initial == null ? 'Add Shot' : 'Edit Shot',
                    style: Theme.of(context).textTheme.titleLarge,
                  ),
                  IconButton(
                    icon: const Icon(Icons.close),
                    onPressed: () => Navigator.of(context).pop(),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Text('Date', style: Theme.of(context).textTheme.labelLarge),
              const SizedBox(height: 4),
              OutlinedButton(
                onPressed: _pickDate,
                child: Text(dateLabel),
              ),
              const SizedBox(height: 12),
              Text('Time', style: Theme.of(context).textTheme.labelLarge),
              const SizedBox(height: 4),
              OutlinedButton(
                onPressed: _pickTime,
                child: Text(timeLabel),
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _dosageController,
                decoration: const InputDecoration(
                  labelText: 'Dosage (mg)',
                ),
                keyboardType: TextInputType.number,
                validator: (value) {
                  final parsed = double.tryParse((value ?? '').trim());
                  if (parsed == null || parsed <= 0) {
                    return 'Enter a valid dosage';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 12),
              DropdownButtonFormField<String>(
                value: _site,
                decoration: const InputDecoration(labelText: 'Injection Site'),
                items: sites
                    .map(
                      (site) => DropdownMenuItem(value: site, child: Text(site)),
                    )
                    .toList(),
                onChanged: (value) {
                  if (value != null) {
                    setState(() => _site = value);
                  }
                },
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _notesController,
                decoration: const InputDecoration(labelText: 'Notes'),
                maxLines: 3,
              ),
              const SizedBox(height: 16),
              ElevatedButton(
                onPressed: _save,
                style: ElevatedButton.styleFrom(
                  minimumSize: const Size.fromHeight(48),
                ),
                child: Text(widget.initial == null ? 'Save Shot' : 'Save Changes'),
              ),
              const SizedBox(height: 8),
            ],
          ),
        ),
      ),
    );
  }
}

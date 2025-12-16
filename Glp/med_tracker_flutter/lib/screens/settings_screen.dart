import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../models/settings.dart';
import '../state/app_state_controller.dart';
import '../theme.dart';

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  final _startingWeightController = TextEditingController();
  final _targetWeightController = TextEditingController();
  final _medicationNameController = TextEditingController();
  final _dosageController = TextEditingController();
  final _frequencyController = TextEditingController();
  final _vialSizeController = TextEditingController();
  DateTime? _startingDate;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final settings = context.read<AppStateController>().settings;
      _startingWeightController.text =
          settings.startingWeight?.toStringAsFixed(1) ?? '';
      _targetWeightController.text = settings.targetWeight?.toStringAsFixed(1) ?? '';
      _medicationNameController.text = settings.medicationName ?? '';
      _dosageController.text = settings.defaultDosage?.toString() ?? '';
      _frequencyController.text = settings.frequency?.toString() ?? '';
      _vialSizeController.text = settings.vialSize?.toString() ?? '';
      _startingDate = settings.startingDate;
      setState(() {});
    });
  }

  @override
  void dispose() {
    _startingWeightController.dispose();
    _targetWeightController.dispose();
    _medicationNameController.dispose();
    _dosageController.dispose();
    _frequencyController.dispose();
    _vialSizeController.dispose();
    super.dispose();
  }

  Future<void> _pickStartingDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _startingDate ?? DateTime.now(),
      firstDate: DateTime(2020),
      lastDate: DateTime.now(),
    );
    if (picked != null) {
      setState(() => _startingDate = picked);
    }
  }

  Future<void> _save() async {
    final controller = context.read<AppStateController>();
    final current = controller.settings;
    final updated = current.copyWith(
      startingWeight: double.tryParse(_startingWeightController.text.trim()),
      startingDate: _startingDate ?? current.startingDate,
      targetWeight: double.tryParse(_targetWeightController.text.trim()),
      medicationName: _medicationNameController.text.trim().isEmpty
          ? current.medicationName
          : _medicationNameController.text.trim(),
      defaultDosage: double.tryParse(_dosageController.text.trim()),
      frequency: int.tryParse(_frequencyController.text.trim()),
      vialSize: double.tryParse(_vialSizeController.text.trim()),
    );
    await controller.updateSettings(updated);
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Settings saved')),
      );
    }
  }

  Future<void> _exportData() async {
    final controller = context.read<AppStateController>();
    final jsonString = const JsonEncoder.withIndent('  ').convert(controller.state.toJson());
    await Clipboard.setData(ClipboardData(text: jsonString));
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('State copied to clipboard')),
      );
    }
  }

  Future<void> _confirmReset() async {
    final shouldReset = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Reset All Data'),
        content: const Text('This will wipe the current data and load sample data.'),
        actions: [
          TextButton(onPressed: () => Navigator.of(context).pop(false), child: const Text('Cancel')),
          ElevatedButton(onPressed: () => Navigator.of(context).pop(true), child: const Text('Reset')),
        ],
      ),
    );
    if (shouldReset == true) {
      await context.read<AppStateController>().resetWithSeed();
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Sample data loaded')), 
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final dateLabel = _startingDate == null
        ? 'Select date'
        : DateFormat('MMM d, yyyy').format(_startingDate!);

    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 448),
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            children: [
              _SettingsCard(
                title: 'Profile',
                children: [
                  TextField(
                    controller: _startingWeightController,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Starting Weight (lbs)'),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: Text('Starting Date',
                            style: Theme.of(context).textTheme.labelLarge),
                      ),
                      FilledButton.tonal(
                        onPressed: _pickStartingDate,
                        child: Text(dateLabel),
                      )
                    ],
                  ),
                  const SizedBox(height: 12),
                  TextField(
                    controller: _targetWeightController,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Target Weight (lbs)'),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              _SettingsCard(
                title: 'Medication',
                children: [
                  TextField(
                    controller: _medicationNameController,
                    decoration: const InputDecoration(labelText: 'Medication Name'),
                  ),
                  const SizedBox(height: 12),
                  TextField(
                    controller: _dosageController,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Default Dosage (mg)'),
                  ),
                  const SizedBox(height: 12),
                  TextField(
                    controller: _frequencyController,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Frequency (days)'),
                  ),
                  const SizedBox(height: 12),
                  TextField(
                    controller: _vialSizeController,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Vial Size (mg)'),
                  ),
                  const SizedBox(height: 16),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: const Color(0xFFF8FAFC),
                      borderRadius: BorderRadius.circular(14),
                    ),
                    child: Consumer<AppStateController>(
                      builder: (context, controller, _) {
                        return Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('Current Level',
                                style: Theme.of(context).textTheme.labelMedium),
                            const SizedBox(height: 4),
                            Text('${controller.currentMedicationLevel.toStringAsFixed(1)} mg',
                                style: Theme.of(context)
                                    .textTheme
                                    .titleMedium
                                    ?.copyWith(fontWeight: FontWeight.w600)),
                          ],
                        );
                      },
                    ),
                  )
                ],
              ),
              const SizedBox(height: 16),
              _SettingsCard(
                title: 'Data Management',
                children: [
                  ElevatedButton.icon(
                    onPressed: _exportData,
                    icon: const Icon(Icons.download),
                    label: const Text('Export JSON to Clipboard'),
                  ),
                  const SizedBox(height: 12),
                  OutlinedButton.icon(
                    onPressed: _confirmReset,
                    icon: const Icon(Icons.warning_amber_outlined, color: Colors.redAccent),
                    label: const Text('Reset with Sample Data'),
                  )
                ],
              ),
              const SizedBox(height: 24),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: _save,
                  style: ElevatedButton.styleFrom(minimumSize: const Size.fromHeight(48)),
                  child: const Text('Save Settings'),
                ),
              )
            ],
          ),
        ),
      ),
    );
  }
}

class _SettingsCard extends StatelessWidget {
  const _SettingsCard({required this.title, required this.children});

  final String title;
  final List<Widget> children;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title,
                style: Theme.of(context)
                    .textTheme
                    .titleMedium
                    ?.copyWith(fontWeight: FontWeight.w600)),
            const SizedBox(height: 12),
            ...children
          ],
        ),
      ),
    );
  }
}

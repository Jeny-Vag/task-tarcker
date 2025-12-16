import 'package:flutter/material.dart';
import '../theme.dart';

class HeaderWidget extends StatelessWidget {
  const HeaderWidget({
    super.key,
    this.onAddShotClick,
  });

  final VoidCallback? onAddShotClick;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            'MedTracker',
            style: TextStyle(
              fontWeight: FontWeight.w600,
              color: AppColors.charcoal,
              letterSpacing: -0.02,
              fontSize: 18,
            ),
          ),
          if (onAddShotClick != null)
            TextButton(
              onPressed: onAddShotClick,
              style: TextButton.styleFrom(
                backgroundColor: AppColors.cyan.withOpacity(0.08),
                foregroundColor: AppColors.cyanLight,
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(20),
                  side: BorderSide(
                    color: AppColors.cyan.withOpacity(0.15),
                    width: 1,
                  ),
                ),
                elevation: 0,
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(Icons.add, size: 16, color: AppColors.cyanLight),
                  const SizedBox(width: 6),
                  Text(
                    'Add Shot',
                    style: TextStyle(
                      fontWeight: FontWeight.w500,
                      fontSize: 13,
                      letterSpacing: -0.01,
                    ),
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}

import 'package:flutter/material.dart';
import 'dart:math' as math;
import '../theme.dart';
import 'package:intl/intl.dart';

class NextShotRing extends StatelessWidget {
  const NextShotRing({
    super.key,
    this.lastShotDate,
    required this.daysBetweenShots,
    this.onAddShotClick,
  });

  final DateTime? lastShotDate;
  final int daysBetweenShots;
  final VoidCallback? onAddShotClick;

  @override
  Widget build(BuildContext context) {
    String timeRemaining = '--';
    double progress = 0.0;
    String nextShotDate = '--';

    if (lastShotDate != null) {
      final nextDate = lastShotDate!.add(Duration(days: daysBetweenShots));
      nextShotDate = DateFormat('MMM d, yyyy').format(nextDate);

      final now = DateTime.now();
      final totalMs = nextDate.difference(lastShotDate!).inMilliseconds;
      final elapsedMs = now.difference(lastShotDate!).inMilliseconds;
      final remainingMs = nextDate.difference(now).inMilliseconds;

      progress = (elapsedMs / totalMs).clamp(0.0, 1.0);

      if (remainingMs <= 0) {
        timeRemaining = 'Due now';
      } else {
        final days = remainingMs ~/ (1000 * 60 * 60 * 24);
        final hours = (remainingMs % (1000 * 60 * 60 * 24)) ~/ (1000 * 60 * 60);
        final minutes = (remainingMs % (1000 * 60 * 60)) ~/ (1000 * 60);

        if (days > 0) {
          timeRemaining = '${days}d ${hours}h';
        } else if (hours > 0) {
          timeRemaining = '${hours}h ${minutes}m';
        } else {
          timeRemaining = '${minutes}m';
        }
      }
    } else {
      timeRemaining = 'No shots yet';
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Next Shot',
          style: TextStyle(
            fontSize: 14,
            fontWeight: FontWeight.w600,
            color: AppColors.charcoal,
            letterSpacing: -0.01,
          ),
        ),
        const SizedBox(height: 12),
        Container(
          padding: const EdgeInsets.all(16),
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
            children: [
              SizedBox(
                width: 144,
                height: 144,
                child: Stack(
                  alignment: Alignment.center,
                  children: [
                    CustomPaint(
                      size: const Size(144, 144),
                      painter: _ProgressRingPainter(progress: progress),
                    ),
                    Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Container(
                          width: 36,
                          height: 36,
                          decoration: BoxDecoration(
                            color: AppColors.cyan.withOpacity(0.15),
                            borderRadius: BorderRadius.circular(18),
                            border: Border.all(
                              color: AppColors.cyan.withOpacity(0.2),
                              width: 1,
                            ),
                          ),
                          child: Icon(
                            Icons.access_time,
                            size: 20,
                            color: AppColors.cyan,
                          ),
                        ),
                        const SizedBox(height: 8),
                        if (lastShotDate != null)
                          Text(
                            'Next shot in',
                            style: TextStyle(
                              fontSize: 10,
                              fontWeight: FontWeight.w500,
                              color: AppColors.slate,
                              letterSpacing: -0.01,
                            ),
                          ),
                        const SizedBox(height: 4),
                        Text(
                          timeRemaining,
                          style: TextStyle(
                            fontSize: lastShotDate != null ? 18 : 10,
                            fontWeight: FontWeight.w600,
                            color: AppColors.green,
                            letterSpacing: -0.02,
                          ),
                          textAlign: TextAlign.center,
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(
                  color: AppColors.green.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(
                    color: AppColors.green.withOpacity(0.15),
                    width: 1,
                  ),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.calendar_today, size: 12, color: AppColors.green),
                    const SizedBox(width: 6),
                    Text(
                      nextShotDate,
                      style: TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w500,
                        color: AppColors.green,
                        letterSpacing: -0.01,
                      ),
                    ),
                  ],
                ),
              ),
              if (onAddShotClick != null) ...[
                const SizedBox(height: 16),
                TextButton(
                  onPressed: onAddShotClick,
                  style: TextButton.styleFrom(
                    backgroundColor: AppColors.cyan.withOpacity(0.08),
                    foregroundColor: AppColors.cyanLight,
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(20),
                      side: BorderSide(
                        color: AppColors.cyan.withOpacity(0.15),
                        width: 1,
                      ),
                    ),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(Icons.add, size: 16, color: AppColors.cyanLight),
                      const SizedBox(width: 6),
                      Text(
                        'Log Shot Early',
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
            ],
          ),
        ),
      ],
    );
  }
}

class _ProgressRingPainter extends CustomPainter {
  final double progress;

  _ProgressRingPainter({required this.progress});

  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height / 2);
    final radius = 64.0;
    final strokeWidth = 8.0;

    // Background circle
    final backgroundPaint = Paint()
      ..color = const Color(0xFFF0F9FF)
      ..style = PaintingStyle.stroke
      ..strokeWidth = strokeWidth;
    canvas.drawCircle(center, radius, backgroundPaint);

    // Progress circle
    final progressPaint = Paint()
      ..shader = const LinearGradient(
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
        colors: [Color(0xFF10B981), Color(0xFF06B6D4)],
      ).createShader(Rect.fromCircle(center: center, radius: radius))
      ..style = PaintingStyle.stroke
      ..strokeWidth = strokeWidth
      ..strokeCap = StrokeCap.round;

    final sweepAngle = 2 * math.pi * progress;
    canvas.drawArc(
      Rect.fromCircle(center: center, radius: radius),
      -math.pi / 2,
      sweepAngle,
      false,
      progressPaint,
    );
  }

  @override
  bool shouldRepaint(_ProgressRingPainter oldDelegate) =>
      oldDelegate.progress != progress;
}

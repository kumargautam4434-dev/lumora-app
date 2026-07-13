import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../shared/widgets/glass_card.dart';
import '../../domain/dashboard_state.dart';
import '../../providers/dashboard_provider.dart';

class StudyProgressCard extends ConsumerWidget {
  const StudyProgressCard({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(dashboardProvider);

    return GlassCard(
      borderRadius: 24,
      blur: 20,
      tintColor: AppColors.purple,
      tintOpacity: 0.08,
      borderOpacity: 0.14,
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header
            Row(
              children: [
                const Text('📊', style: TextStyle(fontSize: 18)),
                const SizedBox(width: 8),
                const Text(
                  'Study Progress',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const Spacer(),
                Text(
                  'Chapter tracker',
                  style: TextStyle(
                    color: AppColors.purple.withOpacity(0.7),
                    fontSize: 11,
                    fontWeight: FontWeight.w500,
                  ),
                ),
              ],
            ),

            const SizedBox(height: 18),

            // Subject progress rows
            ...state.subjects.asMap().entries.map(
                  (e) => _SubjectRow(subject: e.value, index: e.key),
                ),
          ],
        ),
      ),
    )
        .animate()
        .fadeIn(duration: 500.ms, delay: 400.ms)
        .slideY(begin: 0.1, end: 0, duration: 500.ms, delay: 400.ms, curve: Curves.easeOut);
  }
}

class _SubjectRow extends StatelessWidget {
  final SubjectProgress subject;
  final int index;

  const _SubjectRow({required this.subject, required this.index});

  @override
  Widget build(BuildContext context) {
    final color = Color(subject.color);
    final pct = (subject.progress * 100).round();

    return Padding(
      padding: const EdgeInsets.only(bottom: 14),
      child: Column(
        children: [
          Row(
            children: [
              Text(subject.emoji, style: const TextStyle(fontSize: 15)),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  subject.name,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 13,
                    fontWeight: FontWeight.w500,
                  ),
                ),
              ),
              Text(
                '${subject.chaptersCompleted}/${subject.chaptersTotal} ch',
                style: TextStyle(
                  color: Colors.white.withOpacity(0.45),
                  fontSize: 11,
                ),
              ),
              const SizedBox(width: 8),
              SizedBox(
                width: 34,
                child: Text(
                  '$pct%',
                  textAlign: TextAlign.right,
                  style: TextStyle(
                    color: color.withOpacity(0.9),
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 7),
          ClipRRect(
            borderRadius: BorderRadius.circular(10),
            child: LinearProgressIndicator(
              value: subject.progress,
              minHeight: 5,
              backgroundColor: Colors.white.withOpacity(0.07),
              valueColor: AlwaysStoppedAnimation<Color>(color),
            ),
          ),
        ],
      ),
    )
        .animate(delay: Duration(milliseconds: 80 * index + 420))
        .fadeIn(duration: 350.ms)
        .slideX(begin: 0.04, end: 0, duration: 350.ms, curve: Curves.easeOut);
  }
}

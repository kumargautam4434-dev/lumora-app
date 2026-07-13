import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../shared/widgets/glass_card.dart';
import '../../domain/dashboard_state.dart';
import '../../providers/dashboard_provider.dart';

class TodaysMissionCard extends ConsumerWidget {
  const TodaysMissionCard({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(dashboardProvider);
    final notifier = ref.read(dashboardProvider.notifier);

    return GlassCard(
      borderRadius: 24,
      blur: 20,
      tintColor: AppColors.purple,
      tintOpacity: 0.10,
      borderOpacity: 0.16,
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // ── Header ────────────────────────────────────────────────────
            Row(
              children: [
                const Text('🎯', style: TextStyle(fontSize: 18)),
                const SizedBox(width: 8),
                const Text(
                  "Today's Mission",
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const Spacer(),
                Text(
                  '${state.missionsCompleted}/${state.todaysMissions.length}',
                  style: TextStyle(
                    color: AppColors.electricBlue.withOpacity(0.85),
                    fontSize: 13,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),

            const SizedBox(height: 12),

            // ── Progress bar ──────────────────────────────────────────────
            ClipRRect(
              borderRadius: BorderRadius.circular(10),
              child: LinearProgressIndicator(
                value: state.missionProgress,
                minHeight: 5,
                backgroundColor: Colors.white.withOpacity(0.08),
                valueColor: const AlwaysStoppedAnimation<Color>(AppColors.electricBlue),
              ),
            ),

            const SizedBox(height: 16),

            // ── Task list ─────────────────────────────────────────────────
            ...state.todaysMissions.asMap().entries.map(
                  (e) => _MissionTile(
                    task: e.value,
                    index: e.key,
                    onTap: () => notifier.toggleMission(e.key),
                  ),
                ),
          ],
        ),
      ),
    )
        .animate()
        .fadeIn(duration: 500.ms, delay: 200.ms)
        .slideY(begin: 0.1, end: 0, duration: 500.ms, delay: 200.ms, curve: Curves.easeOut);
  }
}

class _MissionTile extends StatelessWidget {
  final MissionTask task;
  final int index;
  final VoidCallback onTap;

  const _MissionTile({
    required this.task,
    required this.index,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.only(bottom: 12),
        child: Row(
          children: [
            // Checkbox
            AnimatedContainer(
              duration: 250.ms,
              width: 22,
              height: 22,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: task.completed
                    ? const LinearGradient(
                        colors: [AppColors.purple, AppColors.electricBlueDark],
                      )
                    : null,
                color: task.completed ? null : Colors.white.withOpacity(0.08),
                border: Border.all(
                  color: task.completed
                      ? Colors.transparent
                      : Colors.white.withOpacity(0.2),
                  width: 1.5,
                ),
              ),
              child: task.completed
                  ? const Icon(Icons.check_rounded, color: Colors.white, size: 14)
                  : null,
            ),

            const SizedBox(width: 12),

            // Text
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    task.title,
                    style: TextStyle(
                      color: task.completed
                          ? Colors.white.withOpacity(0.4)
                          : Colors.white,
                      fontSize: 13,
                      fontWeight: FontWeight.w500,
                      decoration: task.completed
                          ? TextDecoration.lineThrough
                          : TextDecoration.none,
                      decorationColor: Colors.white.withOpacity(0.3),
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    task.subject,
                    style: TextStyle(
                      color: AppColors.purple.withOpacity(0.7),
                      fontSize: 11,
                    ),
                  ),
                ],
              ),
            ),

            // XP badge
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(8),
                color: AppColors.electricBlue.withOpacity(0.12),
                border: Border.all(
                  color: AppColors.electricBlue.withOpacity(0.2),
                  width: 1,
                ),
              ),
              child: Text(
                '+${task.xpReward} XP',
                style: TextStyle(
                  color: AppColors.electricBlue.withOpacity(0.85),
                  fontSize: 10,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
          ],
        ),
      ),
    )
        .animate(delay: Duration(milliseconds: 60 * index + 250))
        .fadeIn(duration: 300.ms)
        .slideX(begin: 0.05, end: 0, duration: 300.ms, curve: Curves.easeOut);
  }
}

import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../onboarding/presentation/widgets/animated_background.dart';
import '../widgets/focus_timer_card.dart';
import '../widgets/hud_header.dart';
import '../widgets/lyra_orb_card.dart';
import '../widgets/quick_stats_card.dart';
import '../widgets/study_progress_card.dart';
import '../widgets/todays_mission_card.dart';

class DashboardScreen extends ConsumerWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Scaffold(
      backgroundColor: Colors.black,
      body: Stack(
        children: [
          // ── Ambient AMOLED glow background (shared with onboarding) ─────
          const AnimatedBackground(),

          // ── Subtle top vignette so header text stays legible ────────────
          Positioned(
            top: 0,
            left: 0,
            right: 0,
            height: 200,
            child: Container(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [
                    Colors.black.withOpacity(0.55),
                    Colors.transparent,
                  ],
                ),
              ),
            ),
          ),

          // ── Scrollable content ──────────────────────────────────────────
          SafeArea(
            child: CustomScrollView(
              physics: const BouncingScrollPhysics(),
              slivers: [
                // HUD header
                const SliverToBoxAdapter(child: HudHeader()),

                // Lyra AI Orb
                const SliverToBoxAdapter(child: LyraOrbCard()),

                // Today's Mission
                SliverPadding(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
                  sliver: const SliverToBoxAdapter(child: TodaysMissionCard()),
                ),

                // Focus Timer + Quick Stats side by side
                SliverPadding(
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  sliver: SliverToBoxAdapter(
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: const [
                        Expanded(child: FocusTimerCard()),
                        SizedBox(width: 12),
                        Expanded(child: QuickStatsCard()),
                      ],
                    ),
                  ),
                ),

                // Study Progress
                SliverPadding(
                  padding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
                  sliver: const SliverToBoxAdapter(child: StudyProgressCard()),
                ),

                // Bottom nav hint
                SliverToBoxAdapter(
                  child: _BottomNavHint()
                      .animate(delay: 600.ms)
                      .fadeIn(duration: 500.ms),
                ),

                // Safe bottom padding
                const SliverPadding(padding: EdgeInsets.only(bottom: 24)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// Pill row hinting at upcoming bottom nav tabs.
class _BottomNavHint extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    const items = [
      ('🏠', 'Home'),
      ('📖', 'Chapters'),
      ('📷', 'Scanner'),
      ('🃏', 'Flashcards'),
      ('👤', 'Profile'),
    ];

    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 0),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 10),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(22),
          color: Colors.white.withOpacity(0.04),
          border: Border.all(color: Colors.white.withOpacity(0.08)),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceAround,
          children: items.map((item) {
            final isActive = item.$2 == 'Home';
            return Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(item.$1, style: const TextStyle(fontSize: 20)),
                const SizedBox(height: 3),
                Text(
                  item.$2,
                  style: TextStyle(
                    color: isActive
                        ? AppColors.purple
                        : Colors.white.withOpacity(0.3),
                    fontSize: 10,
                    fontWeight:
                        isActive ? FontWeight.w700 : FontWeight.w400,
                  ),
                ),
                if (isActive)
                  Container(
                    margin: const EdgeInsets.only(top: 3),
                    width: 18,
                    height: 3,
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(2),
                      gradient: const LinearGradient(
                        colors: [AppColors.purple, AppColors.electricBlue],
                      ),
                    ),
                  ),
              ],
            );
          }).toList(),
        ),
      ),
    );
  }
}

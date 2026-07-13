import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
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
          // ── Ambient AMOLED glow background ──────────────────────────────
          const AnimatedBackground(),

          // ── Top vignette — keeps header legible over glowing orbs ───────
          Positioned(
            top: 0,
            left: 0,
            right: 0,
            height: 180,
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
                // HUD header — greeting + glass capsules
                const SliverToBoxAdapter(child: HudHeader()),

                // Lyra AI Orb — breathing centre card
                const SliverToBoxAdapter(child: LyraOrbCard()),

                // Today's Mission — full width
                SliverPadding(
                  padding: const EdgeInsets.symmetric(
                      horizontal: 16, vertical: 4),
                  sliver: const SliverToBoxAdapter(
                      child: TodaysMissionCard()),
                ),

                // Focus Timer + Quick Stats — side by side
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

                // Study Progress — full width
                SliverPadding(
                  padding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
                  sliver: const SliverToBoxAdapter(
                      child: StudyProgressCard()),
                ),

                // Bottom clearance for floating nav bar
                // (pill ~62 px + bottom inset + margin = ~110 px total)
                const SliverPadding(
                    padding: EdgeInsets.only(bottom: 110)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

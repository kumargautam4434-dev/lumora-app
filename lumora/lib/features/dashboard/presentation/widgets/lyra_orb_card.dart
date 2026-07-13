import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../shared/widgets/glass_card.dart';
import '../../providers/dashboard_provider.dart';

class LyraOrbCard extends ConsumerWidget {
  const LyraOrbCard({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(dashboardProvider);
    final notifier = ref.read(dashboardProvider.notifier);

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
      child: GlassCard(
        borderRadius: 28,
        blur: 24,
        tintOpacity: 0.08,
        borderOpacity: 0.18,
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            AppColors.purple.withOpacity(0.14),
            AppColors.electricBlue.withOpacity(0.06),
          ],
        ),
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 28),
          child: Row(
            children: [
              // ── Lyra orb ──────────────────────────────────────────────
              _LyraOrb(isListening: state.isLyraListening),

              const SizedBox(width: 20),

              // ── Text block ─────────────────────────────────────────────
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    ShaderMask(
                      shaderCallback: (bounds) => const LinearGradient(
                        colors: [AppColors.purpleLight, AppColors.electricBlueLight],
                      ).createShader(bounds),
                      child: const Text(
                        'Lyra',
                        style: TextStyle(
                          color: Colors.white,
                          fontSize: 24,
                          fontWeight: FontWeight.w800,
                          letterSpacing: -0.5,
                        ),
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      state.isLyraListening
                          ? "I'm listening... 🎙️"
                          : 'Your AI Study Companion',
                      style: TextStyle(
                        color: Colors.white.withOpacity(0.5),
                        fontSize: 12,
                        fontWeight: FontWeight.w400,
                      ),
                    ),
                    const SizedBox(height: 16),
                    Text(
                      state.isLyraListening
                          ? 'Tap to stop'
                          : 'Ask me anything — concepts,\ndoubts, or just chat. 💬',
                      style: TextStyle(
                        color: Colors.white.withOpacity(0.8),
                        fontSize: 13,
                        height: 1.55,
                      ),
                    ),
                    const SizedBox(height: 18),
                    // Ask Lyra CTA
                    GestureDetector(
                      onTap: notifier.toggleLyraListening,
                      child: AnimatedContainer(
                        duration: 300.ms,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 18,
                          vertical: 10,
                        ),
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(20),
                          gradient: LinearGradient(
                            colors: state.isLyraListening
                                ? [const Color(0xFFEF5350), const Color(0xFFB71C1C)]
                                : [AppColors.purple, AppColors.electricBlueDark],
                          ),
                          boxShadow: [
                            BoxShadow(
                              color: (state.isLyraListening
                                      ? const Color(0xFFEF5350)
                                      : AppColors.purple)
                                  .withOpacity(0.45),
                              blurRadius: 14,
                              offset: const Offset(0, 4),
                            ),
                          ],
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Icon(
                              state.isLyraListening
                                  ? Icons.stop_rounded
                                  : Icons.auto_awesome_rounded,
                              color: Colors.white,
                              size: 14,
                            ),
                            const SizedBox(width: 6),
                            Text(
                              state.isLyraListening ? 'Stop' : 'Ask Lyra',
                              style: const TextStyle(
                                color: Colors.white,
                                fontSize: 13,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    )
        .animate()
        .fadeIn(duration: 600.ms, delay: 100.ms)
        .slideY(begin: 0.08, end: 0, duration: 600.ms, delay: 100.ms, curve: Curves.easeOut);
  }
}

class _LyraOrb extends StatelessWidget {
  final bool isListening;
  const _LyraOrb({required this.isListening});

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 110,
      height: 110,
      child: Stack(
        alignment: Alignment.center,
        children: [
          // ── Outermost pulse ring ──────────────────────────────────────
          _PulseRing(size: 110, opacity: 0.12, delay: Duration.zero),
          // ── Mid pulse ring ─────────────────────────────────────────────
          _PulseRing(size: 88, opacity: 0.2, delay: 400.ms),
          // ── Inner ring ─────────────────────────────────────────────────
          _PulseRing(size: 72, opacity: 0.3, delay: 800.ms),
          // ── Core orb ───────────────────────────────────────────────────
          Container(
            width: 56,
            height: 56,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              gradient: const RadialGradient(
                center: Alignment(-0.3, -0.3),
                colors: [
                  Color(0xFFD4A5FF), // highlight
                  AppColors.purple,
                  AppColors.purpleDark,
                ],
                stops: [0.0, 0.5, 1.0],
              ),
              boxShadow: [
                BoxShadow(
                  color: AppColors.purple.withOpacity(0.7),
                  blurRadius: 24,
                  spreadRadius: 4,
                ),
                BoxShadow(
                  color: AppColors.electricBlue.withOpacity(0.3),
                  blurRadius: 16,
                  spreadRadius: 2,
                ),
              ],
            ),
            child: const Center(
              child: Text('✦', style: TextStyle(color: Colors.white, fontSize: 22)),
            ),
          )
              .animate(onPlay: (c) => c.repeat(reverse: true))
              .scaleXY(
                begin: 0.92,
                end: 1.08,
                duration: 2800.ms,
                curve: Curves.easeInOut,
              ),

          // ── Listening indicator overlay ─────────────────────────────────
          if (isListening)
            Container(
              width: 56,
              height: 56,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: Colors.white.withOpacity(0.08),
                border: Border.all(
                  color: AppColors.electricBlue.withOpacity(0.8),
                  width: 2,
                ),
              ),
            )
                .animate(onPlay: (c) => c.repeat(reverse: true))
                .scaleXY(begin: 1.0, end: 1.18, duration: 600.ms, curve: Curves.easeInOut),
        ],
      ),
    );
  }
}

class _PulseRing extends StatelessWidget {
  final double size;
  final double opacity;
  final Duration delay;

  const _PulseRing({
    required this.size,
    required this.opacity,
    required this.delay,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        border: Border.all(
          color: AppColors.purple.withOpacity(opacity),
          width: 1.2,
        ),
      ),
    )
        .animate(onPlay: (c) => c.repeat(reverse: true), delay: delay)
        .scaleXY(
          begin: 0.92,
          end: 1.06,
          duration: 2800.ms,
          curve: Curves.easeInOut,
        )
        .fadeIn(duration: 1.4.seconds);
  }
}

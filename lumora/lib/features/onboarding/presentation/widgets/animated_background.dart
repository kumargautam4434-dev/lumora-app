import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';

/// Dreamy AMOLED background with slow-pulsing purple + electric-blue glowing orbs.
class AnimatedBackground extends StatelessWidget {
  const AnimatedBackground({super.key});

  @override
  Widget build(BuildContext context) {
    final w = MediaQuery.of(context).size.width;
    final h = MediaQuery.of(context).size.height;

    return SizedBox.expand(
      child: Stack(
        children: [
          // Pure AMOLED black base
          Container(color: Colors.black),

          // ── Orb 1: Large purple — top-left ──────────────────────────────
          Positioned(
            top: -h * 0.12,
            left: -w * 0.25,
            child: _GlowOrb(
              size: w * 0.85,
              color: const Color(0xFF7B2FBE),
              duration: 7.seconds,
              delay: Duration.zero,
              scaleEnd: 1.18,
              driftX: 28,
              driftY: 22,
            ),
          ),

          // ── Orb 2: Electric blue — bottom-right ─────────────────────────
          Positioned(
            bottom: -h * 0.1,
            right: -w * 0.2,
            child: _GlowOrb(
              size: w * 0.78,
              color: const Color(0xFF0066FF),
              duration: 8.seconds,
              delay: 1800.ms,
              scaleEnd: 1.14,
              driftX: -22,
              driftY: -18,
            ),
          ),

          // ── Orb 3: Deep violet — centre-right accent ─────────────────────
          Positioned(
            top: h * 0.38,
            right: -w * 0.1,
            child: _GlowOrb(
              size: w * 0.5,
              color: const Color(0xFF4A00E0),
              duration: 9.seconds,
              delay: 600.ms,
              scaleEnd: 1.2,
              driftX: -16,
              driftY: -24,
            ),
          ),

          // ── Orb 4: Cyan — top-right sparkle ─────────────────────────────
          Positioned(
            top: h * 0.06,
            right: w * 0.05,
            child: _GlowOrb(
              size: w * 0.32,
              color: const Color(0xFF00D4FF),
              duration: 6.seconds,
              delay: 2800.ms,
              scaleEnd: 1.22,
              driftX: 14,
              driftY: 20,
            ),
          ),
        ],
      ),
    );
  }
}

class _GlowOrb extends StatelessWidget {
  final double size;
  final Color color;
  final Duration duration;
  final Duration delay;
  final double scaleEnd;
  final double driftX;
  final double driftY;

  const _GlowOrb({
    required this.size,
    required this.color,
    required this.duration,
    required this.delay,
    required this.scaleEnd,
    required this.driftX,
    required this.driftY,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        gradient: RadialGradient(
          colors: [
            color.withOpacity(0.38),
            color.withOpacity(0.18),
            color.withOpacity(0.0),
          ],
          stops: const [0.0, 0.45, 1.0],
        ),
      ),
    )
        .animate(
          onPlay: (c) => c.repeat(reverse: true),
          delay: delay,
        )
        .scale(
          begin: const Offset(1.0, 1.0),
          end: Offset(scaleEnd, scaleEnd),
          duration: duration,
          curve: Curves.easeInOut,
        )
        .move(
          begin: Offset.zero,
          end: Offset(driftX, driftY),
          duration: duration,
          curve: Curves.easeInOut,
        );
  }
}

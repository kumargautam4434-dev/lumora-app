import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:glassmorphism/glassmorphism.dart';

/// Lyra's outgoing chat bubble — glassmorphism card with purple-blue tint.
class LyraChatBubble extends StatelessWidget {
  final String message;
  final int index;

  const LyraChatBubble({
    super.key,
    required this.message,
    required this.index,
  });

  @override
  Widget build(BuildContext context) {
    final maxWidth = MediaQuery.of(context).size.width * 0.78;

    return Align(
      alignment: Alignment.centerLeft,
      child: Padding(
        padding: const EdgeInsets.only(bottom: 14),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.end,
          mainAxisSize: MainAxisSize.min,
          children: [
            // ── Lyra avatar ────────────────────────────────────────────────
            Container(
              width: 34,
              height: 34,
              margin: const EdgeInsets.only(right: 10, left: 4),
              decoration: const BoxDecoration(
                shape: BoxShape.circle,
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [Color(0xFF7B2FBE), Color(0xFF00D4FF)],
                ),
              ),
              child: const Center(
                child: Text(
                  'L',
                  style: TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w800,
                    fontSize: 15,
                  ),
                ),
              ),
            ),

            // ── Glassmorphism bubble ────────────────────────────────────────
            ConstrainedBox(
              constraints: BoxConstraints(maxWidth: maxWidth),
              child: GlassmorphicFlexContainer(
                borderRadius: 18,
                blur: 22,
                alignment: Alignment.topLeft,
                border: 1.2,
                linearGradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    const Color(0xFF7B2FBE).withOpacity(0.18),
                    const Color(0xFF00D4FF).withOpacity(0.08),
                  ],
                ),
                borderGradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    Colors.white.withOpacity(0.35),
                    Colors.white.withOpacity(0.08),
                  ],
                ),
                child: Padding(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 12,
                  ),
                  child: Text(
                    message,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 15,
                      height: 1.55,
                      fontWeight: FontWeight.w400,
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    )
        .animate(delay: Duration(milliseconds: 60 * index))
        .fadeIn(duration: 350.ms, curve: Curves.easeOut)
        .slideX(
          begin: -0.08,
          end: 0,
          duration: 350.ms,
          curve: Curves.easeOut,
        );
  }
}

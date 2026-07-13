import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../onboarding/presentation/widgets/animated_background.dart';

class LyraScreen extends StatelessWidget {
  const LyraScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.black,
      body: Stack(
        children: [
          const AnimatedBackground(),
          SafeArea(
            child: Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  // Pulsing Lyra orb
                  Container(
                    width: 100,
                    height: 100,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      gradient: const RadialGradient(
                        center: Alignment(-0.3, -0.3),
                        colors: [
                          Color(0xFFD4A5FF),
                          AppColors.purple,
                          AppColors.purpleDark,
                        ],
                        stops: [0.0, 0.5, 1.0],
                      ),
                      boxShadow: [
                        BoxShadow(
                          color: AppColors.purple.withOpacity(0.7),
                          blurRadius: 40,
                          spreadRadius: 8,
                        ),
                        BoxShadow(
                          color: AppColors.electricBlue.withOpacity(0.3),
                          blurRadius: 20,
                        ),
                      ],
                    ),
                    child: const Center(
                      child: Text(
                        '✦',
                        style: TextStyle(color: Colors.white, fontSize: 38),
                      ),
                    ),
                  )
                      .animate(onPlay: (c) => c.repeat(reverse: true))
                      .scaleXY(
                        begin: 0.92,
                        end: 1.08,
                        duration: const Duration(milliseconds: 2800),
                        curve: Curves.easeInOut,
                      )
                      .animate()
                      .fadeIn(duration: 600.ms)
                      .scaleXY(
                        begin: 0.6,
                        end: 1.0,
                        duration: 600.ms,
                        curve: Curves.elasticOut,
                      ),

                  const SizedBox(height: 28),

                  ShaderMask(
                    shaderCallback: (b) => const LinearGradient(
                      colors: [AppColors.purpleLight, AppColors.electricBlueLight],
                    ).createShader(b),
                    child: const Text(
                      'Lyra',
                      style: TextStyle(
                        color: Colors.white,
                        fontSize: 36,
                        fontWeight: FontWeight.w900,
                        letterSpacing: -0.5,
                      ),
                    ),
                  )
                      .animate(delay: 150.ms)
                      .fadeIn(duration: 400.ms)
                      .slideY(begin: 0.1, end: 0, duration: 400.ms),

                  const SizedBox(height: 8),

                  Text(
                    'Your Personal AI Study Mentor',
                    style: TextStyle(
                      color: Colors.white.withOpacity(0.45),
                      fontSize: 14,
                    ),
                  )
                      .animate(delay: 250.ms)
                      .fadeIn(duration: 400.ms),

                  const SizedBox(height: 36),

                  Container(
                    padding: const EdgeInsets.symmetric(
                        horizontal: 24, vertical: 12),
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(24),
                      gradient: LinearGradient(
                        colors: [
                          AppColors.purple.withOpacity(0.3),
                          AppColors.electricBlueDark.withOpacity(0.15),
                        ],
                      ),
                      border: Border.all(
                        color: AppColors.purple.withOpacity(0.35),
                      ),
                    ),
                    child: Text(
                      'Full AI chat interface coming next 💬',
                      style: TextStyle(
                        color: Colors.white.withOpacity(0.5),
                        fontSize: 13,
                      ),
                    ),
                  )
                      .animate(delay: 350.ms)
                      .fadeIn(duration: 400.ms),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
